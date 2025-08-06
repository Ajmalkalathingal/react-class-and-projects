import { useEffect, useState } from "react";

const UseLocalStorage = (key, defaluteValue) => {
  const [value, setValue] = useState(() => {
    let currentVlaue;

    try {
      currentVlaue = localStorage.getItem(
        JSON.parse(key) || String(defaluteValue)
      );
    } catch (error) {
      currentVlaue = defaluteValue;
    }

    return currentVlaue;
  });

  useEffect(() => {
    localStorage.setItem(key,JSON.stringify(value))
  }, [key, value]);

  return [value,setValue]
};

export default UseLocalStorage
