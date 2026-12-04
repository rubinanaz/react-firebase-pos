import { useState, useMemo } from 'react';
import { Plus, Search, Truck, CheckCircle, XCircle } from 'lucide-react';
import Navbar from '../components/shared/Navbar';
import SupplierCard from '../components/suppliers/SupplierCard';
import AddSupplierModal from '../components/suppliers/AddSupplierModal';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import EmptyState from '../components/shared/EmptyState';
import { useFirebaseData } from '../context/FirebaseDataContext';

export default function SuppliersPage() {
  const {
    suppliers,
    loading,
    addSupplier,
    updateSupplier,
    deleteSupplier,
  } = useFirebaseData();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editSupplier, setEditSupplier] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return suppliers;
    return suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.company?.toLowerCase().includes(q) ||
        s.email?.toLowerCase().includes(q)
    );
  }, [suppliers, search]);

  const activeCount = suppliers.filter((s) => s.active).length;
  const inactiveCount = suppliers.length - activeCount;

  const handleSave = async (data) => {
    if (data.id && suppliers.find((s) => s.id === data.id)) {
      await updateSupplier({ ...suppliers.find((s) => s.id === data.id), ...data });
    } else {
      await addSupplier(data);
    }
    setEditSupplier(null);
  };

  const handleDelete = async () => {
    await deleteSupplier(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="min-h-screen bg-page">
      <Navbar />
      <div className="p-3 sm:p-4 space-y-4 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Suppliers', value: suppliers.length, icon: Truck, color: 'bg-blue-100 text-blue-600' },
            { label: 'Active', value: activeCount, icon: CheckCircle, color: 'bg-emerald-100 text-emerald-600' },
            { label: 'Inactive', value: inactiveCount, icon: XCircle, color: 'bg-red-100 text-red-600' },
          ].map((card) => (
            <div key={card.label} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <card.icon size={22} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search suppliers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <button
            onClick={() => { setEditSupplier(null); setShowModal(true); }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90"
          >
            <Plus size={18} />
            Add Supplier
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm">
            <EmptyState
              icon={Truck}
              title="No suppliers found"
              description="Add a supplier or adjust your search."
              actionLabel="Add Supplier"
              onAction={() => setShowModal(true)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((supplier) => (
              <SupplierCard
                key={supplier.id}
                supplier={supplier}
                onEdit={(s) => { setEditSupplier(s); setShowModal(true); }}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        )}
      </div>

      <AddSupplierModal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setEditSupplier(null); }}
        onSave={handleSave}
        editSupplier={editSupplier}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Supplier"
        message={`Are you sure you want to delete ${deleteTarget?.name}?`}
        confirmLabel="Delete"
      />
    </div>
  );
}
