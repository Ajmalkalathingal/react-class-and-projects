import { useEffect, useState } from "react";

const useFeth = (url, optional = {}) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/products');
      if (!response.ok) {
        throw new Error(response.statusText);
      } else {
        const data = await response.json();
        console.log(data);
        setData(data);
        setLoading(false);
        setError(false);
      }
    } catch (error) {
      setLoading(false);
      setError(error);
    }

};
useEffect(() => {
  fetchData();
}, [url]);
  return { data, error, loading };
};
export default useFeth;
