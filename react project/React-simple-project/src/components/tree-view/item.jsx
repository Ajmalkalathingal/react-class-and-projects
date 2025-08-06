import MenuListItem from "./list-item";

const MenuItems = ({ items = [] }) => {
  return (
    <div className="">
      {items.length > 0
        ? items.map((itemList, index) => (
            <ul key={index}>
              <MenuListItem item={itemList} />
            </ul>
          ))
        : null}
    </div>
  );
};

export default MenuItems;
