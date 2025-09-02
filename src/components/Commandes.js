import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Table from 'react-bootstrap/Table';
import Container from 'react-bootstrap/Container';
import { getcommande, deletecommande, editcommande } from '../JS/commandeSlice'
import ProtectedRoute from './ProtectedRoute'

function Commandes() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const commandes = useSelector((state) => state.commande.commandelist);
  const status = useSelector((state) => state.commande.status);

  useEffect(() => {
    // Charger les commandes
    dispatch(getcommande());
  }, [dispatch]);

  // Calculer le total des achats
  const calculateTotal = () => {
    if (!commandes || commandes.length === 0) return { subtotal: 0, tva: 0, total: 0 };
    
    const subtotal = commandes.reduce((sum, item) => {
      const unitPrice = parseFloat(item.price) || 0;
      const quantity = parseInt(item.quantity) || 1;
      const itemTotal = unitPrice * quantity;
      return sum + itemTotal;
    }, 0);
    
    const tva = subtotal * 0.5; 
    const total = subtotal + tva;
    
    return { subtotal, tva, total };
  };

  // Fonction pour augmenter la quantité
  const increaseQuantity = (item) => {
    const currentQuantity = parseInt(item.quantity) || 1;
    if (currentQuantity < 999) {
      const updatedItem = { ...item, quantity: currentQuantity + 1 };
      dispatch(editcommande({ id: item._id, edited: updatedItem }));
    }
  };

  // Fonction pour diminuer la quantité
  const decreaseQuantity = (item) => {
    const currentQuantity = parseInt(item.quantity) || 1;
    if (currentQuantity > 1) {
      const updatedItem = { ...item, quantity: currentQuantity - 1 };
      dispatch(editcommande({ id: item._id, edited: updatedItem }));
    }
  };

  // Fonction pour saisir directement la quantité
  const handleQuantityChange = (item, newQuantity) => {
    const quantity = parseInt(newQuantity);
    if (quantity >= 1 && quantity <= 999) {
      const updatedItem = { ...item, quantity: quantity };
      dispatch(editcommande({ id: item._id, edited: updatedItem }));
    }
  };

  // Fonction pour calculer le prix total d'un article
  const calculateItemTotal = (item) => {
    const unitPrice = parseFloat(item.price) || 0;
    const quantity = parseInt(item.quantity) || 1;
    return unitPrice * quantity;
  };

  const { subtotal, tva, total } = calculateTotal();

  console.log('Commandes:', commandes);
  console.log('Status:', status);

  return (
    <ProtectedRoute>
      <div style={{ paddingTop: '120px', minHeight: '100vh', background: '#f8f9fa' }}>
        <Container>
          <div style={{ 
            background: 'white', 
            borderRadius: '20px', 
            padding: '40px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            margin: '40px 0'
          }}>
            <h1 style={{ 
              textAlign: 'center', 
              marginBottom: '40px', 
              color: '#333',
              fontSize: '2.5rem',
              fontWeight: '700'
            }}>
                Shopping Cart
            </h1>

            {status === 'pending' && (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p style={{ marginTop: '20px', color: '#666' }}>Loading your cart...</p>
              </div>
            )}

            {status === 'fail' && (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ fontSize: '4rem', marginBottom: '20px' }}>❌</div>
                <h3 style={{ color: '#dc3545' }}>Error Loading Cart</h3>
                <p style={{ color: '#666' }}>Unable to load your cart. Please try again later.</p>
              </div>
            )}

            {status === 'success' && commandes && commandes.length > 0 && (
              <>
                <Table striped bordered hover responsive>
                  <thead style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white' }}>
                    <tr>
                      <th>#</th>
                      <th>Product ID</th>
                      <th>Product Name</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Total Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {commandes.map((el, idx) => (
                      <tr key={el._id || idx}>
                        <td>{idx + 1}</td>
                        <td style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#666' }}>
                          {el?._id ? el._id.substring(0, 8) + '...' : 'N/A'}
                        </td>
                        <td>{el?.nameproduct || 'N/A'}</td>
                        <td style={{ textAlign: 'center', minWidth: '150px' }}>
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            gap: '8px'
                          }}>
                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={() => decreaseQuantity(el)}
                              disabled={parseInt(el?.quantity || 1) <= 1}
                              style={{
                                borderRadius: '50%',
                                width: '32px',
                                height: '32px',
                                padding: '0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                fontWeight: 'bold'
                              }}
                            >
                              -
                            </button>
                            
                            <input
                              type="number"
                              value={el?.quantity || 1}
                              onChange={(e) => handleQuantityChange(el, e.target.value)}
                              min="1"
                              max="999"
                              style={{
                                width: '60px',
                                textAlign: 'center',
                                border: '1px solid #dee2e6',
                                borderRadius: '8px',
                                padding: '4px 8px',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}
                            />
                            
                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={() => increaseQuantity(el)}
                              disabled={parseInt(el?.quantity || 1) >= 999}
                              style={{
                                borderRadius: '50%',
                                width: '32px',
                                height: '32px',
                                padding: '0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                fontWeight: 'bold'
                              }}
                            >
                              +
                            </button>
                          </div>
                
                        </td>
                        <td style={{ textAlign: 'center', color: '#666' }}>
                          {el?.price ? `${el.price} TND` : 'N/A'}
                        </td>
                        <td style={{ textAlign: 'center', fontWeight: 'bold', color: '#28a745' }}>
                          {el?.price ? `${calculateItemTotal(el).toFixed(2)} TND` : 'N/A'}
                        </td>
                        <td>
                          <button 
                            className="btn btn-danger btn-sm"
                            onClick={() => dispatch(deletecommande(el._id))}
                            style={{ 
                              borderRadius: '20px',
                              padding: '5px 15px',
                              fontSize: '0.8rem'
                            }}
                          >
                             Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                {/* Résumé du total */}
                <div style={{ 
                  marginTop: '30px',
                  padding: '25px',
                  background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
                  borderRadius: '15px',
                  border: '2px solid #dee2e6'
                }}>
                  <h3 style={{ 
                    textAlign: 'center', 
                    marginBottom: '25px', 
                    color: '#333',
                    fontSize: '1.8rem',
                    fontWeight: '600'
                  }}>
                     Order Summary
                  </h3>
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '15px',
                    padding: '10px 0',
                    borderBottom: '1px solid #dee2e6'
                  }}>
                    <span style={{ fontSize: '1.1rem', color: '#666' }}>Subtotal ({commandes.length} items):</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#333' }}>
                      {subtotal.toFixed(2)} TND
                    </span>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '15px',
                    padding: '10px 0',
                    borderBottom: '1px solid #dee2e6'
                  }}>
                    <span style={{ fontSize: '1.1rem', color: '#666' }}>TVA (5%):</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#dc3545' }}>
                      {tva.toFixed(2)} TND
                    </span>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '25px',
                    padding: '15px 0',
                    borderTop: '2px solid #28a745',
                    borderBottom: '2px solid #28a745'
                  }}>
                    <span style={{ fontSize: '1.3rem', fontWeight: '700', color: '#333' }}>Total:</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', color: '#28a745' }}>
                      {total.toFixed(2)} TND
                    </span>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    gap: '20px'
                  }}>
                    <button 
                      className="btn btn-success"
                      style={{
                        borderRadius: '25px',
                        padding: '12px 30px',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        minWidth: '150px'
                      }}
                    >
                       Confirm Order
                    </button>
                    
                    <button 
                      className="btn btn-outline-primary"
                      onClick={() => navigate('/')}
                      style={{
                        borderRadius: '25px',
                        padding: '12px 30px',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        minWidth: '150px'
                      }}
                    >
                       Continue Shopping
                    </button>
                  </div>
                </div>
              </>
            )}

            {status === 'success' && (!commandes || commandes.length === 0) && (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <div style={{ fontSize: '5rem', marginBottom: '30px' }}>🛒</div>
                <h2 style={{ color: '#333', marginBottom: '20px' }}>Your Cart is Empty</h2>
                <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '30px' }}>
                  Looks like you haven't added any items to your cart yet.
                </p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/')}
                  style={{
                    background: 'linear-gradient(135deg, #1521ab, #9af54a)',
                    border: 'none',
                    borderRadius: '30px',
                    padding: '12px 30px',
                    fontSize: '1.1rem',
                    fontWeight: '600'
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </Container>
      </div>
    </ProtectedRoute>
  )
}

export default Commandes