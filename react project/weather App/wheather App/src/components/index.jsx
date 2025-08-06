import { useState } from "react";
import Search from "./search";
import { useEffect } from "react";

const Weather = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = (searchData) => {
    feachData(searchData);
    console.log(search);
  };

  const feachData = async (params) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${params}&appid=5e33d393c6c30624445009dc4e792be1`
      );
      const data = await response.json();
      if (data.cod === "404") {
        setLoading(false);
        setError(data.message);
        setWeatherData(null);
      } else {
        setLoading(false);
        setWeatherData(data);
      }
    } catch (error) {
      setaloding(false);
      setError(error);
    }
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString("en-us", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  useEffect(() => {
    feachData("china");
  }, []);

  console.log(weatherData);
  return (
    <>
      <Search
        setsearch={setSearch}
        search={search}
        handleSearch={handleSearch}
      />
      {loading ? (
        <p>please wait data is loading </p>
      ) : (
        <div className="card container mt-2" style={{ width: "60rem" }}>
          <div className="card-body">
            <h5 className="card-title">
              {weatherData ? weatherData.name : "wrong input"} ,{" "}
              {weatherData?.sys?.country}
            </h5>
            <p className="date" style={{ textAlign: "right" }}>
              {getCurrentDate()}
            </p>
            <h6 className="card-subtitle mb-2 text-body-secondary">
              {weatherData?.id}
            </h6>
            <p className="card-text">{weatherData?.weather[0].description}.</p>
            <p>{weatherData? 'Wind Speed: ' +weatherData.wind.speed + 'm/s' : ''} </p>
            <p>Humidity: {weatherData?weatherData.main.humidity : ''}%</p>
            {/* <a href="#" className="card-link">
              Another link
            </a> */}
          </div>
        </div>
      )}
    </>
  );
};

export default Weather;
