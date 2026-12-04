import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children, size = 'md', showClose = true }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className={`relative w-full ${sizeClasses[size]} max-h-[92dvh] sm:max-h-[90vh] flex flex-col bg-white rounded-t-2xl sm:rounded-[12px] shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || showClose) && (
          <div
            className={`flex items-center justify-between shrink-0 px-4 sm:px-6 py-4 ${
              title ? 'border-b border-gray-100' : ''
            }`}
          >
            {title ? (
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 pr-2">{title}</h2>
            ) : (
              <span />
            )}
            {showClose && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors shrink-0"
              >
                <X size={20} />
              </button>
            )}
          </div>
        )}
        <div
          className={`flex-1 overflow-y-auto overscroll-contain ${
            title ? 'p-4 sm:p-6' : 'p-4 sm:p-6'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
