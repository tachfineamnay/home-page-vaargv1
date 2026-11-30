'use client';

import { ReactNode, useEffect } from 'react';
import { cn } from '../utils/cn';

export interface AtelierDialogProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function AtelierDialog({
  isOpen,
  onClose,
  ariaLabel,
  maxWidthClass = 'max-w-2xl',
  children,
}: AtelierDialogProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={cn(
          'w-full rounded-xl overflow-hidden bg-ivory text-espresso border border-light-outline-variant shadow-2xl',
          maxWidthClass
        )}
      >
        {children}
      </div>
    </div>
  );
}

export interface AtelierDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  eyebrow?: string;
  title: string;
  closeLabel?: string;
  footer?: ReactNode;
  children: ReactNode;
}

export function AtelierDrawer({
  isOpen,
  onClose,
  ariaLabel,
  eyebrow,
  title,
  closeLabel = 'Fermer',
  footer,
  children,
}: AtelierDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-espresso/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-ivory text-espresso h-full flex flex-col border-l border-light-outline-variant shadow-2xl">
        <div className="p-6 border-b border-light-outline-variant flex items-center justify-between">
          <div>
            {eyebrow && (
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                {eyebrow}
              </span>
            )}
            <h2 className="font-display text-headline-lg font-semibold text-espresso">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">{children}</div>

        {footer && (
          <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
