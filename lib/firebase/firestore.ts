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
} from "firebase/firestore";

import { db as firedb } from "../firebase/clientApp";

function applyQueryFilters(q: Query<DocumentData, DocumentData>, { category, name, email }: { category?: string, name?: string, email?: string }) {
    if (category) {
        q = query(q, where("category", "==", category));
    }
    if (name) {
        q = query(q, where("name", "==", name));
    }
    if (email) {
        q = query(q, where("customerEmail", "==", email));
    }
    return q;
}

export async function getCategories(db: Firestore, filters = {}) {
    let q = query(collection(db, "categories"));

    q = applyQueryFilters(q, filters);
    const results = await getDocs(q);
    return results.docs.map(doc => {
        return {
            id: doc.id,
            ...doc.data(),
            // Only plain objects can be passed to Client Components from Server Components
        };
    });
}

export async function getProducts(db: Firestore, filters = {}) {
    let q = query(collection(db, "products"));

    q = applyQueryFilters(q, filters);
    const results = await getDocs(q);
    return results.docs.map(doc => {
        return {
            id: doc.id,
            ...doc.data(),
            // Only plain objects can be passed to Client Components from Server Components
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

    const products = onSnapshot(q, querySnapshot => {
        const results = querySnapshot.docs.map(doc => {
            return {
                id: doc.id,
                ...doc.data(),
                // Only plain objects can be passed to Client Components from Server Components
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
        ...docSnap.data()
    };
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

    // Create a new order with the sequential ID
    const data = await addDoc(collection(db, "orders"), {
        numberOrder: newOrderId, // Sequential order ID
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        table: "5",
        tableId: "5123",
        items: order.items,
        rate: order.rate,
        subtotal: order.total,
        total: order.rate + order.total,
        status: 'todo',
        createdAt: new Date().toISOString(),
    });

    return {
        ...data,
        numberOrder: newOrderId, // Return the sequential ID
    }


}

export async function getOrders(db: Firestore, filters = {}) {
    let q = query(collection(db, "orders"));

    q = applyQueryFilters(q, filters);
    const results = await getDocs(q);
    return results.docs.map(doc => {
        return {
            ...doc.data(),
        };
    });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getOrdersSnapshot(cb: any, filters = {}) {
    if (typeof cb !== "function") {
        console.log("Error: The callback parameter is not a function");
        return;
    }

    let q = query(collection(firedb, "orders"));
    q = applyQueryFilters(q, filters);

    const orders = onSnapshot(q, querySnapshot => {
        const results = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));

        // Detect changes (added, modified, removed)
        const changes = querySnapshot.docChanges().map(change => {
            if (change.type === "modified") {
                return {
                    type: change.type,
                    doc: {
                        id: change.doc.id,
                        ...change.doc.data(),
                    }
                };
            } else return null;
        });

        // Pass both the results and changes to the callback
        cb({ results, changes });
    });

    return orders;
}


export { firedb };
