'use client';
import { YesNo } from '../../hooks/useCancelFlow';

export default function CompleteStep({
  visaHelp,
  visaType,
}: {
  visaHelp: YesNo;
  visaType: string;
}) {
  return (
    <div className="space-y-3">
      {visaHelp === 'yes' ? (
        <>
          <p className="text-sm text-gray-900 font-medium">Cancellation’s processed.</p>
          <p className="text-sm text-gray-700">
            We’ll reach out shortly to help with your <span className="font-medium">{visaType || 'visa'}</span>.
          </p>
        </>
      ) : (
        <>
          <p className="text-sm text-gray-900 font-medium">All done — cancellation’s processed.</p>
          <p className="text-sm text-gray-700">Thanks for being with us, and best of luck in your new role!</p>
        </>
      )}
    </div>
  );
}
