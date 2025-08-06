import { createContext, useState } from "react";

export const GlobalContext = createContext();

export default function GlobalState({ children }) {
  const [formData, setFormData] = useState({
    type: "income",
    amount: 0,
    description: "",
  });
  const [value, setValue] = useState(0);
  const [totalExpence, setTotalExpence] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [allTransaction, setAllTransection] = useState([]);

  function handleFormSubmit(current) {
    if (!current.type || !current.description) {
      return;
    } else {
      setAllTransection([...allTransaction, { ...current, id: Date.now() }]);
    }
  }
  
  return (
    <GlobalContext.Provider
      value={{
        formData,
        setFormData,
        value,
        setValue,
        totalExpence,
        setTotalExpence,
        totalIncome,
        setTotalIncome,
        allTransaction,
        setAllTransection,
        handleFormSubmit,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
