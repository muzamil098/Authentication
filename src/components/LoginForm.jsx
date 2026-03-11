import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "./input";
import Button from "./Button";
import styles from "../components.module.css";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    email,
    password,
  });

  const onEmailChangeHandler = (e) => {
    setEmail(e.target.value);
  };

  const onPasswordChangeHandler = (e) => {
    setPassword(e.target.value);
  };

  const onSubmitHandler = (e) => {
    e.preventDefault();

    setErrors((prevState) => ({
      ...prevState,
      email: email ? "" : "Please enter a valid email",
      password: !password
        ? "Please enter a password"
        : password.length < 6
          ? "Password must be at least 6 characters"
          : "",
    }));

    console.log("submit");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.formContainer}>
        <form className={styles.form} onSubmit={onSubmitHandler}>
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address
            </label>

            <Input
              id="email"
              type={"email"}
              value={email}
              onChangeHandler={onEmailChangeHandler}
              className={styles["input-field"]}
            />

            <p className={styles.errorText}>
              {errors.email && !email && errors.email}
            </p>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>

            <Input
              id="password"
              type={"password"}
              value={password}
              onChangeHandler={onPasswordChangeHandler}
              className={styles["input-field"]}
            />

            {/* Forgot password link */}
            <div className={styles.forgotPassword}>
              <Link to="/reset-password" className={styles.forgotPasswordLink}>
                Forgot Password?
              </Link>
            </div>

            <p className={styles.errorText}>
              {(!password && errors.password) ||
                (password.length < 6 && errors.password)}
            </p>
          </div>

          <Button className={styles.btn} type={"submit"}>
            Submit
          </Button>

          <p className={styles.registerText}>
            Don't have an account?{" "}
            <Link to="/register" className={styles.registerLink}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
