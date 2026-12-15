import { useState, useEffect } from "react"
import axios from "axios"

function EditProductForm({ productData, onSuccess }){
  const [product, setProduct] = useState(productData)

  useEffect(() => {
    setProduct(productData)
  }, [productData])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.put(`http://localhost:4001/products/${productData.id}`, product)
    onSuccess()
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={product?.name}
onChange={(e) => setProduct({ ...product, name: e.target.value })}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={product?.image}
            onChange={(e) => setProduct({ ...product, image: e.target.value })}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={product?.price}
            onChange={(e) => setProduct({ ...product, price: e.target.value })}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={product?.description}
            onChange={(e) => setProduct({ ...product, description: e.target.value })}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
