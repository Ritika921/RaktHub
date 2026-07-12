import React from 'react';
import { Link } from 'react-router-dom';

const Firstpage = () => {
  return (
    <div className="bg-light" style={{ minHeight: '100vh' }}>
      
      <div className="slider-container" style={{ width: '100%', height: '450px', overflow: 'hidden' }}>
        <img 
          src="https://eraktkosh.mohfw.gov.in/eraktkoshPortal/assets/images/Banner_test2.jpg" 
          alt="Banner" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      <div className="container py-5 text-center">
  <h2 className="mb-5 fw-bold">Our Visionaries</h2>
  <div className="row justify-content-center g-4">
    {[1, 2].map((i) => (
      <div key={i} className="col-md-3">
        <div className="bg-white p-4 rounded shadow-sm border-0">
          <img 
            src={i === 1 ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop" : "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop"} 
            alt={`Leader ${i}`}
            className="rounded-circle mx-auto mb-3" 
            style={{ width: '100px', height: '100px', border: '2px solid #dc3545', objectFit: 'cover' }} 
          />
          <h5 className="mb-0">Leader {i}</h5>
          <small className="text-muted">Founder</small>
        </div>
      </div>
    ))}
  </div>
</div>

      <div className="container pb-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card p-5 shadow-sm border-0 h-100 bg-danger text-white">
              <h3 className="text-white fw-bold">Blood Availability</h3>
              <p className="fs-5 my-3">Check real-time blood availability across registered centers.</p>
              <Link to="/home" className="btn btn-light btn-lg mt-auto w-50 text-danger fw-bold">Explore More</Link>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card p-5 shadow-sm border-0 h-100 bg-danger text-white">
              <h3 className="text-white fw-bold">Emergency Support</h3>
              <p className="fs-5 my-3">Connect with nearby donors instantly during urgent medical needs.</p>
              <Link to="/requests" className="btn btn-light btn-lg mt-auto w-50 text-danger fw-bold">Request Help</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Firstpage;