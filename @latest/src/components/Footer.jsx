import React from 'react';

function Footer() {
  return (
    <footer className="bg-light text-center text-muted py-3 border-top mt-5">
      <div className="container">
        <small>&copy; {new Date().getFullYear()} RaktHub - Save Lives, Donate Blood.</small>
      </div>
    </footer>
  );
}

export default Footer;