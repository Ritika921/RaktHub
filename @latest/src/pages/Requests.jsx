import React from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import { requests } from '../pages/Records';

function Requests() {
  return (
    <div className="bg-light min-vh-100" style={{ paddingTop: '100px' }}>
      <Container>
        <h2 className="text-center mb-4 text-danger fw-bold">Blood Requests</h2>
        
        {requests.map((req) => (
          <Card key={req.id} className="mb-3 shadow-sm border-0">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-1">{req.name}</h5>
                <p className="text-muted mb-0">Blood Group: <strong>{req.bloodGroup}</strong> | Location: {req.location}</p>
              </div>
              <Button variant="outline-danger">Call: {req.contact}</Button>
            </Card.Body>
          </Card>
        ))}
      </Container>
    </div>
  );
}

export default Requests;