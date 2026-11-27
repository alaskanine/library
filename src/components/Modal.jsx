import { useEffect, useRef } from 'react';

// Модальне вікно на основі <dialog>: фокус, Esc і затемнення фону дає сам браузер
export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
    >
      <div className="modal__body">
        <div className="modal__head">
          <h2 className="modal__title">{title}</h2>
          <button type="button" className="modal__close" aria-label="Закрити" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
