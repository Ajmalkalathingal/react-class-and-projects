import { useState } from "react";
import { FaStar } from "react-icons/fa6";
import './style.css';

const StarRating = ({ numberOfStar = 5 }) => {
  const [rating, setReating] = useState(0);
  const [hover, setHover] = useState(0);

  const handleClick = (getINdex) => {
    // console.log(getINdex);
    setReating(getINdex)
  };

  const handleMouseEnter = (getINdex) => {
    // console.log(getINdex);
    setHover(getINdex)
  };

  const handleMouseLeave = () => {
    // console.log(getINdex);
    setHover(rating)
  };

  return (
    <div className="">
      {[...Array(numberOfStar)].map((_, index) => {
        index += 1;
        console.log(index)
        return (
          <FaStar
            onClick={() => handleClick(index)}
            className={index <= (hover || rating) ? 'active' :'inactive'}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
            key={index}
            size={40}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
