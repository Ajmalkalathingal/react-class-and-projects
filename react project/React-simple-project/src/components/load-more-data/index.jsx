import { useEffect, useState } from "react";
import './styles.css'

export default function MakeMoreData() {
  const [load, setLoading] = useState(false);
  const [product, setProduct] = useState([]);
  const [count, setCount] = useState(0);
  const [disableButton, setDisableButton] = useState(false)

  const feachData = async () => {
    try {
        setLoading(true)
      const respose = await fetch(
        `https://dummyjson.com/products?limit=20&skip=${
          count === 0 ? 0 : count * 20
        }`
      );
      const data = await respose.json();
      console.log(data);

      if (data && data.products && data.products.length) {
        setProduct((previous)=> [...previous, ...data.products]);
        console.log(product);
        setLoading(false)
      }
    } catch (error) {
        console.log(error)
        setLoading(false)
    }
  };


  useEffect(() => {
    feachData();

    if(product.length === 100) setDisableButton(true)

  }, [count]);

  if (load){
    return <div className="">Loding data ! please wait</div>
  }

  return <div className="load-container">
    <div className="product-container">
        {product && product.length ? product.map((iteam,index)=>(
            <div className="product" key={index}>
                <img src={iteam.thumbnail} alt={iteam.title} />
                <p>{iteam.title}</p>
            </div>
        )) : null}
    </div>
        <div className="button-container">
        <button disabled={disableButton} onClick={() => setCount(count+1)}>Load More data</button>
        </div>
        <div className="">{disableButton ? <p>Your are out of limit</p> : null}</div>
  </div>;
}
