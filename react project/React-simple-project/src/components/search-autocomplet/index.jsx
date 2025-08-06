import { useEffect, useState } from "react";

const SearchData = () => {
  const [users, setUSers] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const [searchParam, setSearchPeram] = useState("");
  const [dropDown, setDropDown] = useState(false);
  const [filterdUSer, setFilterdUser] = useState([]);

  const feachData = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://dummyjson.com/users");
      const data = await response.json();

      if (data && data.users && data.users.length > 1) {
        setUSers(data.users.map((item) => item.firstName));
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      setError(error);
    }
  };

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchPeram(query);

    if (query.length > 1) {
      setFilterdUser(
        users && users.length
          ? users.filter((item) => item.toLowerCase().indexOf(query) > -1)
          : []
      );
      setDropDown(true);
    } else {
      setDropDown(false);
    }
  };
 
  const handleUser = (event) => {
    console.log(event.target.innerText)
    setSearchPeram(event.target.innerText)
    setDropDown(false)
    setFilterdUser([])
  }

  useEffect(() => {
    feachData();
  }, []);

  if (loading) return <div className="">data loading</div>;

  if (error) return <div className="">something went wrong</div>;

  return (
    <div className="">
      <div className="">
        <input
          type="text"
          placeholder="search"
          onChange={handleSearch}
          value={searchParam}
        />
      </div>
      <div className="">
        {dropDown && filterdUSer && filterdUSer.length ? (
          <ul>
            {filterdUSer.map((user) => 
              <li onClick={handleUser} key={user}>{user}</li>
            )}
          </ul>
        ) : null}
      </div>
    </div>
  );
};

export default SearchData;
