'use client';
import { YesNo } from '../../hooks/useCancelFlow';

type RangeOption = { label: string; value: string };

const ranges = {
  rolesApplied: [
    { label: '0', value: '0' },
    { label: '1 – 5', value: '1-5' },
    { label: '6 – 20', value: '6-20' },
    { label: '20+', value: '20+' },
  ],
  emailedCompanies: [
    { label: '0', value: '0' },
    { label: '1 – 5', value: '1-5' },
    { label: '6 – 20', value: '6-20' },
    { label: '20+', value: '20+' },
  ],
  interviews: [
    { label: '0', value: '0' },
    { label: '1 – 2', value: '1-2' },
    { label: '3 – 5', value: '3-5' },
    { label: '5+', value: '5+' },
  ],
};

export default function Yes1CongratsSourceStep({
  jobFoundViaMM,
  rolesApplied,
  companiesEmailed,
  interviews,
  onJobFoundChange,
  onRolesAppliedChange,
  onCompaniesEmailedChange,
  onInterviewsChange,
}: {
  jobFoundViaMM: YesNo;
  rolesApplied: string | null;
  companiesEmailed: string | null;
  interviews: string | null;
  onJobFoundChange: (v: YesNo) => void;
  onRolesAppliedChange: (v: string) => void;
  onCompaniesEmailedChange: (v: string) => void;
  onInterviewsChange: (v: string) => void;
}) {
  const renderOptions = (opts: RangeOption[], selected: string | null, onSelect: (v: string) => void) => (
    <div className="flex gap-2 flex-wrap">
      {opts.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onSelect(o.value)}
          className={`flex-1 min-w-[64px] px-3 py-2 rounded-md border text-sm font-medium transition
            ${selected === o.value
              ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
              : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left content */}
      <div className="flex-1 space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Congrats on the new role! 🎉
        </h2>

        {/* Job found with MM */}
        <div className="space-y-2">
          <p className="text-base font-medium text-gray-900">Did you find this job with MigrateMate?*</p>
          <div className="flex gap-2">
            {['yes', 'no'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onJobFoundChange(opt as YesNo)}
                className={`flex-1 px-3 py-2 rounded-md border text-sm font-medium transition
                  ${jobFoundViaMM === opt
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'}`}
              >
                {opt === 'yes' ? 'Yes' : 'No'}
              </button>
            ))}
          </div>
        </div>

        {/* How many roles applied */}
        <div className="space-y-2">
          <p className="text-base font-medium text-gray-900">
            How many roles did you <span className="underline">apply</span> for through Migrate Mate?*
          </p>
          {renderOptions(ranges.rolesApplied, rolesApplied, onRolesAppliedChange)}
        </div>

        {/* How many companies emailed */}
        <div className="space-y-2">
          <p className="text-base font-medium text-gray-900">
            How many companies did you <span className="underline">email</span> directly?*
          </p>
          {renderOptions(ranges.emailedCompanies, companiesEmailed, onCompaniesEmailedChange)}
        </div>

        {/* How many interviews */}
        <div className="space-y-2">
          <p className="text-base font-medium text-gray-900">
            How many different companies did you <span className="underline">interview</span> with?*
          </p>
          {renderOptions(ranges.interviews, interviews, onInterviewsChange)}
        </div>
      </div>
    </div>
  );
}
