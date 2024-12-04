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
} from "firebase/firestore";

import { db as firedb } from "../firebase/clientApp";

function applyQueryFilters(q: Query<DocumentData, DocumentData>, { category, name }: { category?: string, name?: string }) {
    if (category) {
        q = query(q, where("category", "==", category));
    }
    if (name) {
        q = query(q, where("name", "==", name));
    }

    return q;
}

export async function getCategories(db = firedb, filters = {}) {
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

export async function getProducts(db = firedb, filters = {}) {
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
export function getRestaurantsSnapshot(cb: any, filters = {}) {
    if (typeof cb !== "function") {
        console.log("Error: The callback parameter is not a function");
        return;
    }

    let q = query(collection(firedb, "products"));
    q = applyQueryFilters(q, filters);

    const unsubscribe = onSnapshot(q, querySnapshot => {
        const results = querySnapshot.docs.map(doc => {
            return {
                id: doc.id,
                ...doc.data(),
                // Only plain objects can be passed to Client Components from Server Components
                timestamp: doc.data().timestamp.toDate(),
            };
        });

        cb(results);
    });

    return unsubscribe;
}

export async function getProductById(db = firedb, productId:string) {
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

export { firedb };
