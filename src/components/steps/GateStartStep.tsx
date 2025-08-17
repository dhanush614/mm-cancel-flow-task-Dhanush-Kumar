'use client';
import { YesNo } from '../../hooks/useCancelFlow';

export default function GateStartStep({
  value,
  onChange,
  onNext,
}: {
  value: YesNo;
  onChange: (v: YesNo) => void;
  onNext: (v: YesNo) => void;
}) {
  // Handler to select and proceed
  const handleSelect = (v: YesNo) => {
    onChange(v);
    onNext(v);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left column */}
      <div className="space-y-6 flex-1">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold text-gray-800 leading-tight">
            Hey mate,<br />Quick one before you go.
          </h2>
          <h3 className="text-3xl italic font-semibold text-gray-800">
            Have you found a job yet?
          </h3>
          <p className="my-6 text-sm font-semibold text-gray-700">
            Whatever your answer, we just want to help you take the next step.<br />
            With visa support, or by hearing how we can do better.
          </p>
        </div>

        <div className="flex justify-center my-6">
            <hr className="w-3/2 border-gray-200" />
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => handleSelect('yes')}
            className={[
              'w-full px-4 py-3 rounded-xl border text-[15px] font-semibold transition',
              'shadow-inner',
              value === 'yes'
                ? 'border-gray-300 bg-indigo-100 text-gray-700'
                : 'border-gray-200 bg-white hover:bg-indigo-50 text-gray-700',
            ].join(' ')}
          >
            Yes, I’ve found a job
          </button>

          <button
            type="button"
            onClick={() => handleSelect('no')}
            className={[
              'w-full px-4 py-3 rounded-xl border text-[15px] font-semibold transition',
              'shadow-inner',
              value === 'no'
                ? 'border-gray-300 bg-indigo-100 text-gray-700'
                : 'border-gray-200 bg-white hover:bg-indigo-50 text-gray-700',
            ].join(' ')}
          >
            Not yet – I’m still looking
          </button>
        </div>
      </div>
    </div>
  );
}