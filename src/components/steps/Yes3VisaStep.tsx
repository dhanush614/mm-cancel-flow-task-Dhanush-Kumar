'use client';
import { YesNo } from '../../hooks/useCancelFlow';

export default function Yes3VisaStep({
  value,
  visaType,
  copy,
  onChange,
  onVisaTypeChange,
}: {
  value: YesNo;
  visaType: string;
  copy: { header: string; prompt: string; yesTextboxLabel: string; noTextboxLabel: string };
  onChange: (v: YesNo) => void;
  onVisaTypeChange: (t: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium text-gray-900 mb-1">{copy.header}</p>
        <p className="text-sm text-gray-700">{copy.prompt}</p>
      </div>

      <div className="flex items-center gap-4">
        {(value === null || value === 'yes') && (
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="radio" name="visaHelp" className="h-4 w-4" checked={value === 'yes'} onChange={() => onChange('yes')} />
            <span className="text-sm text-gray-900">Yes</span>
          </label>
        )}
        {(value === null || value === 'no') && (
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="radio" name="visaHelp" className="h-4 w-4" checked={value === 'no'} onChange={() => onChange('no')} />
            <span className="text-sm text-gray-900">No</span>
          </label>
        )}
      </div>

      {value === 'yes' && (
        <div className="space-y-2">
          <label className="block text-sm text-gray-700">{copy.yesTextboxLabel}</label>
          <input
            type="text"
            value={visaType}
            onChange={(e) => onVisaTypeChange(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g., H-1B, O-1, J-1, TN, EB-2"
          />
          <p className="text-xs text-gray-500">We’ll use this to connect you with the right support.</p>
        </div>
      )}

      {value === 'no' && (
        <div className="space-y-2">
          <label className="block text-sm text-gray-700">{copy.noTextboxLabel}</label>
          <input
            type="text"
            value={visaType}
            onChange={(e) => onVisaTypeChange(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g., H-1B, O-1, J-1, TN, EB-2 (optional)"
          />
        </div>
      )}
    </div>
  );
}
