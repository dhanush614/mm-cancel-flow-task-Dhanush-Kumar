'use client';

import { useCancelFlow, useFocusTrap } from '../../hooks/useCancelFlow';
import GateStartStep from '../steps/GateStartStep';
import Yes1CongratsSourceStep from '../steps/Yes1CongratsSourceStep';
import Yes2FeedbackStep from '../steps/Yes2FeedbackStep';
import Yes3VisaStep from '../steps/Yes3VisaStep';
import CompleteStep from '../steps/CompleteStep';
import NoBranchTodoStep from '../steps/NoBranchTodoStep';

export default function CancellationModal({
  onRequestClose,
  userId,
}: {
  onRequestClose: () => void;
  userId: string;
}) {
  const { state, dispatch, saveStep, finishFlow, stepMeta, foundViaCopy } = useCancelFlow();
  const modalRef = useFocusTrap(state.isOpen);

  if (!state.isOpen) dispatch({ type: 'OPEN' });

  // Validate the “Congrats + source” step to mirror the sample’s disabled Continue
  const isYes1Valid =
    state.jobFoundViaMM !== null &&
    state.rolesApplied !== null &&
    state.companiesEmailed !== null &&
    state.interviews !== null;

  const disableContinue =
    state.isSubmitting ||
    (state.current === 'YES_1_CONGRATS_SOURCE' && !isYes1Valid);

  return (
    <div
      role="dialog"
      aria-modal="true"
      // Takeover background (hide underlying page)
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50"
    >
      {/* Card */}
      <div
   ref={modalRef}
   className="relative z-10 w-full max-w-5xl mx-4 my-6 md:my-10
              rounded-2xl bg-white shadow-2xl
              border border-gray-100 overflow-hidden
              max-h-[70vh] flex flex-col"
 >
        {/* Header */}
        {state.current === 'GATE_START' ? (
  <div className="px-6 sm:px-8 py-4 border-b border-gray-200 flex items-center justify-between relative">
  {/* Empty div for left spacing */}
  <div style={{ width: 40 }} />
  {/* Centered title */}
  <div className="flex-1 flex justify-center">
    <h3 className="text-sm font-semibold text-gray-800">
      Subscription Cancellation
    </h3>
  </div>
  {/* Close button on the right */}
  <button
    className="text-gray-400 hover:text-gray-700 transition"
    onClick={() => { dispatch({ type: 'CLOSE' }); onRequestClose(); }}
    aria-label="Close"
  >
    <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
    </svg>
  </button>
</div>
) : (<div className="px-6 sm:px-8 py-4 border-b border-gray-200 flex items-center justify-between relative">
          {/* Back */}
          <button
            className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition p-2"
            onClick={() => dispatch({ type: 'BACK' })}
          >
            <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Centered title */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <h3 className="text-sm font-semibold text-gray-800">Subscription Cancellation</h3>
          </div>

          {/* Progress + Close on the right */}
    <div className="flex items-center gap-4 absolute right-8 top-1/2 -translate-y-1/2">
      {stepMeta.total > 0 && (
        <div className="hidden sm:flex items-center gap-2 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={[
                  'inline-block h-2 w-6 rounded-full',
                  i <= (stepMeta.index || 0) ? 'bg-gray-800' : 'bg-gray-300',
                ].join(' ')}
              />
            ))}
          </div>
          <span>
            Step {stepMeta.index} of {stepMeta.total}
          </span>
        </div>
      )}
      <button
        className="text-gray-400 hover:text-gray-700 transition"
        onClick={() => { dispatch({ type: 'CLOSE' }); onRequestClose(); }}
        aria-label="Close"
      >
        <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
        </svg>
      </button>
    </div>
  </div>
)}

        {/* Body */}
        <div className="px-6 sm:px-8 py-6 flex-1 overflow-visible md:overflow-visible">
          <div className="grid md:grid-cols-[1.1fr_360px] gap-5 items-start">
            {/* LEFT: step content */}
            <div className="space-y-6">
              {state.error && (
                <div className="rounded-md border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
                  {state.error}
                </div>
              )}

{state.current === 'GATE_START' && (
  <GateStartStep
    value={state.foundJob}
    onChange={(v) => dispatch({ type: 'SET_FOUND_JOB', value: v })}
    onNext={() => dispatch({ type: 'NEXT' })} // <-- Add this line
  />
)}

              {state.current === 'YES_1_CONGRATS_SOURCE' && (
                <Yes1CongratsSourceStep
                  jobFoundViaMM={state.jobFoundViaMM}
                  rolesApplied={state.rolesApplied}
                  companiesEmailed={state.companiesEmailed}
                  interviews={state.interviews}
                  onJobFoundChange={(v) => dispatch({ type: 'SET_JOB_FOUND_VIA_MM', value: v })}
                  onRolesAppliedChange={(v) => dispatch({ type: 'SET_ROLES_APPLIED', value: v })}
                  onCompaniesEmailedChange={(v) => dispatch({ type: 'SET_COMPANIES_EMAILED', value: v })}
                  onInterviewsChange={(v) => dispatch({ type: 'SET_INTERVIEWS', value: v })}
                />
              )}

              {state.current === 'YES_2_FEEDBACK' && (
                <Yes2FeedbackStep
                  value={state.freeFeedback}
                  onChange={(v) => dispatch({ type: 'SET_FREE_FEEDBACK', value: v })}
                />
              )}

              {state.current === 'YES_3_VISA' && (
                <Yes3VisaStep
                  value={state.visaHelp}
                  visaType={state.visaType}
                  copy={foundViaCopy}
                  onChange={(v) => dispatch({ type: 'SET_VISA_HELP', value: v })}
                  onVisaTypeChange={(t) => dispatch({ type: 'SET_VISA_TYPE', value: t })}
                />
              )}

              {state.current === 'COMPLETE' && (
                <CompleteStep visaHelp={state.visaHelp} visaType={state.visaType} />
              )}

              {state.current === 'NO_BRANCH_TODO' && <NoBranchTodoStep />}
            </div>

            {/* RIGHT: image column (desktop only) */}
           <div className="hidden md:block">
                <img
                    src="/empire-state-compressed.jpg"
                    alt="City skyline"
                    className="w-full h-[333px] object-cover rounded-2xl border border-gray-200"
                />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {stepMeta.index > 0 && stepMeta.total > 0 && (
              <>Step {stepMeta.index} of {stepMeta.total}</>
            )}
          </div>
          <div className="flex items-center gap-2">
            {state.current !== 'GATE_START' && state.current !== 'COMPLETE' && (
              <button
                onClick={() => dispatch({ type: 'BACK' })}
                className="px-3 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-50"
              >
                Back
              </button>
            )}

            {state.current === 'COMPLETE' ? (
  <button
    disabled={state.isSubmitting}
    onClick={async () => {
      await finishFlow(userId);
      onRequestClose();
    }}
    className="px-5 py-2.5 text-sm rounded-md bg-[#8952fc] text-white hover:bg-[#7b40fc] disabled:opacity-60"
  >
    {state.isSubmitting ? 'Finishing…' : 'Finish'}
  </button>
) : (
  state.current !== 'GATE_START' && (
    <button
      disabled={disableContinue}
      onClick={saveStep}
      className={`px-5 py-2.5 text-sm rounded-md transition
        ${disableContinue
          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
          : 'bg-[#8952fc] text-white hover:bg-[#7b40fc]'}`}
    >
      {state.isSubmitting ? 'Saving…' : 'Continue'}
    </button>
  )
)}
          </div>
        </div>
      </div>
    </div>
  );
}
