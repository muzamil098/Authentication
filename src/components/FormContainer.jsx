import React from "react";
import styles from "./components.module.css";
function FormContainer({ children }) {
  return <div className={styles.wrapper}>{children}</div>;
}

export default FormContainer;
