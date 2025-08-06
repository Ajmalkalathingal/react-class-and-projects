import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const GlobalContext = createContext(null);

const GlobalState = ({ children }) => {
  const navigate = useNavigate();
  const [searchData, SetSearchData] = useState("");
  const [loading, setLoading] = useState("false");
  const [error, setError] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailsData, setRecipeDetailsData] = useState([]);
  const [favorite, setFavorite] = useState([]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const respose = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchData}`
      );
      const data = await respose.json();
      console.log(data);
      if (data.status === "success" && data.data.recipes.length > 0) {
        setRecipeList(data?.data?.recipes);

        navigate("/");
      } else {
        // Handle the error accordingly
        console.error("Error fetching recipes:", data);
      }
    } catch (error) {
      setLoading(false);
      setError(true);
    }
  };

  const handleAddFavorites = (currentItem) => {
    let updatedFavorites = [...favorite];
    let itemIndex = updatedFavorites.findIndex(
      (item) => item.id === currentItem.id
    );

    if (itemIndex === -1) {
      updatedFavorites.push(currentItem);
    } else {
      updatedFavorites.splice(itemIndex);
    }

    setFavorite(updatedFavorites);
  };

  console.log(favorite);
  return (
    <GlobalContext.Provider
      value={{
        searchData,
        SetSearchData,
        handleSubmit,
        loading,
        error,
        recipeDetailsData,
        setRecipeDetailsData,
        recipeList,
        favorite,
        handleAddFavorites,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalState;
