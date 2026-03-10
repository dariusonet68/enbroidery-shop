import React, { useState } from 'react';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      alert('Parolele nu coincid!');
      return;
    }
    // TODO: înregistrare
    alert(`Cont creat pentru: ${name} (${email})`);
  };

  return (
    <div className="login-container">
      <h2>Înregistrare</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nume</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Numele tău"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
        <label htmlFor="password">Parolă</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Parola"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label htmlFor="confirm">Confirmă parola</label>
        <input
          type="password"
          id="confirm"
          name="confirm"
          placeholder="Confirmă parola"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <button className="btn btn-primary mt-2" type="submit">
          Înregistrează-te
        </button>
      </form>
      <div className="login-footer mt-3">
        Ai deja cont?{' '}
        <a className="btn btn-success ms-2" href="/login">
          Autentificare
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

export default Signup;
