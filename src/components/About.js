import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <img 
          src="/padel-sport.jpg" 
          alt="Padel Background" 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.3,
            zIndex: 1
          }}
        />
        <div className="hero-content">
          <h1>About PadelStore</h1>
          <p>Your Premier Destination for Premium Padel Equipment</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="about-container">
        {/* Story Section */}
        <section className="about-section">
          <div className="section-content">
            <h2>Our Story</h2>
            <p>
              Founded with a passion for the exciting sport of padel, PadelStore has been serving 
              players of all levels since our establishment. We started as a small local shop 
              and have grown into a trusted destination for padel enthusiasts seeking quality 
              equipment and expert advice.
            </p>
            <p>
              Our journey began when we recognized the need for a specialized store that truly 
              understands the unique requirements of padel players. Today, we're proud to offer 
              an extensive selection of premium padel equipment from the world's leading brands.
            </p>
          </div>
          <div className="section-image">
            <img src="/padel-sport.jpg" alt="Padel Sport" />
          </div>
        </section>

        {/* Mission Section */}
        <section className="about-section reverse">
          <div className="section-image">
            <img src="/padel-sport.jpg" alt="Padel Sport" />
          </div>
          <div className="section-content">
            <h2>Our Mission</h2>
            <p>
              At PadelStore, our mission is to enhance your padel experience by providing 
              top-quality equipment, expert guidance, and exceptional customer service. 
              We believe that every player deserves access to the best gear to improve 
              their game and enjoy this fantastic sport to the fullest.
            </p>
            <p>
              Whether you're a beginner taking your first steps on the court or a 
              seasoned professional looking for that perfect racket, we're here to 
              support your padel journey every step of the way.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Quality</h3>
              <p>We only stock premium equipment from trusted brands, ensuring you get the best performance and durability.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Expertise</h3>
              <p>Our team consists of padel enthusiasts who provide personalized advice to help you make the right choice.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Service</h3>
              <p>We're committed to providing exceptional customer service and support throughout your shopping experience.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Community</h3>
              <p>We actively support the local padel community and promote the growth of this amazing sport.</p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="products-section">
          <h2>What We Offer</h2>
          <div className="products-grid">
            <div className="product-category">
              <img src="/raqts.jpg" alt="Padel Rackets" />
              <h3>Premium Rackets</h3>
              <p>From beginner to professional level, we offer the latest rackets from top brands like Babolat, Head, and Wilson.</p>
              <Link to="/rackets" className="category-link">Shop Rackets</Link>
            </div>
            <div className="product-category">
              <img src="/ball.png" alt="Padel Balls" />
              <h3>Professional Balls</h3>
              <p>High-quality balls designed for optimal performance and durability on any court surface.</p>
              <Link to="/balls" className="category-link">Shop Balls</Link>
            </div>
            <div className="product-category">
              <img src="/padelbags.jpg" alt="Padel Bags" />
              <h3>Stylish Bags</h3>
              <p>Functional and fashionable bags to carry and protect your equipment in style.</p>
              <Link to="/bags" className="category-link">Shop Bags</Link>
            </div>
            <div className="product-category">
              <img src="/shoes.jpg" alt="Padel Shoes" />
              <h3>Performance Shoes</h3>
              <p>Specialized footwear designed for padel's unique movements and court requirements.</p>
              <Link to="/shoes" className="category-link">Shop Shoes</Link>
            </div>
            <div className="product-category">
              <img src="/custom.jpg" alt="PadelOutfits" />
              <h3>Sport Outfits</h3>
              <p>Comfortable and stylish sportswear designed specifically for padel players' needs and movements.</p>
              <Link to="/outfits" className="category-link">Shop Outfits</Link>
            </div>
            <div className="product-category">
              <img src="/accpadel.jpg" alt="Accessories" />
              <h3>Essential Accessories</h3>
              <p>Complete your padel setup with grips, overgrips, dampeners, and other essential accessories.</p>
              <Link to="/accessories" className="category-link">Shop Accessories</Link>
            </div>
          </div>
        </section>

        {/* Reservations Section */}
        <section className="reservations-section">
          <h2>Court Reservations & Services</h2>
          <div className="reservations-content">
            <div className="reservations-text">
              <h3>Book Your Perfect Game</h3>
              <p>
                Beyond equipment, PadelStore offers comprehensive court reservation services to ensure 
                you always have the perfect place to play. Our state-of-the-art padel courts are 
                available for booking at your convenience, with flexible scheduling options for 
                individuals, groups, and tournaments.
              </p>
              <p>
                Whether you're planning a casual game with friends, a competitive match, or a 
                corporate event, our reservation system makes it easy to secure your preferred 
                time slot. We also offer coaching sessions, equipment rentals, and special 
                packages for regular players.
              </p>
              <div className="reservations-features">
                <div className="feature">
                  <span className="feature-icon">🏟️</span>
                  <span>Multiple Court Options</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">⏰</span>
                  <span>Flexible Scheduling</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">👥</span>
                  <span>Group & Tournament Bookings</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎾</span>
                  <span>Equipment Rentals</span>
                </div>
              </div>
              <Link to="/reservations" className="reservations-link">Book Your Court</Link>
            </div>
            <div className="reservations-image">
              <img src="/padel-sport.jpg" alt="Padel Courts" />
            </div>
          </div>
        </section>

        {/* Contact  */}
        <section className="contact-cta">
          <h2>Ready to Elevate Your Game?</h2>
          <p>Visit our store or browse our online catalog to discover the perfect equipment for your padel journey.</p>
          <div className="cta-buttons">
            <Link to="/" className="cta-button primary">Shop Now</Link>
            <Link to="/contact" className="cta-button secondary">Contact Us</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
