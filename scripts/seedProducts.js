/* global process */
import { readFile } from 'node:fs/promises';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, writeBatch } from 'firebase/firestore';

const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
});

const db = getFirestore(app);

const archivo = process.argv[2] ?? 'products.json';

const products = JSON.parse(
    await readFile(new URL(`./data/${archivo}`, import.meta.url), 'utf-8'),
);

const batch = writeBatch(db);
const productsRef = collection(db, 'products');

products.forEach((product) => {
    batch.set(doc(productsRef), product);
});

await batch.commit();
console.log(`✅ ${products.length} productos cargados en "products"`);
process.exit(0);
