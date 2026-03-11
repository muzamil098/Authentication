import styles from "./Modal.module.css";

const Modal = ({ children, title }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2 className={styles.title}>{title}</h2>
          <button className={styles.closeBtn}>×</button>
        </div>

        <div className={styles.modalBody}>{children}</div>

        <div className={styles.modalFooter}>
          <button className={styles.secondaryBtn}>Cancel</button>
          <button className={styles.primaryBtn}>Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
