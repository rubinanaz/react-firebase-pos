import { useState, useMemo } from 'react';
import { Plus, Search, Users, ShoppingBag, DollarSign } from 'lucide-react';
import Navbar from '../components/shared/Navbar';
import CustomerList from '../components/customers/CustomerList';
import AddCustomerModal from '../components/customers/AddCustomerModal';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import { useFirebaseData } from '../context/FirebaseDataContext';
import { formatCurrency } from '../utils/formatCurrency';
import { useSettings } from '../context/SettingsContext';

export default function CustomersPage() {
  const { settings } = useSettings();
  const {
    customers: customerList,
    loading,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  } = useFirebaseData();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showModal, setShowModal] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    let result = [...customerList];
    const q = search.toLowerCase().trim();
    if (q) {
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.includes(q) ||
          (c.email && c.email.toLowerCase().includes(q))
      );
    }
    result.sort((a, b) => {
      if (sortBy === 'spent') return b.spent - a.spent;
      if (sortBy === 'orders') return b.orders - a.orders;
      return a.name.localeCompare(b.name);
    });
    return result;
  }, [customerList, search, sortBy]);

  const totalSpent = customerList.reduce((s, c) => s + (c.spent || 0), 0);
  const totalOrders = customerList.reduce((s, c) => s + (c.orders || 0), 0);

  const handleSave = async (data) => {
    if (data.id && customerList.find((c) => c.id === data.id)) {
      await updateCustomer({ ...customerList.find((c) => c.id === data.id), ...data });
    } else {
      await addCustomer(data);
    }
    setEditCustomer(null);
  };

  const handleDelete = async () => {
    await deleteCustomer(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="min-h-screen bg-page">
      <Navbar />
      <div className="p-3 sm:p-4 space-y-4 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Customers', value: customerList.length, icon: Users, color: 'bg-blue-100 text-blue-600' },
            { label: 'Total Orders', value: totalOrders, icon: ShoppingBag, color: 'bg-amber-100 text-amber-600' },
            { label: 'Total Revenue', value: formatCurrency(totalSpent, settings.currency), icon: DollarSign, color: 'bg-emerald-100 text-emerald-600' },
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
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm"
            >
              <option value="name">Sort by Name</option>
              <option value="orders">Sort by Orders</option>
              <option value="spent">Sort by Spent</option>
            </select>
            <button
              onClick={() => { setEditCustomer(null); setShowModal(true); }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90"
            >
              <Plus size={18} />
              Add Customer
            </button>
          </div>
        </div>

        <CustomerList
          customers={filtered}
          loading={loading}
          onEdit={(c) => { setEditCustomer(c); setShowModal(true); }}
          onDelete={setDeleteTarget}
          onAdd={() => { setEditCustomer(null); setShowModal(true); }}
        />
      </div>

      <AddCustomerModal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setEditCustomer(null); }}
        onSave={handleSave}
        editCustomer={editCustomer}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Customer"
        message={`Are you sure you want to delete ${deleteTarget?.name}?`}
        confirmLabel="Delete"
      />
    </div>
  );
}
