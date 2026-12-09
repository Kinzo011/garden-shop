import React from 'react';
import closeIcon from '../../assets/icons/close.svg';
import styles from './Modal.module.css';

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          <img src={closeIcon} alt="Close" />
        </button>
        {children}
      </div>
    </div>
  );
}
