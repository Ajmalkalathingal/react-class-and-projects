import { useContext } from "react";
import { Link } from "react-router-dom";
import { GlobalContext } from "../context";

const Nav = ({ selectedTab, setSelelctedTab }) => {
  const { searchData, SetSearchData, handleSubmit } = useContext(GlobalContext);
  return (
    <>
      <header className="p-3 text-bg-dark">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
            <div className="me-auto p-2">
              <Link to="/" className="nav-link px-2 text-white">
                Food Recipe
              </Link>
            </div>

            <a
              href="/"
              className="d-flex align-items-center mb-2 mb-lg-0 text-white text-decoration-none"
            >
              <svg
                className="bi me-2"
                width="40"
                height="32"
                role="img"
                aria-label="Bootstrap"
              ></svg>
            </a>

            <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
              <li>
                <Link
                  to="/"
                  className={`nav-link px-2 text-white ${
                    selectedTab === "Home" && "active"
                  }`}
                  onClick={() => {
                    setSelelctedTab("Home");
                  }}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className={`nav-link px-2 text-white ${
                    selectedTab === "Favorites" && "active"
                  }`}
                  onClick={() => {
                    setSelelctedTab("Favorites");
                  }}
                >
                  Favorites
                </Link>
              </li>
              <li>
                <Link to="#" className="nav-link px-2 text-white">
                  About
                </Link>
              </li>
            </ul>

            <form
              className="col-12 col-lg-auto mb-3 mb-lg-0 me-lg-3 d-flex"
              role="search"
              onSubmit={handleSubmit}
            >
              <input
                type="search"
                className="form-control form-control-dark text-bg-dark"
                placeholder="Search..."
                aria-label="Search"
                value={searchData}
                onChange={(event) => SetSearchData(event.target.value)}
              />
              <button type="submit" className="btn btn-outline-light ms-2">
                Search
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
};

export default Nav;
