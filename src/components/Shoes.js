import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getproduct } from "../JS/productSlice";
import ProductCard from "./ProductCard";

function Shoes() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.productlist);
  const status = useSelector((state) => state.product.status);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    dispatch(getproduct());
  }, [dispatch]);

  useEffect(() => {
    if (status === "success" || status === "fail") {
      setLoading(false);
    }
  }, [status]);

  const shoes = products.filter(p => p.category === "shoes");

  const addToCart = (product, color) => {
    console.log("Add to cart:", product.name, "Color:", color);
    
  };

  const addToFavorites = (product) => {
    console.log("Add to favorites:", product.name);
    
  };

  if (loading) {
    return (
      <div style={{ 
        textAlign: "center", 
        padding: "120px 20px 50px 20px",
        minHeight: "100vh",
        background: "#f8f9fa"
      }}>
        <h2>Loading shoes...</h2>
      </div>
    );
  }

  if (shoes.length === 0) {
    return (
      <div style={{ 
        textAlign: "center", 
        padding: "120px 20px 50px 20px",
        minHeight: "100vh",
        background: "#f8f9fa"
      }}>
        <h2>No shoes available</h2>
        <p>Add some shoes using Postman to see them here!</p>
      </div>
    );
  }

  return (
    <div style={{ 
      paddingTop: "120px", 
      paddingBottom: "40px",
      minHeight: "100vh", 
      background: "#f8f9fa"
    }}>
      <div style={{ padding: "20px" }}>
        <h1 style={{ 
          textAlign: "center", 
          marginBottom: "40px", 
          color: "#333",
          fontSize: "2.5rem",
          fontWeight: "700"
        }}>
           Padel Shoes Collection
        </h1>
        <div className="shoes-page" style={{ 
          display: "flex", 
          flexWrap: "wrap", 
          justifyContent: "center",
          gap: "20px"
        }}>
          {shoes.map((prod) => (
            <ProductCard
              key={prod._id}
              product={prod}
              addToCart={addToCart}
              addToFavorites={addToFavorites}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shoes;
