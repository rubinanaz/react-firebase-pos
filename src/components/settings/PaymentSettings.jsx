import { Banknote } from 'lucide-react';

export default function PaymentSettings() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Payment Methods</h2>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 max-w-md">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-emerald-100 rounded-lg">
            <Banknote size={24} className="text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Cash Only</h3>
            <p className="text-sm text-gray-500">Currently enabled payment method</p>
          </div>
        </div>
        <p className="text-sm text-gray-600">
          Card and digital payment integrations will be available in a future update.
          All transactions are processed as cash payments at checkout.
        </p>
      </div>
    </div>
  );
}
