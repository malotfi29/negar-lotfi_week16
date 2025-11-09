import styles from "./Header.module.css";
import { FaMoon } from "react-icons/fa";
import { FiSun } from "react-icons/fi";

function Header() {
  return (
    <div className={styles.container}>
      <h2>Botostart | Search cities</h2>
    </div>
  );
}

export default Header;
