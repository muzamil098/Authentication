import React from "react";
function Input({ type, value, onChangeHandler, className }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChangeHandler}
      className={className}
    />
  );
}

export default Input;
