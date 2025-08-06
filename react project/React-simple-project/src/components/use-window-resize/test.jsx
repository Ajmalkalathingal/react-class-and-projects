import useWindowResize from ".";

const UseWindowResizeTest = () => {
  const  {windowSize,dict}  = useWindowResize();
  console.log(window,dict)
  return (
    <div className="">
      <p>width {windowSize.width}</p>
      <p>height {windowSize.height}</p>
    </div>
  );
};

export default UseWindowResizeTest;
