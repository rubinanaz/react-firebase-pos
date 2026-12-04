import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSettings } from '../../context/SettingsContext';
import { PAPER_WIDTH_OPTIONS } from '../../utils/constants';

export default function PrinterSettings() {
  const { settings, updateSettings } = useSettings();
  const [paperWidth, setPaperWidth] = useState(settings.paperWidth);
  const [margins, setMargins] = useState(settings.margins);
  const [lineSpacing, setLineSpacing] = useState(settings.lineSpacing);

  const handleSave = async () => {
    await updateSettings({
      paperWidth: parseInt(paperWidth, 10),
      margins: parseInt(margins, 10),
      lineSpacing: parseFloat(lineSpacing),
    });
    toast.success('Printer settings saved');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Printer Settings</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Paper Width</label>
        <select
          value={paperWidth}
          onChange={(e) => setPaperWidth(e.target.value)}
          className="w-full max-w-full sm:max-w-xs px-3 py-2 border border-gray-200 rounded-lg text-sm"
        >
          {PAPER_WIDTH_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Margins (mm)</label>
        <input
          type="number"
          min="0"
          max="20"
          value={margins}
          onChange={(e) => setMargins(e.target.value)}
          className="w-full max-w-full sm:max-w-xs px-3 py-2 border border-gray-200 rounded-lg text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Line Spacing</label>
        <input
          type="number"
          min="1"
          max="3"
          step="0.1"
          value={lineSpacing}
          onChange={(e) => setLineSpacing(e.target.value)}
          className="w-full max-w-full sm:max-w-xs px-3 py-2 border border-gray-200 rounded-lg text-sm"
        />
      </div>
      <button
        onClick={handleSave}
        className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-lg hover:bg-accent/90"
      >
        Save Changes
      </button>
    </div>
  );
}
