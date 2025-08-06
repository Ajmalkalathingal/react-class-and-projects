import { useEffect, useState } from "react";
import './styles.css';

const ScrollingIndicatorProgress = ({ url }) => {
  const [data, setData] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const fetchData = async (url) => {
    try {
      setLoading(true);
      const respone = await fetch(url);
      const result = await respone.json();
      console.log("hhh", result);

      if (result && result.products && result.products.length > 0) {
        setData(result.products);
        setLoading(false);
      }
    } catch (error) {
      setErrorMessage(error.message);
      setLoading(false);
    }
  };

  const handleScrollPercentage = () => {
    console.log(
      document.body.scrollTop,
      document.documentElement.scrollTop,
      document.documentElement.scrollHeight,
      document.documentElement.clientHeight
    );

    const howMuchScroll =
      document.body.scrollTop || document.documentElement.scrollTop;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    setScrollPercentage((howMuchScroll / height) * 100);
  };

  useEffect(() => {
    if (url) fetchData(url);
  }, [url]);

  useEffect(() => {
    window.addEventListener("scroll", handleScrollPercentage);

    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  console.log(data);
  console.log(scrollPercentage);

  if (loading) {
    return <div className="">Data loading</div>;
  }
  if (errorMessage) {
    return <div className="">error occured {errorMessage}</div>;
  }
  return (
    <div className="">
      <div className="top-container">
        <h1>Custom Scroll Indicator</h1>
        <div className="scroll-progress-tracking-container">
          <div
            className="current-progress-bar"
            style={{ width: `${scrollPercentage}%` }}
          ></div>
        </div>
      </div>
      <div className="">
        {data && data.length > 0
          ? data.map((dataItem, index) => <p key={index}>{dataItem.title}</p>)
          : null}
      </div>
    </div>
  );
};

export default ScrollingIndicatorProgress;
