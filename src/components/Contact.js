import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>Get in touch with our team for any questions or support</p>
        </div>
      </div>

      <Container className="contact-container">
        <Row className="contact-main">
          {/* Contact Information */}
          <Col lg={4} md={6} className="contact-info-section">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p className="contact-description">
                Have questions about our products, services, or court reservations? 
                We're here to help! Reach out to us through any of the channels below.
              </p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    📍
                  </div>
                  <div className="contact-text">
                    <h4>Address</h4>
                    <p>123 Padel Street<br />Sports District<br />City, Country 12345</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    📞
                  </div>
                  <div className="contact-text">
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    ✉️
                  </div>
                  <div className="contact-text">
                    <h4>Email</h4>
                    <p>info@padelstore.com<br />support@padelstore.com</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    🕒
                  </div>
                  <div className="contact-text">
                    <h4>Opening Hours</h4>
                    <p>Monday - Friday: 9:00 AM - 8:00 PM<br />
                       Saturday: 10:00 AM - 6:00 PM<br />
                       Sunday: 11:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="#" className="social-icon">
                    📘
                  </a>
                  <a href="#" className="social-icon">
                    📷
                  </a>
                  <a href="#" className="social-icon">
                    
                  </a>
                </div>
              </div>
            </div>
          </Col>

          {/* Contact Form */}
          <Col lg={8} md={6} className="contact-form-section">
            <Card className="contact-form-card">
              <Card.Body>
                <h2>Send Us a Message</h2>
                <p className="form-description">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
                
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Enter your full name"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email Address *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="Enter your email address"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject *</Form.Label>
                    <Form.Select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="products">Product Information</option>
                      <option value="reservations">Court Reservations</option>
                      <option value="support">Technical Support</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us how we can help you..."
                    />
                  </Form.Group>

                  <Button 
                    type="submit" 
                    className="submit-btn"
                    size="lg"
                  >
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Map Section */}
        <Row className="map-section">
          <Col>
            <div className="map-container">
              <h2>Find Us</h2>
              <div className="map-placeholder">
                <div className="map-content">
                  <div className="map-icon">📍</div>
                  <p>Interactive Map Coming Soon</p>
                  <p>We're working on integrating a map to show our exact location</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;
