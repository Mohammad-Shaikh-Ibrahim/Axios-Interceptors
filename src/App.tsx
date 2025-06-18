import { useState } from 'react';
import Login from './pages/Login';
import Posts from './pages/Posts';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() =>
    Boolean(localStorage.getItem('Token'))
  );

  return (
    <>
      {isLoggedIn ? (
        <Posts onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  );
}

export default App;
