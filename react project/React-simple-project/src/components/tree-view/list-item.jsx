import { useState } from "react";
import MenuItems from "./item";

const MenuListItem = ({ item }) => {

  const [dispayCurrentChildern, setDisplayCurrentChildern] = useState({})

  const handleToogleChildern = (getChildern) => {
    setDisplayCurrentChildern({...dispayCurrentChildern,
      [getChildern]: !dispayCurrentChildern[getChildern]
  })
  }

//   const handleToggleChildren = (getChildren) => {
//     setDisplayCurrentChildern({
//         ...displayCurrentChildren,
//         [getChildren]: dispayCurrentChildern[getChildren] ? false : true
//     });
// }

  console.log(dispayCurrentChildern)
  
  return (
    <li>
      {item.label}
      <div className="">
      {item && item.children && item.children.length > 0 ? <span onClick={() => handleToogleChildern(item.children)}>
        {
          dispayCurrentChildern[item.children] ? '-' : '+'
        }
      </span> : null}
      </div>

      {item && item.children && item.children.length > 0 && dispayCurrentChildern[item.children] ? <MenuItems items={item.children} /> : null}
    </li>
  );
};

export default MenuListItem;
