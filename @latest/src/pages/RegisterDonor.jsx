import React, { useState } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';

function RegisterDonor() {
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    location: '',
    contact: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-light min-vh-100" style={{ paddingTop: '100px' }}>
      <Container className="d-flex justify-content-center">
        <Card style={{ width: '100%', maxWidth: '500px' }} className="shadow-sm border-0 p-4">
          <Card.Body>
            <h3 className="text-center text-danger fw-bold mb-4">Register as a Donor</h3>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" name="name" placeholder="Enter your name" onChange={handleChange} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Blood Group</Form.Label>
                <Form.Select name="bloodGroup" onChange={handleChange}>
                  <option value="">Select Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control type="text" name="location" placeholder="Enter your city" onChange={handleChange} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Contact Number</Form.Label>
                <Form.Control type="tel" name="contact" placeholder="Enter 10-digit number" onChange={handleChange} />
              </Form.Group>

              <Button variant="danger" className="w-100 mt-2">
                Register Now
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default RegisterDonor;