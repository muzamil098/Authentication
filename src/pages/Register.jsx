import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/input";
import Button from "../components/Button";
import PasswordStrengthIndicator from "../components/PasswordStrengthIndicator";
import styles from "../components.module.css";

const Register = () => {
  const [formInputValues, setFormInputValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  function onNameChangeHandler(e) {
    setFormInputValues({ ...formInputValues, name: e.target.value });
  }

  function onEmailChangeHandler(e) {
    setFormInputValues({ ...formInputValues, email: e.target.value });
  }

  function onPasswordChangeHandler(e) {
    setFormInputValues({ ...formInputValues, password: e.target.value });
  }

  function submitHandler(e) {
    e.preventDefault();

    if (
      formInputValues.email === "" ||
      formInputValues.password === "" ||
      formInputValues.name === ""
    ) {
      setErrors({
        name: formInputValues.name === "" ? "Name is required" : "",
        email: formInputValues.email === "" ? "Email is required" : "",
        password: formInputValues.password === "" ? "Password is required" : "",
      });
    } else {
      setErrors({
        name: "",
        email: "",
        password: "",
      });
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.formContainer}>
        <form className={styles.form} onSubmit={submitHandler}>
          <h2 className={styles.heading}>Create Account</h2>

          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Full Name
            </label>

            <Input
              id="name"
              type="text"
              onChangeHandler={onNameChangeHandler}
              className={styles["input-field"]}
              value={formInputValues.name}
            />

            <p className={styles.errorText}>{errors.name}</p>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address
            </label>

            <Input
              id="email"
              type="email"
              onChangeHandler={onEmailChangeHandler}
              className={styles["input-field"]}
              value={formInputValues.email}
            />

            <p className={styles.errorText}>{errors.email}</p>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>

            <Input
              id="password"
              type="password"
              onChangeHandler={onPasswordChangeHandler}
              className={styles["input-field"]}
              value={formInputValues.password}
            />

            <PasswordStrengthIndicator />

            <p className={styles.errorText}>{errors.password}</p>
          </div>

          <Button className={styles.btn} type="submit">
            Register
          </Button>

          <p className={styles.loginText}>
            Already have an account?{" "}
            <Link to="/" className={styles.loginLink}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
