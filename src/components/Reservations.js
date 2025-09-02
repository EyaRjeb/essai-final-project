import React, { useState } from 'react';
import { Carousel, Form, Button, Card, Row, Col, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function Reservations() {
  const [reservation, setReservation] = useState({
    date: '',
    time: '',
    court: '',
    duration: '1.5',
    players: '',
    name: '',
    email: '',
    phone: ''
  });

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 10; hour <= 23; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    slots.push('00:00', '00:30');
    return slots;
  };
  const timeSlots = generateTimeSlots();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReservation(prev => ({ ...prev, [name]: value }));
  };

  // Alert
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reservation submitted:', reservation);
    alert('Reservation sent successfully!');
  };

  return (
    <Container fluid className="p-4 reservations-page">

      {/* Carousel */}
      <Row className="mb-5">
        <Col>
          <Carousel className="shadow-lg">
            <Carousel.Item>
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/bHheO6Ha3bc?si=Xk2BGddkS8LLkuWj&controls=0&autoplay=1&mute=1&loop=1&playlist=bHheO6Ha3bc"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{ objectFit: "cover" }}
              ></iframe>
              <Carousel.Caption>
                <h3>Premium Court</h3>
                <p>Our high-quality padel courts</p>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/padelcove.png"
                alt="Padel court 2"
                style={{ height: '500px', objectFit: 'cover' }} 
              />
              <Carousel.Caption>
                <h3>Professional Equipment</h3>
                <p>Quality rackets and balls</p>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/padel-sport.jpg"
                alt="Padel court 3"
                style={{ height: '500px', objectFit: 'cover' }} 
              />
              <Carousel.Caption>
                <h3>Sporty Atmosphere</h3>
                <p>Come enjoy our facilities</p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Col>
      </Row>

      {/*  Mission Section  */}
      <section className="about-section reverse mb-5">
        <div className="section-image">
          <img src="/pack.png" alt="PACK" />
        </div>
        <div className="section-content">
          <h2>Schedules & Prices</h2>
        </div>
      </section>

      <div className="titleh mb-4">
        <h2>Book a Court</h2>
      </div>

      <Row>
        {/*  Reservation Form  */}
        <Col lg={8} className="mb-4">
          <Card className="shadow">
            <Card.Header className="bg-primary text-white">
              <h3 className="mb-0">Book a Court</h3>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                
                {/* Date & Time */}
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date *</Form.Label>
                      <Form.Control
                        type="date"
                        name="date"
                        value={reservation.date}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Time *</Form.Label>
                      <Form.Select
                        name="time"
                        value={reservation.time}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((time, idx) => (
                          <option key={idx} value={time}>{time}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                {/* Players & Court */}
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Number of Players *</Form.Label>
                      <Form.Select
                        name="players"
                        value={reservation.players}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="4">4 Players</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Court *</Form.Label>
                      <Form.Select
                        name="court"
                        value={reservation.court}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select a court</option>
                        <option value="P1">P1 - Premium Court</option>
                        <option value="P2">P2 - Standard Court</option>
                        <option value="P3">P3 - Private Court</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                {/* Duration & Phone */}
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Duration (hours) *</Form.Label>
                      <Form.Select
                        name="duration"
                        value={reservation.duration}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="1.5">1.5 hours</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={reservation.phone}
                        onChange={handleInputChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Name & Email */}
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={reservation.name}
                        onChange={handleInputChange}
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
                        value={reservation.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Button variant="primary" type="submit" size="lg" className="w-100">
                  Confirm Reservation
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* ---------------- Weather & Map Section ---------------- */}
        <Col lg={4}>
          {/* Weather Card */}
          <Card className="shadow mb-4">
            <Card.Header className="bg-info text-white">
              <h4 className="mb-0">Weather</h4>
            </Card.Header>
            <Card.Body className="text-center">
              <div className="mb-3">
                <h2>22°C</h2>
                <p className="text-muted">Sunny</p>
              </div>
              <div className="row text-center">
                <div className="col-4">
                  <small className="text-muted">Humidity</small>
                  <p className="mb-0">65%</p>
                </div>
                <div className="col-4">
                  <small className="text-muted">Wind</small>
                  <p className="mb-0">12 km/h</p>
                </div>
                <div className="col-4">
                  <small className="text-muted">UV</small>
                  <p className="mb-0">Moderate</p>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Map Card */}
          <Card className="shadow">
            <Card.Header className="bg-success text-white">
              <h4 className="mb-0">Location</h4>
            </Card.Header>
            <Card.Body>
              <iframe
                title="padel-map"
                src="https://www.google.com/maps/place/Padel+Park+Sky/@33.8869722,10.1065946,16z"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '5px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Reservations;
