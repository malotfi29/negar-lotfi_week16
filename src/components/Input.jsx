import styles from "./Input.module.css";
import { IoSearch } from "react-icons/io5";
import { IoIosCloseCircleOutline } from "react-icons/io";

const Input = ({ handleChange, hint, inputValue, setInputValue }) => {
  return (
    <div className={styles.container}>
      <IoSearch className={styles.btnSearch} />
      <div className={styles.input}>
        <label htmlFor="input">{hint}</label>
        <input
          type="text"
          id="input"
          onChange={handleChange}
          value={inputValue}
        ></input>
      </div>
      <IoIosCloseCircleOutline
        className={styles.btnClose}
        onClick={() => setInputValue("")}
      />
    </div>
  );
};

export default Input;
