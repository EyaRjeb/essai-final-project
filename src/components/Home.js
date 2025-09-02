import React from 'react';
import { Link } from "react-router-dom";

function  Home() {
  
  return (
    <div>
      {/* carousel */}
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://i.pinimg.com/1200x/fc/1e/a7/fc1ea79e36a0a96b93a6e3221c592847.jpg"
              className="d-block w-100"
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://padelusa.com/cdn/shop/files/TeamSiux_Banner_Padel_USA_Store.webp?v=1753886336&width=1920"
              className="d-block w-100"
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://www.padelhouse.ma/cdn/shop/articles/padel-1200x600-1.webp?v=1671640308&width=1600"
              className="d-block w-100"
              alt="..."
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Services */}
      <div className="services">
        <div className="service-card">
          <img src="/raqts.jpg" alt="Rackets" />
          <div className="card-text">
            <h3>Padel Rackets</h3>
            <Link to="/rackets">
              <button>Shop Rackets</button>
            </Link>
          </div>
        </div>

        <div className="service-card">
          <img src="/ball.png" alt="Balls" />
          <div className="card-text">
            <h3>Balls</h3>
            <Link to="/balls">
              <button>Shop Balls</button>
            </Link>
          </div>
        </div>

        <div className="service-card">
          <img src="/padelbags.jpg" alt="Bags" />
          <div className="card-text">
            <h3>Padel Bags</h3>
            <Link to="/bags">
              <button>Shop Bags</button>
            </Link>
          </div>
        </div>

        <div className="service-card">
          <img src="/accpadel.jpg" alt="Accessories" />
          <div className="card-text">
            <h3>Accessories</h3>
            <Link to="/accessories">
              <button>Shop Accessories</button>
            </Link>
          </div>
        </div>

        <div className="service-card">
          <img src="/shoes.jpg" alt="Shoes" />
          <div className="card-text">
            <h3>Shoes</h3>
            <Link to="/shoes">
              <button>Shop Shoes</button>
            </Link>
          </div>
        </div>

        <div className="service-card">
          <img src="/padeloutfit.jpg" alt="Outfits" />
          <div className="card-text">
            <h3>Padel Outfits</h3>
            <Link to="/outfits">
              <button>Shop Outfits</button>
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
