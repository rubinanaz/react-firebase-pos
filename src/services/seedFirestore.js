import { collection, doc, getDocs, writeBatch, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  products,
  customers,
  categories,
  defaultSettings,
  initialSuppliers,
} from '../data/mockData';

export async function seedFirestoreIfEmpty() {
  const productsSnap = await getDocs(collection(db, 'products'));
  if (!productsSnap.empty) return false;

  const batch = writeBatch(db);

  products.forEach((item) => {
    batch.set(doc(db, 'products', item.id), item);
  });
  customers.forEach((item) => {
    batch.set(doc(db, 'customers', item.id), item);
  });
  categories.forEach((item) => {
    batch.set(doc(db, 'categories', item.id), item);
  });
  initialSuppliers.forEach((item) => {
    batch.set(doc(db, 'suppliers', item.id), item);
  });

  await batch.commit();
  await setDoc(doc(db, 'settings', 'store'), defaultSettings);
  return true;
}
