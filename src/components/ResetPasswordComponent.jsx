import { Link } from "react-router-dom";
import Input from "../components/input";
import Button from "../components/Button";
import styles from "../components.module.css";

const ResetPasswordComponent = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.formContainer}>
        <form className={styles.form}>
          <h2 className={styles.heading}>Reset Password</h2>

          <p className={styles.description}>
            Enter your email address and we will send you a password reset link.
          </p>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address
            </label>

            <Input id="email" type="email" className={styles["input-field"]} />

            <p className={styles.errorText}></p>
          </div>

          <Button className={styles.btn} type="submit">
            Send Reset Link
          </Button>

          <p className={styles.loginText}>
            Remember your password?{" "}
            <Link to="/" className={styles.loginLink}>
              Back to Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordComponent;
