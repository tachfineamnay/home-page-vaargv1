'use client';

import { AtelierBadge } from '../primitives/Badge';
import { cn } from '../utils/cn';

export interface TrackingStage {
  id: string;
  label: string;
  detail: string;
  timestamp: string;
  state: 'done' | 'active' | 'upcoming';
}

export interface OrderTrackingTimelineProps {
  orderNumber: string;
  statusLabel: string;
  stages: TrackingStage[];
  certificateCode?: string;
  className?: string;
}

export function OrderTrackingTimeline({
  orderNumber,
  statusLabel,
  stages,
  certificateCode,
  className,
}: OrderTrackingTimelineProps) {
  return (
    <div
      className={cn(
        'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-5',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
            Dossier {orderNumber}
          </span>
          <h3 className="font-headline text-title-lg font-semibold text-espresso">
            Suivi d&apos;atelier &amp; remise
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {certificateCode && (
            <AtelierBadge variant="ivory" mono>
              {certificateCode}
            </AtelierBadge>
          )}
          <AtelierBadge variant="espresso">{statusLabel}</AtelierBadge>
        </div>
      </div>

      <ol className="flex flex-col gap-4">
        {stages.map((stage, idx) => {
          const isLast = idx === stages.length - 1;
          return (
            <li key={stage.id} className="relative flex items-start gap-3.5">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-[13px] top-7 bottom-[-16px] w-px',
                    stage.state === 'done' ? 'bg-champagne' : 'bg-light-outline-variant'
                  )}
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 border',
                  stage.state === 'done'
                    ? 'bg-espresso text-champagne border-espresso'
                    : stage.state === 'active'
                    ? 'bg-champagne/20 text-espresso border-champagne ring-2 ring-champagne/30'
                    : 'bg-ivory text-light-outline border-light-outline-variant'
                )}
              >
                <span className="material-symbols-outlined text-body-md">
                  {stage.state === 'done'
                    ? 'check'
                    : stage.state === 'active'
                    ? 'precision_manufacturing'
                    : 'schedule'}
                </span>
              </span>
              <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div className="flex flex-col gap-0.5">
                  <span
                    className={cn(
                      'font-headline text-title-md',
                      stage.state === 'upcoming' ? 'text-light-on-surface-variant' : 'text-espresso font-semibold'
                    )}
                  >
                    {stage.label}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {stage.detail}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums shrink-0">
                  {stage.timestamp}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
