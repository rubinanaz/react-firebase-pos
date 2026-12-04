import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/shared/Navbar';
import SummaryCards from '../components/inventory/SummaryCards';
import InventoryTable from '../components/inventory/InventoryTable';
import CategoryManager from '../components/inventory/CategoryManager';
import AddProductModal from '../components/products/AddProductModal';
import EditProductModal from '../components/products/EditProductModal';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import { useFirebaseData } from '../context/FirebaseDataContext';

export default function InventoryPage() {
  const {
    products: productList,
    categories: categoryList,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
  } = useFirebaseData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (searchParams.get('add') === '1') {
      setShowAddModal(true);
      const next = new URLSearchParams(searchParams);
      next.delete('add');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleAddProduct = async (data) => {
    await addProduct(data);
  };

  const handleEditProduct = async (data) => {
    await updateProduct(data);
  };

  const handleDeleteProduct = async () => {
    await deleteProduct(deleteTarget.id);
    setDeleteTarget(null);
  };

  const handleAddCategory = async (cat) => {
    await addCategory(cat);
  };

  const handleDeleteCategory = async (cat) => {
    const inUse = productList.some((p) => p.category === cat.name);
    if (inUse) {
      toast.error('Cannot delete category in use by products');
      return;
    }
    await deleteCategory(cat.id);
  };

  return (
    <div className="min-h-screen bg-page">
      <Navbar />
      <div className="p-3 sm:p-4 space-y-4 max-w-[1600px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900">Inventory Management</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90"
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>

        <SummaryCards products={productList} />

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
          <div className="xl:col-span-3">
            <InventoryTable
              products={productList}
              onEdit={setEditProduct}
              onDelete={setDeleteTarget}
            />
          </div>
          <div>
            <CategoryManager
              categories={categoryList}
              onAdd={handleAddCategory}
              onDelete={handleDeleteCategory}
            />
          </div>
        </div>
      </div>

      <AddProductModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddProduct}
        categories={categoryList}
      />

      <EditProductModal
        isOpen={!!editProduct}
        onClose={() => setEditProduct(null)}
        onSave={handleEditProduct}
        product={editProduct}
        categories={categoryList}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteProduct}
        title="Delete Product"
        message={`Are you sure you want to delete ${deleteTarget?.name}?`}
        confirmLabel="Delete"
      />
    </div>
  );
}
