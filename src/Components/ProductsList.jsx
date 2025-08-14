import React, { useState, useEffect } from "react";
import ProductSearch from "./ProductSearch";
import ClipLoader from "react-spinners/ClipLoader";
import "./ProductsList.css";

const ProductsList = () => {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        setProductsList(data.products);
      } catch (error) {
        console.error("Something went wrong!", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading)
    return (
      <div className="spinner-container">
        <ClipLoader color="#36d7d7" size={50} />
      </div>
    );
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return <ProductSearch productsList={productsList} />;
};

export default ProductsList;
