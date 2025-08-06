import { useEffect, useState } from "react";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import "./style.css";

export default function ScrollIndicator({ url, page = 1, limit = 10 }) {
  const [data, setData] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // const fetchImages = async (getUrl) => {
  //   try {
  //     setLoading(true);
  //     const result = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
  //     const getData = await result.json();
  //     // console.log(getData)

  //     if (getData) {
  //       setData(getData);
  //     } else {
  //       console.log("No data available");
  //     }
  //     setLoading(false);
  //   } catch (error) {
  //     setError(error.message);
  //     setLoading(false);
  //   }
  // };

  // function handleNext() {
  //   setCurrentSlide(currentSlide === data.length - 1 ? 0 : currentSlide + 1);
  //   console.log("right", currentSlide);
  // }
  // function handlePrevious() {
  //   setCurrentSlide(currentSlide === 0 ? data.length - 1 : currentSlide - 1);
  //   console.log("left", currentSlide);
  // }

  // useEffect(() => {
  //   if (url) fetchImages(url);
  // }, [url]);

  // if (loading) {
  //   return <div>Loading data! Please wait...</div>;
  // }

  // if (error) {
  //   return <div>Error occurred! {error}</div>;
  // }

  const fechData = async (getUrl) => {
    try {
      setLoading(true);
      const respose = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
      const responseData = await respose.json();

      if (responseData) {
        setData(responseData);
        setLoading(false);
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handlePrevious = () => {
    setCurrentSlide(currentSlide === 0 ? data.length - 1 : currentSlide - 1);
    console.log("back", currentSlide);
  };
  const handleNext = () => {
    setCurrentSlide(currentSlide === data.length - 1 ? 0 : currentSlide + 1);
    console.log("front", currentSlide);
  };

  useEffect(() => {
    if (url) fechData(url);
  }, [url]);
  if (loading) {
    return <div className="">Data loading</div>;
  }

  if (error) {
    return <div className="">Error occured {error}</div>;
  }

  return (
    <div className="container">
      <FaRegArrowAltCircleLeft
        onClick={handlePrevious}
        className="arrow arrow-left"
      />
      {data && data.length
        ? data.map((item, index) => (
            <img
              key={item.id}
              src={item.download_url}
              className={
                currentSlide === index
                  ? "current-image"
                  : " current-image hide-current-image"
              }
            />
          ))
        : null}
      <FaRegArrowAltCircleRight
        onClick={handleNext}
        className="arrow arrow-right"
      />
      <span className="circle-indicators">
        {data.length > 0
          ? data.map((item, index) => (
              <button
                onClick={() => setCurrentSlide(index)}
                className={
                  currentSlide === index
                    ? "current-indicator"
                    : "current-indicator inactive-indicator"
                }
                key={item.id}
              ></button>
            ))
          : null}
      </span>
    </div>
  );
}
