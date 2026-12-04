import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from './AuthContext';
import { seedFirestoreIfEmpty } from '../services/seedFirestore';
import toast from 'react-hot-toast';

const FirebaseDataContext = createContext(null);

function sortByName(a, b) {
  return (a.name || '').localeCompare(b.name || '');
}

export function FirebaseDataProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      setProducts([]);
      setCustomers([]);
      setCategories([]);
      setSuppliers([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    let ready = 0;
    const markReady = () => {
      ready += 1;
      if (ready >= 4) setLoading(false);
    };

    const unsubProducts = onSnapshot(collection(db, 'products'), (snap) => {
      setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortByName));
      markReady();
    });

    const unsubCustomers = onSnapshot(collection(db, 'customers'), (snap) => {
      setCustomers(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortByName));
      markReady();
    });

    const unsubCategories = onSnapshot(collection(db, 'categories'), (snap) => {
      setCategories(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      markReady();
    });

    const unsubSuppliers = onSnapshot(collection(db, 'suppliers'), (snap) => {
      setSuppliers(snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortByName));
      markReady();
    });

    seedFirestoreIfEmpty()
      .then((seeded) => {
        if (seeded) toast.success('Initial data loaded to Firestore');
      })
      .catch((err) => console.error('Seed error:', err));

    return () => {
      unsubProducts();
      unsubCustomers();
      unsubCategories();
      unsubSuppliers();
    };
  }, [isAuthenticated]);

  const addProduct = useCallback(async (data) => {
    const id = `prod-${Date.now()}`;
    await setDoc(doc(db, 'products', id), { ...data, id });
    toast.success('Product added');
    return id;
  }, []);

  const updateProduct = useCallback(async (data) => {
    const { id, ...rest } = data;
    await updateDoc(doc(db, 'products', id), rest);
    toast.success('Product updated');
  }, []);

  const deleteProduct = useCallback(async (id) => {
    await deleteDoc(doc(db, 'products', id));
    toast.success('Product deleted');
  }, []);

  const addCategory = useCallback(async (cat) => {
    await setDoc(doc(db, 'categories', cat.id), cat);
  }, []);

  const deleteCategory = useCallback(async (id) => {
    await deleteDoc(doc(db, 'categories', id));
    toast.success('Category deleted');
  }, []);

  const addCustomer = useCallback(async (data) => {
    const id = `cust-${Date.now()}`;
    await setDoc(doc(db, 'customers', id), {
      ...data,
      id,
      orders: data.orders ?? 0,
      spent: data.spent ?? 0,
    });
    toast.success('Customer added');
    return id;
  }, []);

  const updateCustomer = useCallback(async (data) => {
    const { id, ...rest } = data;
    await updateDoc(doc(db, 'customers', id), rest);
    toast.success('Customer updated');
  }, []);

  const deleteCustomer = useCallback(async (id) => {
    await deleteDoc(doc(db, 'customers', id));
    toast.success('Customer deleted');
  }, []);

  const addSupplier = useCallback(async (data) => {
    const id = `sup-${Date.now()}`;
    await setDoc(doc(db, 'suppliers', id), { ...data, id });
    toast.success('Supplier added');
    return id;
  }, []);

  const updateSupplier = useCallback(async (data) => {
    const { id, ...rest } = data;
    await updateDoc(doc(db, 'suppliers', id), rest);
    toast.success('Supplier updated');
  }, []);

  const deleteSupplier = useCallback(async (id) => {
    await deleteDoc(doc(db, 'suppliers', id));
    toast.success('Supplier deleted');
  }, []);

  const completeOrder = useCallback(
    async ({
      orderNumber,
      items,
      subtotal,
      tax,
      total,
      paymentMethod,
      customerInfo,
      customerId,
      customerMode = 'existing',
    }) => {
      const batch = writeBatch(db);
      let resolvedCustomerId = customerId || null;

      const name = customerInfo?.name?.trim() || '';
      const phone = customerInfo?.phone?.trim() || '';
      const email = customerInfo?.email?.trim() || '';

      if (customerMode === 'new') {
        if (!name || !phone) {
          throw new Error('CUSTOMER_VALIDATION');
        }
        const newId = `cust-${Date.now()}`;
        batch.set(doc(db, 'customers', newId), {
          id: newId,
          name,
          phone,
          email,
          address: '',
          orders: 1,
          spent: total,
        });
        resolvedCustomerId = newId;
      } else if (customerMode === 'existing' && customerId) {
        const customer = customers.find((c) => c.id === customerId);
        if (customer) {
          batch.update(doc(db, 'customers', customerId), {
            orders: (customer.orders || 0) + 1,
            spent: (customer.spent || 0) + total,
          });
        }
      }

      const txnRef = doc(collection(db, 'transactions'));
      batch.set(txnRef, {
        orderNumber,
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
        subtotal,
        tax,
        total,
        paymentMethod,
        customerInfo: { name, email, phone },
        customerId: resolvedCustomerId,
        customerMode,
        createdAt: serverTimestamp(),
      });

      items.forEach((item) => {
        if (item.type === 'product' && item.quantity != null) {
          const product = products.find((p) => p.id === item.id);
          if (product && product.quantity != null) {
            const newQty = Math.max(0, product.quantity - item.quantity);
            batch.update(doc(db, 'products', item.id), { quantity: newQty });
          }
        }
      });

      await batch.commit();
      return resolvedCustomerId;
    },
    [products, customers]
  );

  const value = useMemo(
    () => ({
      products,
      customers,
      categories,
      suppliers,
      loading,
      addProduct,
      updateProduct,
      deleteProduct,
      addCategory,
      deleteCategory,
      addCustomer,
      updateCustomer,
      deleteCustomer,
      addSupplier,
      updateSupplier,
      deleteSupplier,
      completeOrder,
    }),
    [
      products,
      customers,
      categories,
      suppliers,
      loading,
      addProduct,
      updateProduct,
      deleteProduct,
      addCategory,
      deleteCategory,
      addCustomer,
      updateCustomer,
      deleteCustomer,
      addSupplier,
      updateSupplier,
      deleteSupplier,
      completeOrder,
    ]
  );

  return (
    <FirebaseDataContext.Provider value={value}>{children}</FirebaseDataContext.Provider>
  );
}

export function useFirebaseData() {
  const ctx = useContext(FirebaseDataContext);
  if (!ctx) throw new Error('useFirebaseData must be used within FirebaseDataProvider');
  return ctx;
}
