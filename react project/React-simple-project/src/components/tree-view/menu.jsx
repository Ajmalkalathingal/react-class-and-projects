import MenuItems from "./item";

export default function TreeMenu({ menus = [] }) {
  return (
    <div className="">
      <MenuItems items={menus} />
    </div>
  );
}
