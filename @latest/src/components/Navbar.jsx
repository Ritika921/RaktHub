import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase'; 
import { signOut, onAuthStateChanged } from 'firebase/auth'; 

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const authListener = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => authListener();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm fixed-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🩸 RaktHub</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item"><Link className="nav-link text-white" to="/home">Home</Link></li>
            <li className="nav-item"><Link className="nav-link text-white fw-bold" to="/requests">Requests</Link></li>
            <li className="nav-item"><Link className="nav-link text-white fw-bold" to="/register-donor">Donate</Link></li>
            {user ? (
              <li className="nav-item">
                <button className="btn btn-light text-danger fw-bold ms-2 px-3" onClick={handleLogout}>Logout</button>
              </li>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link text-white fw-bold" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link text-white fw-bold" to="/signup">Sign Up</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;