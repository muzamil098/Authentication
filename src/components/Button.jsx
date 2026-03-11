import styles from "../components.module.css";
function Button({ type, children, onClickHandler }) {
  return (
    <button type={type} className={` ${styles.btn}`} onClick={onClickHandler}>
      {children}
    </button>
  );
}

export default Button;
