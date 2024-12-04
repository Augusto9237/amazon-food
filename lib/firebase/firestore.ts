import {
    collection,
    query,
    getDocs,
    where,
    Query,
    DocumentData,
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

export { firedb };
