import { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import cities from "./cities.json";
import Header from "./components/Header";
import ListOfCities from "./components/ListOfCities";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "./components/Pagination";
function App() {
  const [hint, setHint] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [filterCities, setFilterCities] = useState(cities);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setError("");
      setPage(1);
      if (inputValue.length > 0) {
        const filteredCities = cities.filter((city) =>
          city.startsWith(inputValue.trim())
        );
        setHint(cities.find((city) => city.startsWith(inputValue)));
        setFilterCities(filteredCities);
        if (inputValue.charAt(0) !== inputValue.charAt(0).toUpperCase()) {
          setError("The first letter must be uppercase");
        } else if (!filteredCities.length) {
          setError("We dont have any city with this name");
        }
      } else {
        setHint("");
        setFilterCities(cities);
      }
    }, 300);
    return () => {
      clearTimeout(timeOut);
    };
  }, [inputValue]);

  useEffect(() => {
    if (error) toast(error);
    setTimeout(() => {
      setError("");
    }, 200);
  }, [error]);

  return (
    <>
      <Toaster
        toastOptions={{
          style: {
            color: "red",
            border: "1px solid red",
          },
        }}
      />
      <Header />
      <Input
        handleChange={(e) => setInputValue(e.target.value || "")}
        hint={hint}
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
      <ListOfCities cities={filterCities} page={page} />
      <Pagination page={page} setPage={setPage} cities={filterCities} />
    </>
  );
}

export default App;
