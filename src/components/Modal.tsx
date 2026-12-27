import { useEffect, useId, useRef, ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  headerActions?: ReactNode;
  fullScreen?: boolean;
}

export default function Modal({
  title,
  subtitle,
  onClose,
  children,
  headerActions,
  fullScreen = false,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      dialogRef.current.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdrop}
      aria-labelledby={titleId}
      className={`series-modal ${fullScreen ? 'fullscreen' : ''}`}
    >
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-bg/90 px-5 py-4 backdrop-blur sm:px-7">
        <div className="min-w-0">
          {subtitle && (
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent mb-1">
              {subtitle}
            </p>
          )}
          <h2 id={titleId} className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-ink leading-none">
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {headerActions}
          <button
            type="button"
            className="btn !p-2"
            aria-label="Close modal"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
      </div>
      <div className={`min-h-0 flex-1 overflow-y-auto ${fullScreen ? 'p-3 sm:p-4 flex flex-col' : 'px-5 py-6 sm:px-7'}`}>
        {children}
      </div>
    </dialog>
  );
}
