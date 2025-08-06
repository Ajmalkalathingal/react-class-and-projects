import { useContext } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../list-item";

const Favorites = () => {
  const { favorite } = useContext(GlobalContext);
  return (
    <div className="container mt-5">
      <div className="row">
        {favorite && favorite.length > 0 ? (
          favorite.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <RecipeItem item={item} />
            </div>
          ))
        ) : (
          <h1 className="text-center">No favorites products</h1>
        )}
      </div>
    </div>
  );
};

export default Favorites;
