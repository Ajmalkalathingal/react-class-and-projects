import useFeth from ".";

const UseFetchHookTest = () => {
  const { data, loading, error } = useFeth(
    "https://dummyjson.com/products",
    {}
  );

  // console.log(data, error, loading);
  return (
    <div className="">
        <h1>Featch data</h1>
      {loading ? <p>plaese wait data is loading</p> : null}
      {error ? <p> something went wrong</p> : null}

      {
        data && data.products && data.products.length ? data.products.map((productItem)=>(
            <div key={productItem.id} className="">
                <p>{productItem.title}</p>
            </div>
        )) : null
      }
    </div>
  );
};
export default UseFetchHookTest;
