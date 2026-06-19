'use client';
import { useEffect, type ReactNode, type MouseEvent, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import css from './Modal.module.css';

interface ModalProps {
  onClose?: () => void;
  children: ReactNode;
}

export default function Modal({ onClose, children }: ModalProps) {
  const router = useRouter();

  const handleClose = useCallback(() => {
  if (onClose) {
    onClose();
  } else {
    router.back();
  }
}, [onClose, router]);

useEffect(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.code === 'Escape') handleClose();
  };
  document.addEventListener('keydown', handleKeyDown);
  document.body.style.overflow = 'hidden';
  return () => {
    document.removeEventListener('keydown', handleKeyDown);
    document.body.style.overflow = '';
  };
}, [handleClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) handleClose();
  };

  return createPortal(
    <div className={css.backdrop} onClick={handleBackdropClick} role="dialog" aria-modal="true">
      <div className={css.modal}>{children}</div>
    </div>,
    document.body
  );
}