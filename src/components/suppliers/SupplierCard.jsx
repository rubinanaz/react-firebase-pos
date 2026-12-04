import { memo } from 'react';
import { Mail, Phone, MapPin, Pencil, Trash2 } from 'lucide-react';
import Badge from '../shared/Badge';

function SupplierCard({ supplier, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
          <p className="text-sm text-gray-500">{supplier.company}</p>
        </div>
        <Badge variant={supplier.active ? 'success' : 'danger'}>
          {supplier.active ? 'Active' : 'Inactive'}
        </Badge>
      </div>
      <div className="space-y-2 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-2">
          <Mail size={14} className="text-gray-400" />
          <span>{supplier.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-gray-400" />
          <span>{supplier.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-gray-400" />
          <span>{supplier.address}</span>
        </div>
      </div>
      {supplier.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {supplier.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <p className="text-xs text-gray-500 mb-4">
        Contact: {supplier.contactPerson} · Payment: {supplier.paymentTerms}
      </p>
      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(supplier)}
          className="flex-1 flex items-center justify-center gap-1 py-2 text-sm text-gray-600 hover:text-accent hover:bg-accent/5 rounded-lg transition-colors"
        >
          <Pencil size={14} />
          Edit
        </button>
        <button
          onClick={() => onDelete(supplier)}
          className="flex-1 flex items-center justify-center gap-1 py-2 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}

export default memo(SupplierCard);
