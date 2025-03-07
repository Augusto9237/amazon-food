import {
  collection,
  query,
  getDocs,
  where,
  Query,
  DocumentData,
  onSnapshot,
  doc,
  getDoc,
  Firestore,
  addDoc,
  runTransaction,
  deleteDoc,
  updateDoc,
  Timestamp,
  orderBy,
  limit,
} from "firebase/firestore";

import { db as firedb } from "../firebase/config";
import { serializeOrders } from "@/utils/serialize-orders";
import { hashSync } from "bcrypt-ts";
function applyQueryFilters(
  q: Query<DocumentData>,
  {
    category,
    name,
    email,
    productId,
    statusOrder,
    tableId,
    today,
    month,
    role,
    attendantId,
  }: {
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
  }
) {
  if (category) {
    q = query(q, where("category", "==", category));
  }
  if (name) {
    q = query(q, where("name", "==", name));
  }
  if (email) {
    q = query(q, where("customerEmail", "==", email));
  }
  if (productId) {
    q = query(q, where("productId", "==", productId));
  }
  if (statusOrder) {
    q = query(q, where("status", "==", statusOrder));
  }

  if (tableId) {
    q = query(q, where("tableId]", "==", tableId));
  }

  if (attendantId) {
    q = query(q, where("attendantId", "==", attendantId));
  }

  if (today) {
    const now = new Date();
    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const endOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
      999
    );

    // Converte Date para Timestamp do Firestore para melhor compatibilidade
    const startOfDayTimestamp = Timestamp.fromDate(startOfDay);
    const endOfDayTimestamp = Timestamp.fromDate(endOfDay);

    q = query(
      q,
      where("timestamp", ">=", startOfDayTimestamp),
      where("timestamp", "<=", endOfDayTimestamp)
    );
  }

  if (month !== undefined) {
    const now = new Date();
    const year = now.getFullYear();

    // Ajusta o número do mês para o formato 0-11, onde 0 = janeiro e 11 = dezembro
    const startOfMonth = new Date(year, month - 1, 1);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

    const startOfMonthTimestamp = Timestamp.fromDate(startOfMonth);
    const endOfMonthTimestamp = Timestamp.fromDate(endOfMonth);

    q = query(
      q,
      where("timestamp", ">=", startOfMonthTimestamp),
      where("timestamp", "<=", endOfMonthTimestamp)
    );
  }

  if (role) {
    q = query(q, where("role", "==", role));
  }

  return q;
}
//Categories Collection
export async function getCategories(filters = {}) {
  const db = firedb;
  let q = query(collection(db, "categories"));

  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  return results.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    };
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getCategoriesSnapshot(cb: any, filters = {}) {
  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  let q = query(collection(firedb, "categories"));
  q = applyQueryFilters(q, filters);

  const categories = onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });

    cb(results);
  });

  return categories;
}

export async function getCategory(id: string) {
  const db = firedb;
  const docRef = doc(db, "categories", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return {
      id: docSnap.id,
      ...docSnap.data(),
    };
  } else {
    return null;
  }
}

export async function createCategory(category: DocumentData) {
  const db = firedb;

  const data = await addDoc(collection(db, "categories"), {
    name: category.name,
    image: category.image,
  });

  return data;
}

export async function updateCategory(
  categoryId: string,
  category: DocumentData
) {
  const db = firedb;

  const data = await updateDoc(doc(db, "categories", categoryId), {
    name: category.name,
    image: category.image,
  });

  return data;
}

export async function deleteCategory(categoryId: string) {
  const db = firedb;

  const data = await deleteDoc(doc(db, "categories", categoryId));

  return data;
}

//Products Collection
export async function getProducts(filters = {}) {
  const db = firedb;
  let q = query(collection(db, "products"));

  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  return results.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    };
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getProductsSnapshot(cb: any, filters = {}) {
  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  let q = query(collection(firedb, "products"));
  q = applyQueryFilters(q, filters);

  const products = onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });

    cb(results);
  });

  return products;
}

export async function getProductById(db = firedb, productId: string) {
  if (!productId) {
    console.log("Error: Invalid ID received: ", productId);
    return;
  }
  const docRef = doc(db, "products", productId);
  const docSnap = await getDoc(docRef);
  return {
    ...docSnap.data(),
  };
}

export async function createProduct(product: DocumentData) {
  const db = firedb;

  const data = await addDoc(collection(db, "products"), {
    name: product.name,
    subtitle: product.subtitle,
    description: product.description,
    ingredients: product.ingredients,
    price: product.price,
    discount: product.discount,
    category: product.category,
    image: product.image,
  });

  return data;
}

export async function updateProduct(productId: string, product: DocumentData) {
  const db = firedb;

  const data = await updateDoc(doc(db, "products", productId), {
    name: product.name,
    subtitle: product.subtitle,
    description: product.description,
    ingredients: product.ingredients,
    price: product.price,
    discount: product.discount,
    category: product.category,
    image: product.image,
  });

  return data;
}

export async function updateAvailableProduct(
  productId: string,
  available: boolean
) {
  const db = firedb;
  const data = await updateDoc(doc(db, "products", productId), {
    available: available,
  });

  return data;
}

export async function deleteProduct(productId: string) {
  const db = firedb;

  const data = await deleteDoc(doc(db, "products", productId));

  return data;
}

export async function getBanners(filters = {}) {
  const db = firedb;
  let q = query(collection(db, "banners"));

  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  return results.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    };
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getBannersSnapshot(cb: any, filters = {}) {
  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  let q = query(collection(firedb, "banners"));
  q = applyQueryFilters(q, filters);

  const banners = onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });

    cb(results);
  });

  return banners;
}

export async function createBanner(banner: DocumentData) {
  const db = firedb;

  const data = await addDoc(collection(db, "banners"), {
    name: banner.name,
    link: banner.link,
    image: banner.image,
  });

  return data;
}

export async function updateBanner(bannerId: string, banner: DocumentData) {
  const db = firedb;

  const data = await updateDoc(doc(db, "banners", bannerId), {
    name: banner.name,
    link: banner.link,
    image: banner.image,
  });

  return data;
}

export async function deleteBanner(bannerId: string) {
  const db = firedb;

  const data = await deleteDoc(doc(db, "banners", bannerId));

  return data;
}

export async function createOrder(order: DocumentData) {
  const db = firedb;

  // Start a transaction to get and increment the orderCounter
  const orderCounterRef = doc(db, "counters", "orderCounter");

  const newOrderId = await runTransaction(db, async (transaction) => {
    const orderCounterDoc = await transaction.get(orderCounterRef);

    if (!orderCounterDoc.exists()) {
      throw "Counter document does not exist!";
    }

    // Increment the counter
    const newOrderId = orderCounterDoc.data().orderCounter + 1;
    transaction.update(orderCounterRef, { orderCounter: newOrderId });

    return newOrderId;
  });

  const data = await addDoc(collection(db, "orders"), {
    numberOrder: newOrderId, // Sequential order ID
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
    total: order.rate + order.total,
    status: "onHold",
    createdAt: new Date().toISOString(),
    timestamp: Timestamp.now(),
  });
  return {
    ...data,
    numberOrder: newOrderId, // Return the sequential ID
  };
}

export async function getOrders(filters = {}, limitOrders = 12) {
  const db = firedb;
  let q = query(collection(db, "orders"));

  q = applyQueryFilters(q, filters);

  q = query(q, orderBy("createdAt", "desc"), limit(limitOrders));

  const results = await getDocs(q);

  return results.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,
      ...data,
    };
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getOrdersSnapshot(cb: (data: { results: DocumentData[]; changes: { type: "added" | "modified" | "removed"; doc: DocumentData }[] }) => void, filters = {}, limitOrders = 12) {
  if (typeof cb !== "function") {
    console.error("Error: The callback parameter is not a function");
    return;
  }
  
  let q = query(collection(firedb, "orders"));
  q = applyQueryFilters(q, filters);

  q = query(q, orderBy("createdAt", "desc"), limit(limitOrders));

  const orders = onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((doc) => {
      if (doc.data() === undefined) {
        console.error("Error: doc.data() is undefined", doc);
        return null;
      }
      return {
        id: doc.id,
        ...doc.data(),
      };
    }).filter((result) => result !== null);

    // Detect changes (added, modified, removed)
    const changes = querySnapshot.docChanges()
      .map((change) => {
        if (change.type === "modified") {
          if (change.doc.data() === undefined) {
            console.error("Error: change.doc.data() is undefined", change.doc);
            return null;
          }
          return {
            type: change.type,
            doc: {
              id: change.doc.id,
              ...change.doc.data(),
            },
          };
        } else if (change.type === "added") {
          if (change.doc.data() === undefined) {
            console.error("Error: change.doc.data() is undefined", change.doc);
            return null;
          }
          return {
            type: change.type,
            doc: {
              id: change.doc.id,
              ...change.doc.data(),
            },
          };
        } else return null;
      })
      .filter((change) => change !== null);

    // Pass both the results and changes to the callback
    cb({ results: serializeOrders(results), changes });
  });

  return orders;
}


export async function updateOrder(orderId: string, updatedFields: DocumentData) {
  const db = firedb;
  // Validate input parameters
  if (!orderId) {
    throw new Error("orderId is required");
  }
  if (!updatedFields) {
    throw new Error("updatedFields is required");
  }

  try {
    // Get a reference to the document using the orderId
    const orderRef = doc(db, "orders", orderId);

    // Check if the document exists
    const docSnap = await getDoc(orderRef);
    if (!docSnap.exists()) {
      throw new Error(`Order with id ${orderId} does not exist`);
    }

    // Update only the fields that were passed in the `updatedFields` object
    await updateDoc(orderRef, updatedFields);
    console.log(`Pedido atualizado com sucesso!`);
  } catch (error) {
    console.error("Erro ao atualizar pedido: ", error);
  }
}

export async function deleteOrder(orderId: string) {
  const db = firedb;

  const data = await deleteDoc(doc(db, "orders", orderId));

  return data;
}

export async function getFavorites(db: Firestore, filters = {}) {
  let q = query(collection(db, "favorites"));

  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  const favoritesWithProducts = await Promise.all(
    results.docs.map(async (docSnapshot) => {
      const favoriteData = docSnapshot.data();
      const productId = favoriteData.productId;

      const productRef = doc(db, "products", productId);
      const productSnapshot = await getDoc(productRef);

      return {
        id: docSnapshot.id,
        ...favoriteData,
        product: productSnapshot.exists() ? productSnapshot.data() : null,
      };
    })
  );

  return favoritesWithProducts;
}

export async function createFavorites({
  productId,
  customerEmail,
}: {
  productId: string;
  customerEmail: string;
}) {
  const db = firedb;

  const favorites = await addDoc(collection(db, "favorites"), {
    productId: productId,
    customerEmail: customerEmail,
    createdAt: new Date().toISOString(),
  });

  return {
    id: favorites.id,
    productId: productId,
    customerEmail: customerEmail,
  };
}

export async function getFavoriteById(
  productId: string,
  customerEmail: string | null | undefined
) {
  const db = firedb;

  if (!customerEmail) {
    console.log("Error: Invalid Email received: ", customerEmail);
    return null;
  }

  if (!productId) {
    console.log("Error: Invalid ID received: ", productId);
    return null;
  }

  try {
    const q = query(
      collection(db, "favorites"),
      where("productId", "==", productId),
      where("customerEmail", "==", customerEmail)
    );

    // Executa a consulta
    const querySnapshot = await getDocs(q);

    // Verifica se o documento foi encontrado
    if (querySnapshot.empty) {
      console.log("Nenhum documento encontrado com productId:", productId);
      return null;
    }

    // Retorna o primeiro documento que corresponder à consulta
    const favoriteDoc = querySnapshot.docs[0];
    return { id: favoriteDoc.id, productId: favoriteDoc.data().productId };
  } catch (error) {
    console.error("Erro ao buscar o documento por productId:", error);
    return null;
  }
}

export function deleteFavorites(favoriteId: string) {
  const db = firedb;
  const docRef = doc(db, "favorites", favoriteId);
  return deleteDoc(docRef);
}

export function createTable(table: DocumentData) {
  const db = firedb;
  return addDoc(collection(db, "tables"), table);
}

export async function getTables(filters = {}) {
  const db = firedb;
  let q = query(collection(db, "tables"));
  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  return results.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    };
  });
}


export async function getTable(tableId: string) {
  const db = firedb;
  const docRef = doc(db, "tables", tableId);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    return null;
  }
  return { id: docSnap.id, ...docSnap.data() }
}

export async function updateTable(tableId: string, table: DocumentData) {
  const db = firedb;
  const tableRef = doc(db, "tables", tableId);
  const data = await updateDoc(tableRef, table);

  return data;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getTablesSnapshot(cb: any, filters = {}) {
  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  let q = query(collection(firedb, "tables"));
  q = applyQueryFilters(q, filters);

  const tables = onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });

    cb(results);
  });

  return tables;
}

export async function deleteTable(tableId: string) {
  const db = firedb;

  const data = await deleteDoc(doc(db, "tables", tableId));

  return data;
}

export async function createUsers(user: DocumentData) {
  const db = firedb;

  const data = await addDoc(collection(db, "users"), {
    name: user.name,
    email: user.email,
    password: hashSync(user.password),
    role: user.role,
  });

  return data;
}

export async function getUsers(filters = {}) {
  const db = firedb;
  let q = query(collection(db, "users"));
  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  return results.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    };
  });
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getUsersSnapshot(cb: any, filters = {}) {
  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  let q = query(collection(firedb, "users"));
  q = applyQueryFilters(q, filters);

  const users = onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });

    cb(results);
  });
  return users;
}

export async function getUser(userId: string) {
  const db = firedb;
  const docRef = doc(db, "users", userId);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    return {};
  }
  return { id: docSnap.id, ...docSnap.data() }
}

export async function getUserByEmail(email: string) {
  const db = firedb;
  const q = query(collection(db, "users"), where("email", "==", email));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => {
    return {
      id: doc.id,
      email: doc.data().email,
      name: doc.data().name,
      role: doc.data().role,
      password: doc.data().password,
    };
  });
}

export async function updateUser(userId: string, user: DocumentData) {
  const db = firedb;
  const userRef = doc(db, "users", userId);
  const data = await updateDoc(userRef, { ...user, password: hashSync(user.password) });

  return data;
}

export async function deleteUser(userId: string) {
  const db = firedb;

  const data = await deleteDoc(doc(db, "users", userId));

  return data;
}

export { firedb };
