import { useRef } from "react";
import useFeth from "../use-feach";

const ScrolBottomAndUp = () => {
  const { data, loading, error } = useFeth(
    "https://dummyjson.com/products",
    {}
  );

  const ref = useRef();

  const handleScroleBotttom = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const handleScroleUp = () => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
      <div className="">
        {loading ? <p>plaese wait data is loading</p> : null}
        {error ? <p> something went wrong</p> : null}
      <h1>Scroll bottom and up</h1>
      <button onClick={handleScroleUp}>Scroll Bottom</button>


      {data && data.products && data.products.length
        ? data.products.map((productItem) => (
            <div key={productItem.id} className="">
              <p>{productItem.title}</p>
            </div>
          ))
        : null}

      <button ref={ref} onClick={handleScroleBotttom}>Scroll Bottom</button>
    </div>
  );
};


export default ScrolBottomAndUp;