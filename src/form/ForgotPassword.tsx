import React, { useState } from 'react';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: trimite email resetare
    alert(`Link de resetare trimis la: ${email}`);
  };

  return (
    <div className="login-container">
      <h2>Resetare parolă</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn-warning mt-2" type="submit">
          Trimite link de resetare
        </button>
      </form>
      <div className="login-footer mt-3">
        Nu ai cont?{' '}
        <a className="btn btn-primary ms-2" href="/signup">
          Înregistrează-te
        </a>
      </div>
      <div className="mt-2">
        <a href="/login" className="btn btn-success">
          Înapoi la autentificare
        </a>
      </div>
      <div className="mt-2">
        <a href="/" className="btn btn-secondary">
          Înapoi la pagina principală
        </a>
      </div>
    </div>
  );
};

export default ForgotPassword;
