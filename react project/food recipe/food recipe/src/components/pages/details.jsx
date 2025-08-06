import { useContext, useEffect } from "react";
import { GlobalContext } from "../../context";
import { useParams } from "react-router-dom";
import Favorites from "./favorites";

const Details = () => {
  const { id } = useParams();
  const {
    recipeDetailsData,
    setRecipeDetailsData,
    favorite,
    handleAddFavorites,
  } = useContext(GlobalContext);

  useEffect(() => {
    async function getRecieDetails() {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`
      );
      const data = await response.json();

      if (data && data?.data) {
        setRecipeDetailsData(data?.data);
      }
    }
    getRecieDetails();
  }, []);

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-12 col-lg-6 mb-4">
          <div className="position-relative overflow-hidden rounded">
            <img
              src={recipeDetailsData?.recipe?.image_url}
              className="img-fluid w-100"
              style={{ objectFit: "cover", transition: "transform 0.3s" }}
            />
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="d-flex flex-column gap-3">
            <span className="text-muted">
              {recipeDetailsData?.recipe?.publisher}
            </span>
            <h3 className="font-weight-bold text-truncate">
              {recipeDetailsData?.recipe?.title}
            </h3>
            <div>
              <button
                className="btn btn-dark text-uppercase font-weight-medium"
                onClick={() => {
                  handleAddFavorites(recipeDetailsData?.recipe);
                }}
              >
                {favorite &&
                favorite.length > 0 &&
                favorite.findIndex(
                  (item) => item.id === recipeDetailsData?.recipe?.id
                ) !== -1
                  ? "Remove fevorites"
                  : "Add to fevorites"}
              </button>
            </div>
            <div>
              <span className="h4 font-weight-semibold">Ingredients:</span>
              <ul className="list-unstyled mt-3">
                {recipeDetailsData?.recipe?.ingredients.map(
                  (ingredient, index) => (
                    <li key={index} className="mb-2">
                      <span className="font-weight-semibold">
                        {ingredient.quantity} {ingredient.unit}
                      </span>
                      <span className="ml-2">{ingredient.description}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
