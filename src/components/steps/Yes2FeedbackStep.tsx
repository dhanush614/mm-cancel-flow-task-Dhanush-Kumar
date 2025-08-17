'use client';

export default function Yes2FeedbackStep({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm text-gray-700 mb-1">
        What’s one thing you wish we could’ve helped you with?
      </label>
      <textarea
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Tell us in a few words (optional)"
        maxLength={500}
      />
      <div className="flex justify-end">
        <span className="text-xs text-gray-500">{value.length}/500</span>
      </div>
    </div>
  );
}
