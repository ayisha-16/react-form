
import React from 'react';

function Header() {
  return (
    <header className="bg-primary text-white p-3 d-flex justify-content-between align-items-center">
      <h2>My Blog</h2>
      <div>
        <button className="btn btn-light mx-1">Login</button>
        <button className="btn btn-light mx-1">Sign Up</button>
      </div>
    </header>
  );
}

export default Header;
