import { useEffect, useState } from "react";
import styles from "./ListOfCities.module.css";

function ListOfCities({ cities, page }) {
  const [firstCityToShow, setFirstCityToShow] = useState(null);
  const [lastCityToShow, setLastCityToShow] = useState(null);

  useEffect(() => {
    setFirstCityToShow((page - 1) * 40);
    setLastCityToShow(page * 40 - 1);
  }, [page]);

  return (
    <div className={styles.container}>
      {cities.map((city, index) =>
        index >= firstCityToShow && index <= lastCityToShow ? (
          <p key={index}>{city}</p>
        ) : null
      )}
    </div>
  );
}

export default ListOfCities;
