import { useEffect, useState } from "react"
import { Circles } from 'react-loader-spinner';
import ProductItems from "../components/product-list"

const Home = () => {
    const [products,setProducts] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,seterror] = useState(false)

    const feachProducts = async () => {
        try {
            setLoading(true)
            const response = await fetch('https://fakestoreapi.com/products')
            const data = await response.json()

            if(data && data.length > 0){
                setLoading(false)
                setProducts(data)
            }
        } catch (error) {
            setLoading(false)
            seterror(false)

            
        }
    }
console.log(products)

    useEffect(() => {
        feachProducts()
    },[])
    return (
        <div className="container">
        {loading ? (
          <div className="d-flex justify-content-center">
            <Circles
              height="80"
              width="80"
              color="#4fa94d"
              ariaLabel="circles-loading"
              visible={true}
            />
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            {products && products.length > 0 ? (
              products.map((item) => <ProductItems key={item.id} item={item} />)
            ) : (
              'No product available'
            )}
          </div>
        )}
      </div>
    )
}
export default Home