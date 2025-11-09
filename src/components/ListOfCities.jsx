import styles from "./ListOfCities.module.css";
import { RotatingLines } from "react-loader-spinner";

function ListOfCities({ cities }) {
  return (
    <div className={styles.container}>
      {cities.map((city, index) => (
        <p key={index}>{city}</p>
      ))}
    </div>
  );
}

export default ListOfCities;
