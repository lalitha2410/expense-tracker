import { X } from 'lucide-react';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = '440px',
  disableOutsideClick = false,
  disableClose = false,
}) {
  if (!isOpen) return null;

  const handleOverlayClick = () => {
    if (disableClose || disableOutsideClick) return;
    onClose();
  };

  return (
    <div className='modal-overlay' onClick={handleOverlayClick}>
      <div
        className='modal-panel'
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='modal-head'>
          <h2 className='modal-title'>{title}</h2>
          {!disableClose && (
            <button type='button' className='modal-close' onClick={onClose}>
              <X size={18} />
            </button>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}
