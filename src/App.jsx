import { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import cities from "./cities.json";
function App() {
  const [hint, setHint] = useState("");
  const handleChange = (e) => {
    const filteredCity = cities.find((city) => city.startsWith(e.target.value));

    setHint(filteredCity);
  };
  useEffect(()=>{
    console.log(hint);
    
  },[hint])
  
  return (
    <>
      <Input handleChange={handleChange} hint={hint} />
    </>
  );
}

export default App;
