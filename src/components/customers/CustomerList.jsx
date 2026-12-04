import { Users } from 'lucide-react';
import CustomerRow from './CustomerRow';
import EmptyState from '../shared/EmptyState';
import { CustomerRowSkeleton } from '../shared/LoadingSkeleton';

const tableHeaderClass =
  'px-3 sm:px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap';

function CustomerTable({ children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
      <table className="w-full min-w-[640px]">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className={tableHeaderClass}>Customer</th>
            <th className={tableHeaderClass}>Phone</th>
            <th className={tableHeaderClass}>Orders</th>
            <th className={tableHeaderClass}>Spent</th>
            <th className={tableHeaderClass}>Actions</th>
          </tr>
        </thead>
        {children}
      </table>
    </div>
  );
}

export default function CustomerList({
  customers,
  loading,
  onEdit,
  onDelete,
  onAdd,
}) {
  if (loading) {
    return (
      <CustomerTable>
        <tbody>
          {Array.from({ length: 5 }).map((_, i) => (
            <CustomerRowSkeleton key={i} />
          ))}
        </tbody>
      </CustomerTable>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm">
        <EmptyState
          icon={Users}
          title="No customers yet"
          description="Add your first customer to get started."
          actionLabel="Add Customer"
          onAction={onAdd}
        />
      </div>
    );
  }

  return (
    <CustomerTable>
      <tbody className="divide-y divide-gray-100">
        {customers.map((customer) => (
          <CustomerRow
            key={customer.id}
            customer={customer}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </CustomerTable>
  );
}
