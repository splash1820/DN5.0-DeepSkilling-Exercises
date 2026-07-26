import { useState } from 'react';
import './App.css';

function GuestPage({ onLogin }) {
  return (
    <div>
      <h1>Please sign up.</h1>
      <button type="button" onClick={onLogin}>
        Login
      </button>
    </div>
  );
}

function UserPage({ onLogout }) {
  return (
    <div>
      <h1>Welcome back</h1>
      <button type="button" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="App">
      {loggedIn ? (
        <UserPage onLogout={() => setLoggedIn(false)} />
      ) : (
        <GuestPage onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
