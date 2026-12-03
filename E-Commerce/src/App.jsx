import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import Product from './pages/Product';

function App() {
  const [hasSignedUp, setHasSignedUp] = useState(false);

  return (
    <BrowserRouter>
      <div className="container mt-4">
        <Routes>
          <Route
            path="/"
            element={<Signup onSignupComplete={() => setHasSignedUp(true)} />}
          />
          <Route
            path="/signup"
            element={<Signup onSignupComplete={() => setHasSignedUp(true)} />}
          />
          <Route
            path="/login"
            element={hasSignedUp ? <Login /> : <Navigate to="/" />}
          />
          <Route path="/home" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}


export default App;