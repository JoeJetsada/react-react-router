import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import EditProductForm from "../components/EditProductForm";

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      const result = await axios(`http://localhost:4001/products/${id}`);
      setProduct(result.data.data);
    };
    getProduct();
  }, []);

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm productData={product} onSuccess={() => navigate("/")} />
    </div>
  );
}

export default EditProductPage;
