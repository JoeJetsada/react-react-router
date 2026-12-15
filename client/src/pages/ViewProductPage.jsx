import { useParams,Link } from "react-router-dom";
import { useState, useEffect } from "react"
import axios from "axios"


function ViewProductPage() {
  const {id} = useParams()

  const [product,setProduct] = useState(null)
  const getProduct = async ()=>{
    const result = await axios(`http://localhost:4001/products/${id}`)
    setProduct(result.data.data)
  }   

  useEffect(() => { getProduct() }, [])

  return (
    <div>
      <h2>{product?.name} </h2>
      <div className="view-product-container">
        <img
          src={product?.image}
          alt="some product"
          width="250"
          height="250"
        />
        <p>{product?.price}</p>
        <p>{product?.description}</p>
      </div>
      <Link to="/"> Back to Home</Link>
    </div>
  );
}

export default ViewProductPage;
