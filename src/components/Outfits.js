import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getproduct } from "../JS/productSlice";
import ProductCard from "./ProductCard";

function Outfits() {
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

  const outfits = products.filter(p => p.category === "outfits");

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
        <h2>Loading outfits...</h2>
      </div>
    );
  }

  if (outfits.length === 0) {
    return (
      <div style={{ 
        textAlign: "center", 
        padding: "120px 20px 50px 20px",
        minHeight: "100vh",
        background: "#f8f9fa"
      }}>
        <h2>No outfits available</h2>
        <p>Add some outfits using Postman to see them here!</p>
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
           Padel Outfits Collection
        </h1>
        <div className="outfits-page" style={{ 
          display: "flex", 
          flexWrap: "wrap", 
          justifyContent: "center",
          gap: "20px"
        }}>
          {outfits.map((prod) => (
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

export default Outfits;
