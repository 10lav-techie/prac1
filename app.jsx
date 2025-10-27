import React, { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === '' || password === '') {
      setError('Please fill in both fields.');
      console.log('Validation Failed: Empty field(s)');
    } else {
      setError('');
      console.log('Form Submitted');
      console.log('Username:', username);
      console.log('Password:', password);
    }
  };

  console.log('Current Username:', username);
  console.log('Current Password:', password);

  return (
    <div className="login-container">
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />
        <button type="submit" className="login-button">Login</button>
      </form>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default App;
