import { useContext } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../list-item";

const Home = () => {
  const { recipeList } = useContext(GlobalContext);

  return (
    <div className="container mt-5">
      <div className="row">
        {recipeList && recipeList.length > 0 ? (
          recipeList.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <RecipeItem item={item} />
            </div>
          ))
        ) : (
          <h1 className="text-center">please search food products</h1>
        )}
      </div>
    </div>
  );
};

export default Home;
