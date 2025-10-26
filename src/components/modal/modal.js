import React from 'react';
import PropTypes from 'prop-types';
import styles from './modal.module.css';

const Modal = (isOpen, image, title) => {
  
  if (isOpen === true) {
    return (
      <div className={styles.modal}>
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <h2>{title}</h2>
          </div>
          <div className={styles.modalBody}>
            <img className={styles.imgModal} src={image} alt={title} />
          </div>
          <div className={styles.modalFooter}>
            <button>Close</button>
          </div>
        </div>
      </div>
    );
  } else {
    return null;
  }

}

Modal.propTypes = {};

Modal.defaultProps = {};

export default Modal;
