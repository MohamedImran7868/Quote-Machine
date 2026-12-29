import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    setDoc,
    updateDoc,
    writeBatch
} from "firebase/firestore";
import { db } from "../firebase.js";

// These limits match firestore.rules.
export const MAX_NAME_LENGTH = 60;
export const MAX_QUOTE_LENGTH = 2000;
export const MAX_AUTHOR_LENGTH = 200;

// The most writes Firestore accepts in one batch.
const MAX_BATCH_WRITES = 500;

function collectionsRef(userId) {
    return collection(db, "users", userId, "collections");
}

function quotesRef(userId, collectionId) {
    return collection(collectionsRef(userId), collectionId, "quotes");
}

function watch(ref, direction, onChange, onError) {
    return onSnapshot(
        query(ref, orderBy("createdAt", direction)),
        snapshot => onChange(snapshot.docs.map(entry => ({ id: entry.id, ...entry.data() }))),
        onError
    );
}

export function watchCollections(userId, onChange, onError) {
    return watch(collectionsRef(userId), "asc", onChange, onError);
}

export function watchSavedQuotes(userId, collectionId, onChange, onError) {
    return watch(quotesRef(userId, collectionId), "desc", onChange, onError);
}

export async function createCollection(userId, name) {
    const created = await addDoc(collectionsRef(userId), { name, createdAt: serverTimestamp() });
    return created.id;
}

export function renameCollection(userId, collectionId, name) {
    return updateDoc(doc(collectionsRef(userId), collectionId), { name });
}

export async function deleteCollection(userId, collectionId) {
    // Firestore keeps a document's subcollections when it's deleted, so remove the quotes first.
    const { docs } = await getDocs(quotesRef(userId, collectionId));
    for (let start = 0; start < docs.length; start += MAX_BATCH_WRITES) {
        const batch = writeBatch(db);
        docs.slice(start, start + MAX_BATCH_WRITES).forEach(entry => batch.delete(entry.ref));
        await batch.commit();
    }
    await deleteDoc(doc(collectionsRef(userId), collectionId));
}

// Using QuoteSlate's id as the document id means saving a quote twice doesn't duplicate it.
export function saveQuote(userId, collectionId, { id, quote, author }) {
    return setDoc(doc(quotesRef(userId, collectionId), `quoteslate-${id}`), {
        quote,
        author,
        createdAt: serverTimestamp()
    });
}

export function addOwnQuote(userId, collectionId, { quote, author }) {
    return addDoc(quotesRef(userId, collectionId), { quote, author, createdAt: serverTimestamp() });
}

export function removeQuote(userId, collectionId, quoteId) {
    return deleteDoc(doc(quotesRef(userId, collectionId), quoteId));
}
