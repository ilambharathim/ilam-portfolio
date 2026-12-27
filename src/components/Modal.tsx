import { useEffect, useId, useRef, ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  headerActions?: ReactNode;
}

export default function Modal({ title, subtitle, onClose, children, headerActions }: ModalProps) {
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

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      dialogRef.current.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby={titleId}
      className="portfolio-modal"
    >
      <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-bg/80 px-5 py-4 backdrop-blur sm:px-6">
        <div className="min-w-0">
          <h2 id={titleId} className="text-xl sm:text-2xl font-bold text-ink leading-snug">
            {title}
          </h2>
          {subtitle && <p className="mt-1 font-mono text-xs text-accent">{subtitle}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {headerActions}
          <button
            type="button"
            className="btn !p-2"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
      </div>
      <div className="overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
    </dialog>
  );
}
