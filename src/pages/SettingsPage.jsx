import { useState } from 'react';
import {
  Building2,
  Percent,
  Receipt,
  Printer,
  CreditCard,
  SlidersHorizontal,
} from 'lucide-react';
import Navbar from '../components/shared/Navbar';
import BusinessInfo from '../components/settings/BusinessInfo';
import TaxCurrency from '../components/settings/TaxCurrency';
import ReceiptEditor from '../components/settings/ReceiptEditor';
import PrinterSettings from '../components/settings/PrinterSettings';
import PaymentSettings from '../components/settings/PaymentSettings';
import Preferences from '../components/settings/Preferences';

const tabs = [
  { id: 'business', label: 'Business Info', icon: Building2, component: BusinessInfo },
  { id: 'tax', label: 'Tax & Currency', icon: Percent, component: TaxCurrency },
  { id: 'receipt', label: 'Receipt', icon: Receipt, component: ReceiptEditor },
  { id: 'printer', label: 'Printer', icon: Printer, component: PrinterSettings },
  { id: 'payment', label: 'Payment', icon: CreditCard, component: PaymentSettings },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal, component: Preferences },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('business');
  const ActiveComponent = tabs.find((t) => t.id === activeTab)?.component || BusinessInfo;

  return (
    <div className="min-h-screen bg-page">
      <Navbar />
      <div className="p-3 sm:p-4 max-w-[1600px] mx-auto">
        <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Settings</h1>
        <div className="flex flex-col lg:flex-row gap-4">
          <aside className="lg:w-56 flex-shrink-0 min-w-0">
            <nav className="bg-white rounded-xl shadow-sm p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible scrollbar-thin">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 lg:flex-shrink lg:w-full ${
                    activeTab === id
                      ? 'bg-accent/10 text-accent'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={18} className="shrink-0" />
                  {label}
                </button>
              ))}
            </nav>
          </aside>
          <main className="flex-1 min-w-0 bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <ActiveComponent />
          </main>
        </div>
      </div>
    </div>
  );
}
