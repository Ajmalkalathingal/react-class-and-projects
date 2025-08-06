import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../store/slice/cart";
import { useEffect, useState } from "react";

const Cart = () => {
  const dispatch = useDispatch();

  const cart = useSelector((store) => store.cart);
  const [total,setTotal] = useState(0)

  const backgroundImageStyle = {
    // backgroundImage: "url('https://source.unsplash.com/random')", // Replace with your image URL
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh", // Set the height as needed
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const totalItems = cart.length;
//   const totalPrice = cart
//     .reduce((total, item) => total + item.price, 0)
//     .toFixed(2);

  useEffect(() => {
    setTotal(cart.reduce((total,item)=> total + item.price,0).toFixed(2))
  },[])
  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-9">
          <div className="row row-cols-1 row-cols-lg-3 g-4">
            {cart && cart.length > 0 ? (
              cart.map((item, index) => (
                <div className="col" key={index}>
                  <div className="card" style={{ width: "18rem" }}>
                    <button
                      type="button"
                      className="btn-close"
                      aria-label="Close"
                      onClick={() => handleRemove(item.id)}
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                      }}
                    ></button>
                    <img
                      src={item.image}
                      className="card-img-top"
                      alt={item.title}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{item.title}</h5>
                      <p className="card-text">
                        <strong>Price:</strong> ${item.price}
                      </p>
                      <p className="card-text">
                        <strong>Category:</strong> {item.category}
                      </p>
                      <p className="card-text">
                        <strong>Rating:</strong> {item.rating.rate} (
                        {item.rating.count} reviews)
                      </p>
                      <a href="#" className="btn btn-primary">
                        Go somewhere
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No items in cart.</p>
            )}
          </div>
        </div>
        <div className="col-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Cart Summary</h5>
              <p className="card-text">
                <strong>Total Items:</strong> {totalItems}
              </p>
              <p className="card-text">
                <strong>Total Price:</strong> ${total}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cart;
