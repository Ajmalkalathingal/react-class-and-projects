import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart} from "../store/slice/cart";


const ProductItems = ({item}) => {
    const dispatch = useDispatch()
    const cart = useSelector((store) => store.cart )

    
    const handleAddToCart = () =>{
        dispatch(addToCart(item))
    }
    const handleRemoveFromCart = (id) =>{
        dispatch(removeFromCart(id))
    }
  
    return <div className="col">
    <div className="card shadow-sm">
      <img
        src={item.image}
        className="bd-placeholder-img card-img-top"
        width="100%"
        height="225"
        alt={item.title}
        role="img"
        aria-label={item.title}
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      />
      <div className="card-body">
        <h5 className="card-title">{item.title}</h5>
        <p className="card-text"><strong>Price:</strong> ${item.price}</p>
        <p className="card-text"><strong>Category:</strong> {item.category}</p>
        <p className="card-text"><strong>Rating:</strong> {item.rating.rate} ({item.rating.count} reviews)</p>
        <div className="d-flex justify-content-between align-items-center">
          <div className="btn-group">
            <button type="button" onClick={cart.some((cartData) => cartData.id === item.id)? () => handleRemoveFromCart(item.id):handleAddToCart} className="btn btn-sm btn-outline-secondary">{cart.some((cartData) => cartData.id == item.id) ? "Remove from cart" : " Add to cart"}</button>
            {/* <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button> */}
          </div>
          {/* <small className="text-body-secondary">9 mins</small> */}
        </div>
      </div>
    </div>
  </div>
}
export default ProductItems