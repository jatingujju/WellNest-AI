import type { ReactNode } from 'react';

export function WellnessDisclaimer({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`rounded-2xl border border-lavender-200 bg-lavender-50 p-4 text-sm leading-relaxed text-ink-600 ${className}`}>
      {children ?? (
        <>
          <span className="font-semibold text-navy-800">Wellness note:</span> WellNest AI is a
          general wellness tool, not a medical service. It does not diagnose conditions or replace
          advice from qualified healthcare professionals.
        </>
      )}
    </div>
  );
}
