import { useEffect, useState } from "react";
import User from "./User";

export default function GithubProfileFinder() {
  const [username, setUsername] = useState("Ajmalkalathingal");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSearchUser() {
    setLoading(true);
    const response = await fetch(`https://api.github.com/users/${username}`);
    const data = await response.json();
    console.log(data);

    if (data) {
      setData(data);
      setUsername("");
    }
    setLoading(false);
  }

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSearchUser();
    }
  };

  useEffect(() => {
    handleSearchUser();
  }, []);

  if (loading) return <div className="">data loading</div>;

  return (
    <div className="container">
      <div className="search-wrapper">
        <input
          onKeyPress={handleKeyPress}
          type="text"
          name="user-profile"
          placeholder="search"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <button onClick={handleSearchUser}>Search</button>
        {data && <User user={data} />}
      </div>
    </div>
  );
}
