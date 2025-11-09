import styles from "./Header.module.css";
import { FaMoon } from "react-icons/fa";

function Header() {
  return (
    <div className={styles.container}>
      <h2>Botostart | Search cities</h2>

      <FaMoon />
    </div>
  );
}

export default Header;
