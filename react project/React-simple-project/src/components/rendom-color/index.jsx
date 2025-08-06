import { useEffect, useState } from "react";

export default function RendomColorGenerator() {
  const [tyoeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#000000");

  const generateRendomColor = (lenght) => {
    return Math.floor(Math.random() * lenght);
  };

  const handleGenerateHexColor = () => {
    const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e"];
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      hexColor += hex[generateRendomColor(hex.length)];
    }
    console.log(hexColor);

    setColor(hexColor);
  };

  const handleGenerateRgbColor = () => {
    const r = generateRendomColor(256);
    const g = generateRendomColor(256);
    const b = generateRendomColor(256);

    setColor(`rgb(${r}, ${g}, ${b})`);
  };

  useEffect(()=>{
    if(tyoeOfColor === 'rgb'){
        handleGenerateRgbColor()
    }else{
        handleGenerateHexColor()
    }
  },[tyoeOfColor])
  
  return (
    <div
      className=""
      style={{ width: "100vw", height: "100vh", backgroundColor: color }}
    >
      <button onClick={() => setTypeOfColor("hex")}>Genarate HEXA color</button>
      <button onClick={() => setTypeOfColor("rgb")}>Genarate RGB color</button>
      <button
        onClick={
          tyoeOfColor === "hex"
            ? handleGenerateHexColor
            : handleGenerateRgbColor
        }
      >
        Genarate Rendom color
      </button>
      <div
        className=""
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "60px",
          marginTop: "40px",
        }}
      >
        <h3>{tyoeOfColor ==='rgb' ? 'RGB color' : 'HEX color'}</h3>
        <h4>{color}</h4>
      </div>
    </div>
  );
}
