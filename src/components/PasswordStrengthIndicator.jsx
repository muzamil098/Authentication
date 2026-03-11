import styles from "../components.module.css";

const PasswordStrengthIndicator = () => {
  return (
    <div className={styles.container}>
      <p className={`${styles.rule} ${styles.invalid}`}>
        <span className={styles.icon}>✖</span>
        At least 6 characters
      </p>

      <p className={`${styles.rule} ${styles.invalid}`}>
        <span className={styles.icon}>✖</span>
        Contains a capital letter
      </p>

      <p className={`${styles.rule} ${styles.invalid}`}>
        <span className={styles.icon}>✖</span>
        Contains a special character
      </p>
    </div>
  );
};

export default PasswordStrengthIndicator;
