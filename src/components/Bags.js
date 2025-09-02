import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getproduct } from "../JS/productSlice";
import { addcommande } from "../JS/commandeSlice";
import ProductCard from "./ProductCard";

function Bags() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.productlist);
  const status = useSelector((state) => state.product.status);
  const currentUser = useSelector((state) => state.user.user);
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

  const bags = products.filter(p => p.category === "bags");

  const addToCart = (product, color) => {
    dispatch(
      addcommande({
        nameuser: currentUser?.name || currentUser?.fullName || currentUser?.username || "Guest",
        nameproduct: product.name,
        date: new Date().toISOString(),
        price: product.price,
      })
    );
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
        <h2>Loading bags...</h2>
      </div>
    );
  }

  if (bags.length === 0) {
    return (
      <div style={{ 
        textAlign: "center", 
        padding: "120px 20px 50px 20px",
        minHeight: "100vh",
        background: "#f8f9fa"
      }}>
        <h2>No bags available</h2>
        <p>Add some bags using Postman to see them here!</p>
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
           Padel Bags Collection
        </h1>
        <div className="bags-page" style={{ 
          display: "flex", 
          flexWrap: "wrap", 
          justifyContent: "center",
          gap: "20px"
        }}>
          {bags.map((prod) => (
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

export default Bags;
