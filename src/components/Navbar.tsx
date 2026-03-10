import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => (
  <div className="container">
    <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-1 mb-4 border-bottom">
      <div className="col-md-3 mb-2 mb-md-0 text-center">
        <Link
          to="/"
          className="d-inline-flex link-body-emphasis text-decoration-none"
        >
          <img
            src="images/logo.png"
            width={150}
            height={150}
            alt="Logo Atelier Broderie"
          />
        </Link>
      </div>
      <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <li>
          <Link to="/" className="nav-link px-2 link-secondary">
            Home
          </Link>
        </li>
        <li>
          <Link to="/products" className="nav-link px-2">
            Modele broderie
          </Link>
        </li>
        <li>
          <Link to="#" className="nav-link px-2">
            Despre Noi
          </Link>
        </li>
        <li>
          <Link to="#" className="nav-link px-2">
            FAQs
          </Link>
        </li>
        <li>
          <Link to="#" className="nav-link px-2">
            About
          </Link>
        </li>
      </ul>
      <div className="col-md-3 text-center">
        <Link to="/cart" className="btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            fill="currentColor"
            className="d-inline m-3"
            viewBox="0 0 16 16"
          >
            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
          </svg>
        </Link>
        <Link to="/login" className="btn btn-outline-primary me-2">
          Login
        </Link>
        <Link to="/signup" className="btn btn-primary">
          Sign-up
        </Link>
      </div>
    </header>
  </div>
);

export default Navbar;
