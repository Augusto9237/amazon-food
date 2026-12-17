import "server-only";

import {
  Timestamp,
  type DocumentData,
  type Firestore,
  type Query,
  type DocumentSnapshot,
} from "firebase-admin/firestore";
import { getFirebaseAdmin } from "./firabaseAdmin";

type QueryFilters = {
  category?: string;
  name?: string;
  email?: string;
  productId?: string;
  statusOrder?: string;
  tableId?: string;
  today?: boolean;
  month?: number;
  role?: string;
  attendantId?: string;
};

function getDb(): Firestore {
  const firebaseAdmin = getFirebaseAdmin();

  if (!firebaseAdmin) {
    throw new Error(
      "Firebase Admin não foi inicializado. Verifique GOOGLE_APPLICATION_CREDENTIALS."
    );
  }

  return firebaseAdmin.firestore() as Firestore;
}

function applyQueryFilters(
  queryRef: Query<DocumentData>,
  filters: QueryFilters = {}
): Query<DocumentData> {
  let q = queryRef;

  if (filters.category) q = q.where("category", "==", filters.category);
  if (filters.name) q = q.where("name", "==", filters.name);
  if (filters.email) q = q.where("customerEmail", "==", filters.email);
  if (filters.productId) q = q.where("productId", "==", filters.productId);
  if (filters.statusOrder) q = q.where("status", "==", filters.statusOrder);
  if (filters.tableId) q = q.where("tableId", "==", filters.tableId);
  if (filters.attendantId) {
    q = q.where("attendantId", "==", filters.attendantId);
  }
  if (filters.role) q = q.where("role", "==", filters.role);

  if (filters.today) {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
      999
    );

    q = q
      .where("timestamp", ">=", Timestamp.fromDate(start))
      .where("timestamp", "<=", Timestamp.fromDate(end));
  }

  if (filters.month !== undefined) {
    const now = new Date();
    const start = new Date(now.getFullYear(), filters.month - 1, 1);
    const end = new Date(
      now.getFullYear(),
      filters.month,
      0,
      23,
      59,
      59,
      999
    );

    q = q
      .where("timestamp", ">=", Timestamp.fromDate(start))
      .where("timestamp", "<=", Timestamp.fromDate(end));
  }

  return q;
}

function toPlainValue(value: unknown): unknown {
  if (value instanceof Date) return value;

  if (value && typeof value === "object") {
    const possibleTimestamp = value as { toDate?: () => Date };

    if (typeof possibleTimestamp.toDate === "function") {
      return possibleTimestamp.toDate();
    }

    if (Array.isArray(value)) {
      return value.map(toPlainValue);
    }

    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        toPlainValue(nestedValue),
      ])
    );
  }

  return value;
}

function mapDocument(
  snapshot: DocumentSnapshot<DocumentData>
): DocumentData {
  return {
    id: snapshot.id,
    ...(toPlainValue(snapshot.data()) as DocumentData),
  };
}

export async function getCategories(filters: QueryFilters = {}) {
  const snapshot = await applyQueryFilters(
    getDb().collection("categories"),
    filters
  ).get();

  return snapshot.docs.map(mapDocument);
}

export async function getCategory(categoryId: string) {
  if (!categoryId) return null;

  const snapshot = await getDb().collection("categories").doc(categoryId).get();

  return snapshot.exists ? mapDocument(snapshot) : null;
}

export async function getProducts(filters: QueryFilters = {}) {
  const snapshot = await applyQueryFilters(
    getDb().collection("products"),
    filters
  ).get();

  return snapshot.docs.map(mapDocument);
}

export async function getProductById(productId: string) {
  if (!productId) return null;

  const snapshot = await getDb().collection("products").doc(productId).get();

  return snapshot.exists ? mapDocument(snapshot) : null;
}

export async function getBanners(filters: QueryFilters = {}) {
  const snapshot = await applyQueryFilters(
    getDb().collection("banners"),
    filters
  ).get();

  return snapshot.docs.map(mapDocument);
}

export async function getOrders(
  filters: QueryFilters = {},
  limitOrders = 12
) {
  const snapshot = await applyQueryFilters(
    getDb().collection("orders"),
    filters
  )
    .orderBy("createdAt", "desc")
    .limit(limitOrders)
    .get();

  return snapshot.docs.map(mapDocument);
}

export async function getTables(filters: QueryFilters = {}) {
  const snapshot = await applyQueryFilters(
    getDb().collection("tables"),
    filters
  ).get();

  return snapshot.docs.map(mapDocument);
}

export async function getTable(tableId: string) {
  if (!tableId) return null;

  const snapshot = await getDb().collection("tables").doc(tableId).get();

  return snapshot.exists ? mapDocument(snapshot) : null;
}

export async function getUsers(filters: QueryFilters = {}) {
  const snapshot = await applyQueryFilters(
    getDb().collection("users"),
    filters
  ).get();

  return snapshot.docs.map(mapDocument);
}


export async function getUser(userId: string) {
  if (!userId) return null;

  const snapshot = await getDb().collection("users").doc(userId).get();

  return snapshot.exists ? mapDocument(snapshot) : null;
}

export async function getUserByEmail(email: string) {
  if (!email) return [];

  const snapshot = await getDb()
    .collection("users")
    .where("email", "==", email)
    .get();

  return snapshot.docs.map((user) => {
    const data = user.data();

    return {
      id: user.id,
      email: data.email,
      name: data.name,
      role: data.role,
      password: data.password,
    };
  });
}

export async function getFavorites(filters: QueryFilters = {}) {
  // Never return every customer's favorites when the session/email is missing.
  if (!filters.email) return [];

  const db = getDb();
  const snapshot = await applyQueryFilters(
    db.collection("favorites"),
    filters
  ).get();

  return Promise.all(
    snapshot.docs.map(async (favorite) => {
      const favoriteData = toPlainValue(favorite.data()) as DocumentData;
      const productId = favoriteData.productId as string;
      const productSnapshot = productId
        ? await db.collection("products").doc(productId).get()
        : null;

      return {
        id: favorite.id,
        ...favoriteData,
        product:
          productSnapshot?.exists
            ? toPlainValue(productSnapshot.data())
            : null,
      };
    })
  );
}

export async function createOrder(order: DocumentData) {
  const db = getDb();
  const counterRef = db.collection("counters").doc("orderCounter");

  const numberOrder = await db.runTransaction(async (transaction) => {
    const counterSnapshot = await transaction.get(counterRef);

    if (!counterSnapshot.exists) {
      throw new Error("Counter document does not exist.");
    }

    const nextOrderNumber =
      Number(counterSnapshot.data()?.orderCounter ?? 0) + 1;

    transaction.update(counterRef, { orderCounter: nextOrderNumber });

    return nextOrderNumber;
  });

  const orderRef = await db.collection("orders").add({
    numberOrder,
    customerName: order.customerName,
    customerEmail: order.customerEmail,
    customerPhoto: order.customerPhoto,
    tableId: order.tableId,
    tableNumber: order.tableNumber,
    attendantId: order.attendantId,
    attendantName: order.attendantName,
    items: order.items,
    rate: order.rate,
    subtotal: order.total,
    total: Number(order.rate ?? 0) + Number(order.total ?? 0),
    status: "onHold",
    createdAt: new Date().toISOString(),
    timestamp: Timestamp.now(),
  });

  return {
    id: orderRef.id,
    numberOrder,
  };
}
