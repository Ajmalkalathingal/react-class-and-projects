import UseLocalStorage from "./useloCalSorage";
import "./styles.css"

const LightDarkMode = () => {
  const [theme, setTheme] = UseLocalStorage("theme", "dark");

  const handleChangeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  console.log(theme);

  return (
    <>
      <div className={theme}>
        <div className="container">
          <p>Hello World</p>
          <button onClick={() => handleChangeTheme()}>Change Theme</button>
        </div>
      </div>
    </>
  );
};

export default LightDarkMode;
