const User = ({ user }) => {
  const { avatar_url, created_at, login, url, followers, following,name } = user;
  return <div className="">
    <img src={avatar_url} alt="user" />
    <div className="">
    <a href={`https://github.com/${login}`}>{login || name}</a>
    </div>
  </div>;
};

export default User