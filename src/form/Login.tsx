import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: autentificare
    alert(`Email: ${email}\nParola: ${password}`);
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: 400, width: '100%' }}
      >
        <h2 className="mb-4 text-center fw-bold">Autentificare</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              className="form-control"
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Parolă
            </label>
            <input
              className="form-control"
              type="password"
              id="password"
              name="password"
              placeholder="Parola"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn btn-success w-100 mb-2" type="submit">
            Conectează-te
          </button>
        </form>
        <div className="text-center mt-3">
          Nu ai cont?
          <br />
          <Link className="btn btn-primary ms-2" to="/signup">
            Înregistrează-te
          </Link>
        </div>
        <div className="text-center mt-3">
          <Link to="/forgot-password" className="btn btn-warning">
            Ai uitat parola?
          </Link>
        </div>
        <div className="text-center mt-2">
          <Link to="/" className="btn btn-secondary">
            Înapoi la pagina principală
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
