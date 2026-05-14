import { useState, useEffect } from "react";
import AddEntryButton from "./components/AddEntryButton";
import EntryList from "./components/EntryList";

const readFromLocalStorage = () => {
    const storedDiaries = JSON.parse(localStorage.getItem("dairies") || "[]");
    return storedDiaries;
  };


const App = () => {

  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const data = readFromLocalStorage();
    setEntries(data);
  
    
  }, []);

  const handleSave= (newEntry) => {

    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem("dairies", JSON.stringify(updatedEntries));

  }
  

  return (
    <div className=" bg-amber-50 container mx-auto px-4">
      <h1 className="text-4xl font-bold text-center text-amber-800 font-serif mt-10 mb-2 tracking-wide">Personal Diary</h1>
      <p className="text-center text-gray-500 italic text-sm mb-8">Your story shall be written by yourself...therefore drops inputs daily </p>
      <AddEntryButton  onSave={handleSave} entries={entries}/>
      <EntryList entries={entries} />
    
    </div>
     
  );
};

export default App;
