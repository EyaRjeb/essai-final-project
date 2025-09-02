import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../JS/userSlice/userSlice";
import { getReservation, deleteReservation, editReservation } from "../JS/reservationSlice";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Profil() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const reservations = useSelector((state) => state.reservation.list);
  const reservationStatus = useSelector((state) => state.reservation.status);

  const [isEditing, setIsEditing] = useState(false);
  const [editingReservations, setEditingReservations] = useState({});
  const [editingData, setEditingData] = useState({});
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    birthDate: user?.birthDate || '',
    gender: user?.gender || ''
  });

  useEffect(() => {
    dispatch(getReservation());
  }, [dispatch]);
  
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        birthDate: user.birthDate || '',
        gender: user.gender || ''
      });
    }
  }, [user]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleEdit = () => setIsEditing(true);

  const handleSave = () => {
    setIsEditing(false);
    console.log('Saving user data:', formData);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      birthDate: user?.birthDate || '',
      gender: user?.gender || ''
    });
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDeleteReservation = (reservationId) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      dispatch(deleteReservation(reservationId));
    }
  };

  // Fonctions édition des réservations
  const handleEditReservation = (reservation) => {
    setEditingReservations(prev => ({
      ...prev,
      [reservation._id]: true
    }));
    setEditingData(prev => ({
      ...prev,
      [reservation._id]: { ...reservation }
    }));
  };

  const handleCancelEditReservation = (reservationId) => {
    setEditingReservations(prev => ({
      ...prev,
      [reservationId]: false
    }));
    setEditingData(prev => {
      const newData = { ...prev };
      delete newData[reservationId];
      return newData;
    });
  };

  const handleSaveReservation = (reservationId) => {
    const updatedData = editingData[reservationId];
    if (updatedData) {
      console.log(' Saving updated reservation:', updatedData);
      
      dispatch(editReservation({ 
        id: reservationId, 
        edited: updatedData 
      })).then((result) => {
        if (result.meta.requestStatus === 'fulfilled') {
          console.log('✅ Reservation updated successfully');
          
          // Fermer le mode édition
          setEditingReservations(prev => ({
            ...prev,
            [reservationId]: false
          }));
          
          setEditingData(prev => {
            const newData = { ...prev };
            delete newData[reservationId];
            return newData;
          });
        } else {
          console.error('❌ Failed to update reservation');
          //  message d'erreur
        }
      });
    }
  };

  const handleReservationInputChange = (reservationId, field, value) => {
    setEditingData(prev => ({
      ...prev,
      [reservationId]: {
        ...prev[reservationId],
        [field]: value
      }
    }));
  };

  // Vérifier si l'utilisateur est connecté
  if (!user) {
    return (
      <div style={{ paddingTop: '120px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Please log in to view your profile</h2>
          <Button variant="primary" onClick={() => navigate('/login')}>Go to Login</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh', background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
      <Container>
        <div style={{ margin: '40px 0' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ 
              background: 'white', 
              borderRadius: '20px', 
              padding: '40px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              marginBottom: '30px'
            }}>
              <div style={{ 
                width: '120px', 
                height: '120px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #a4f16c, #3b51f8)', 
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
                color: 'white',
                fontWeight: 'bold'
              }}>
                {user?.name?.charAt(0)?.toUpperCase() || '👤'}
              </div>
              <h1 style={{ color: '#333', marginBottom: '10px' }}>
                Welcome, {user?.name || 'User'}!
              </h1>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>
                Manage your account and preferences
              </p>
            </div>
          </div>

          <Row>
            {/* Profile and Reservations */}
            <Col lg={8}>
              {/* Profile Info */}
              <Card style={{ borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: 'none', marginBottom: '20px' }}>
                <Card.Header style={{ background: 'linear-gradient(135deg, #a4f16c, #3b51f8)', color: 'white', borderRadius: '20px 20px 0 0', border: 'none', padding: '20px 30px' }}>
                  <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                    Profile Information
                    {!isEditing && (
                      <Button variant="light" size="sm" onClick={handleEdit} style={{ marginLeft: 'auto', borderRadius: '20px' }}>Edit</Button>
                    )}
                  </h3>
                </Card.Header>
                <Card.Body style={{ padding: '30px' }}>
                  {isEditing ? (
                    <Form>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control type="text" name="name" value={formData.name} onChange={handleInputChange} style={{ borderRadius: '10px' }}/>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" name="email" value={formData.email} onChange={handleInputChange} style={{ borderRadius: '10px' }}/>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone</Form.Label>
                            <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleInputChange} style={{ borderRadius: '10px' }}/>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control type="text" name="address" value={formData.address} onChange={handleInputChange} style={{ borderRadius: '10px' }}/>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Birth Date</Form.Label>
                            <Form.Control type="date" name="birthDate" value={formData.birthDate} onChange={handleInputChange} style={{ borderRadius: '10px' }}/>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Gender</Form.Label>
                            <Form.Select name="gender" value={formData.gender} onChange={handleInputChange} style={{ borderRadius: '10px' }}>
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                        <Button variant="secondary" onClick={handleCancel} style={{ borderRadius: '20px', padding: '8px 20px' }}>Cancel</Button>
                        <Button variant="primary" onClick={handleSave} style={{ background: 'linear-gradient(135deg, #a4f16c, #3b51f8)', border: 'none', borderRadius: '20px', padding: '8px 20px' }}>Save Changes</Button>
                      </div>
                    </Form>
                  ) : (
                    <div>
                      <Row>
                        <Col md={6}>
                          <div style={{ marginBottom: '20px' }}>
                            <h6 style={{ color: '#666', marginBottom: '5px' }}>Full Name</h6>
                            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.name || 'Not provided'}</p>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div style={{ marginBottom: '20px' }}>
                            <h6 style={{ color: '#666', marginBottom: '5px' }}>Email</h6>
                            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.email || 'Not provided'}</p>
                          </div>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6}>
                          <div style={{ marginBottom: '20px' }}>
                            <h6 style={{ color: '#666', marginBottom: '5px' }}>Phone</h6>
                            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.phone || 'Not provided'}</p>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div style={{ marginBottom: '20px' }}>
                            <h6 style={{ color: '#666', marginBottom: '5px' }}>Address</h6>
                            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.address || 'Not provided'}</p>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  )}
                </Card.Body>
              </Card>

              {/* Reservations Section */}
              <Card style={{ borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: 'none', marginBottom: '20px' }}>
                <Card.Header style={{ background: 'linear-gradient(135deg, #a4f16c, #3b51f8)', color: 'white', borderRadius: '20px 20px 0 0', border: 'none', padding: '20px 30px' }}>
                  <h5 style={{ margin: 0 }}> My Court Reservations</h5>
                </Card.Header>
                <Card.Body>
                  {reservationStatus === "pending" && (
                    <div style={{ textAlign: 'center', padding: '20px' }}>
                      <p>Loading reservations...</p>
                    </div>
                  )}
                  
                  {reservationStatus === "success" && reservations && reservations.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '20px' }}>
                      <p>No reservations found.</p>
                      <Button variant="primary" onClick={() => navigate('/reservations')}>Book Your First Court</Button>
                    </div>
                  )}
                  
                  {reservationStatus === "success" && reservations && reservations.length > 0 && (
                    <div>
                      {reservations.map((res) => {
                        const isEditing = editingReservations[res._id];
                        const currentData = editingData[res._id] || res;
                        
                        return (
                          <div key={res._id} style={{ 
                            marginBottom: '15px', 
                            padding: '15px', 
                            border: '1px solid #e0e0e0', 
                            borderRadius: '10px', 
                            background: 'white',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                          }}>
                            {isEditing ? (
                              // Mode édition
                              <Form>
                                <Row>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Date *</Form.Label>
                                      <Form.Control
                                        type="date"
                                        name="date"
                                        value={currentData.date}
                                        onChange={(e) => handleReservationInputChange(res._id, 'date', e.target.value)}
                                        required
                                      />
                                    </Form.Group>
                                  </Col>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Time *</Form.Label>
                                      <Form.Control
                                        type="time"
                                        name="time"
                                        value={currentData.time}
                                        onChange={(e) => handleReservationInputChange(res._id, 'time', e.target.value)}
                                        required
                                      />
                                    </Form.Group>
                                  </Col>
                                </Row>
                                
                                <Row>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Court *</Form.Label>
                                      <Form.Select
                                        name="court"
                                        value={currentData.court}
                                        onChange={(e) => handleReservationInputChange(res._id, 'court', e.target.value)}
                                        required
                                      >
                                        <option value="P1">P1 - Premium Court</option>
                                        <option value="P2">P2 - Standard Court</option>
                                        <option value="P3">P3 - Private Court</option>
                                      </Form.Select>
                                    </Form.Group>
                                  </Col>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Duration *</Form.Label>
                                      <Form.Select
                                        name="duration"
                                        value={currentData.duration}
                                        onChange={(e) => handleReservationInputChange(res._id, 'duration', e.target.value)}
                                        required
                                      >
                                        <option value="1.5">1.5 hours</option>
                                        <option value="2">2 hours</option>
                                        <option value="2.5">2.5 hours</option>
                                        <option value="3">3 hours</option>
                                      </Form.Select>
                                    </Form.Group>
                                  </Col>
                                </Row>
                                
                                <Row>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Number of Players *</Form.Label>
                                      <Form.Select
                                        name="players"
                                        value={currentData.players}
                                        onChange={(e) => handleReservationInputChange(res._id, 'players', parseInt(e.target.value))}
                                        required
                                      >
                                        <option value="2">2 Players</option>
                                        <option value="4">4 Players</option>
                                      </Form.Select>
                                    </Form.Group>
                                  </Col>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Phone</Form.Label>
                                      <Form.Control
                                        type="tel"
                                        name="phone"
                                        value={currentData.phone || ''}
                                        onChange={(e) => handleReservationInputChange(res._id, 'phone', e.target.value)}
                                      />
                                    </Form.Group>
                                  </Col>
                                </Row>
                                
                                <Row>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Full Name *</Form.Label>
                                      <Form.Control
                                        type="text"
                                        name="name"
                                        value={currentData.name}
                                        onChange={(e) => handleReservationInputChange(res._id, 'name', e.target.value)}
                                        required
                                      />
                                    </Form.Group>
                                  </Col>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Email *</Form.Label>
                                      <Form.Control
                                        type="email"
                                        name="email"
                                        value={currentData.email}
                                        onChange={(e) => handleReservationInputChange(res._id, 'email', e.target.value)}
                                        required
                                      />
                                    </Form.Group>
                                  </Col>
                                </Row>
                                
                                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '15px' }}>
                                  <Button 
                                    variant="secondary" 
                                    onClick={() => handleCancelEditReservation(res._id)}
                                    style={{ borderRadius: '20px' }}
                                  >
                                    Cancel
                                  </Button>
                                  <Button 
                                    variant="primary" 
                                    onClick={() => handleSaveReservation(res._id)}
                                    style={{ background: 'linear-gradient(135deg, #a4f16c, #3b51f8)', border: 'none', borderRadius: '20px' }}
                                  >
                                    Save Changes
                                  </Button>
                                </div>
                              </Form>
                            ) : (
                              // Mode affichage
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                                <div style={{ flex: 1 }}>
                                  <h6 style={{ margin: 0, color: '#333', fontWeight: 'bold' }}>🏟️ {res.court}</h6>
                                  <p style={{ margin: '5px 0', color: '#666' }}>
                                    📅 {res.date} at 🕐 {res.time}
                                  </p>
                                  <p style={{ margin: '5px 0', color: '#666' }}>
                                    ⏱️ Duration: {res.duration} | 👥 Players: {res.players}
                                  </p>
                                  {res.name && (
                                    <p style={{ margin: '5px 0', color: '#666' }}>
                                      👤 Booked by: {res.name}
                                    </p>
                                  )}
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                  <Button 
                                    variant="outline-primary" 
                                    size="sm" 
                                    onClick={() => handleEditReservation(res)}
                                    style={{ borderRadius: '20px' }}
                                  >
                                     Edit
                                  </Button>
                                  <Button 
                                    variant="outline-danger" 
                                    size="sm" 
                                    onClick={() => handleDeleteReservation(res._id)}
                                    style={{ borderRadius: '20px' }}
                                  >
                                     Delete
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  {reservationStatus === "fail" && (
                    <div style={{ textAlign: 'center', padding: '20px', color: '#dc3545' }}>
                      <p>Error loading reservations. Please try again.</p>
                      <Button variant="outline-primary" onClick={() => dispatch(getReservation())}>Retry</Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>

            {/* Sidebar */}
            <Col lg={4}>
              <Card style={{ borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: 'none', marginBottom: '20px' }}>
                <Card.Header style={{ background: 'linear-gradient(135deg, #a4f16c, #3b51f8)', color: 'white', borderRadius: '20px 20px 0 0', border: 'none', padding: '20px' }}>
                  <h5 style={{ margin: 0 }}> Quick Actions</h5>
                </Card.Header>
                <Card.Body style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <Button variant="outline-primary" onClick={() => navigate('/panier')} style={{ borderRadius: '20px', textAlign: 'left' }}>🛒 View Cart</Button>
                  <Button variant="outline-primary" onClick={() => navigate('/reservations')} style={{ borderRadius: '20px', textAlign: 'left' }}>🏟️ Book Court</Button>
                  <Button variant="outline-primary" onClick={() => navigate('/')} style={{ borderRadius: '20px', textAlign: 'left' }}>🛍️ Browse Products</Button>
                </Card.Body>
              </Card>
              <Button variant="danger" onClick={handleLogout} style={{ width: '100%', borderRadius: '20px', padding: '12px', fontSize: '1.1rem', fontWeight: 'bold' }}>Logout</Button>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
}

export default Profil;
