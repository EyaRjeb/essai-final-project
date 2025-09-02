import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'
import { addcommande } from '../JS/commandeSlice'; 

function Details() {
    const params = useParams();
    const products = useSelector((state) => state.product.productlist);
    const status = useSelector((state) => state.product.status);
    const user = useSelector((state) => state.user.user); 
    const oneproduct = products?.find((el) => el._id === params.id);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const dispatch = useDispatch();

    // Fonction ajouter au panier
    const handleAddToCart = () => {
        if (!oneproduct) return;

        const newCommande = {
            nameuser: user?.name || 'Guest',
            nameproduct: oneproduct.name,
            price: oneproduct.price,
            quantity: 1,
            date: new Date().toISOString(),
            productId: oneproduct._id,
        };

        dispatch(addcommande(newCommande));
        alert(`${oneproduct.name} added to cart!`);
    };

    // Affichage chargement
    if (status === 'pending') {
        return (
            <div className="details-page">
                <div className="container">
                    <div className="details-loading">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p>Loading product...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Affichage erreur
    if (status === 'fail') {
        return (
            <div className="details-page">
                <div className="container">
                    <div className="alert alert-danger" role="alert">
                        <h4>Loading Error</h4>
                        <p>Unable to load products. Please try again later.</p>
                    </div>
                </div>
            </div>
        );
    }

    // Produit non trouvé
    if (!oneproduct) {
        return (
            <div className="details-page">
                <div className="container">
                    <div className="alert alert-warning" role="alert">
                        <h4>Product Not Found</h4>
                        <p>The product with ID "{params.id}" does not exist or has not been loaded yet.</p>
                    </div>
                </div>
            </div>
        );
    }

    // Page produit
    return (
        <div className="details-page">
            <div className="container">
                <div className="details-container">
                    <div className="row g-0">
                        {/* Section images */}
                        <div className="col-lg-6">
                            <div className="details-image-section">
                                {oneproduct.images && oneproduct.images.length > 0 ? (
                                    <div className="image-gallery">
                                        <div className="main-image">
                                            {oneproduct.images.length > 1 && (
                                                <button 
                                                    className="nav-btn-overlay prev-btn-overlay"
                                                    onClick={() => setSelectedImageIndex(prev => 
                                                        prev === 0 ? oneproduct.images.length - 1 : prev - 1
                                                    )}
                                                >
                                                    ←
                                                </button>
                                            )}
                                            <img 
                                                src={oneproduct.images[selectedImageIndex]} 
                                                alt={oneproduct.name}
                                                className="img-fluid"
                                            />
                                            {oneproduct.images.length > 1 && (
                                                <button 
                                                    className="nav-btn-overlay next-btn-overlay"
                                                    onClick={() => setSelectedImageIndex(prev => 
                                                        prev === oneproduct.images.length - 1 ? 0 : prev + 1
                                                    )}
                                                >
                                                    →
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="d-flex align-items-center justify-content-center h-100">
                                        <div className="text-center" style={{ color: '#666' }}>
                                            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📦</div>
                                            <h3>No Image Available</h3>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Section contenu */}
                        <div className="col-lg-6">
                            <div className="details-content-section">
                                <h1 className="details-title">{oneproduct.name}</h1>
                                {oneproduct.brand && <p className="details-brand">{oneproduct.brand}</p>}
                                <div className="details-price">{oneproduct.price} TND</div>
                                {oneproduct.description && <p className="details-description">{oneproduct.description}</p>}

                                <div className="details-info">
                                    <div className="details-info-item">
                                        <span className="details-info-label">Category</span>
                                        <span className="details-info-value">{oneproduct.category}</span>
                                    </div>
                                    <div className="details-info-item">
                                        <span className="details-info-label">Available Stock</span>
                                        <span className="details-info-value">{oneproduct.stock} units</span>
                                    </div>
                                </div>

                                {oneproduct.colors && oneproduct.colors.length > 0 && (
                                    <div className="details-colors">
                                        <h4>Available Colors</h4>
                                        <div className="color-list">
                                            {oneproduct.colors.map((color, index) => (
                                                <span key={index} className="color-item">{color}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {oneproduct.rating > 0 && (
                                    <div className="details-rating">
                                        <span className="rating-text">Rating: {oneproduct.rating}/5</span>
                                        <div className="stars">
                                            {'★'.repeat(Math.floor(oneproduct.rating))}
                                            {'☆'.repeat(5 - Math.floor(oneproduct.rating))}
                                        </div>
                                    </div>
                                )}

                                <div className="details-actions">
                                    <button className="btn btn-add-cart" onClick={handleAddToCart}>
                                         Add to Cart
                                    </button>
                                   
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Details;
