import { Link } from "react-router-dom";

export default function RecipeItem({ item }) {
  return (
    <div className="card shadow-sm border-0 rounded-3">
      <div className="card-img-top overflow-hidden rounded-top-3" style={{ height: "160px" }}>
        <img src={item?.image_url} alt="recipe item" className="img-fluid w-100 h-100 object-fit-cover" />
      </div>
      <div className="card-body">
        <span className="text-muted small">
          {item?.publisher}
        </span>
        <h5 className="card-title text-truncate">
          {item?.title}
        </h5>
        <Link
          to={`/recipe-item/${item?.id}`}
          className="btn btn-dark btn-sm mt-3 text-uppercase"
        >
          Recipe Details
        </Link>
      </div>
    </div>
  );
}
