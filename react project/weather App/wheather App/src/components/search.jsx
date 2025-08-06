import React from "react";

const Search = ({ search, setsearch, handleSearch }) => {
  const onFormSubmit = (event) => {
    event.preventDefault();
    handleSearch(search);
  };
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          <form className="d-flex w-100" role="search" onSubmit={onFormSubmit}>
            <input
              className="form-control me-2 flex-grow-1"
              type="search"
              placeholder="Search"
              value={search}
              onChange={(event) => setsearch(event.target.value)}
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </nav>
    </>
  );
};

export default Search;
