import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page" style={{ paddingTop: '60px' }}>
      <section 
        className="py-5 d-flex align-items-center" 
        style={{ 
          minHeight: '85vh', 
          backgroundColor: '#ffffff',
          color: '#333'
        }}
      >
        <Container className="text-center">
          <h1 className="display-1 fw-bold mb-4 text-dark">Be a Hero, Save a Life</h1>
          <p className="lead mb-5 fs-3" style={{ maxWidth: '800px', margin: '0 auto', color: '#555' }}>
            RaktHub is a dedicated platform bridging the gap between blood donors and patients in urgent need. Your contribution today can be the difference between life and death for someone.
          </p>
          <div className="d-flex justify-content-center gap-4">
            <Link to="/register-donor">
              <Button variant="danger" size="lg" className="px-5 py-3 fw-bold shadow-sm">Donate Blood</Button>
            </Link>
            <Link to="/requests">
              <Button variant="outline-danger" size="lg" className="px-5 py-3 fw-bold">Find Blood</Button>
            </Link>
          </div>
        </Container>
      </section>

      <Container className="py-5">
        <h2 className="text-center fw-bold mb-5 display-5">Our Mission & Impact</h2>
        <Row className="g-4">
          <Col md={6}>
            <Card className="h-100 p-4 border shadow-sm">
              <Card.Body>
                <h3 className="text-danger">Why We Exist</h3>
                <p className="text-muted fs-5">
                  Blood shortages are a reality. Every two seconds, someone needs blood. RaktHub was created to streamline the connection process, ensuring that help reaches those in need without delay. We eliminate the frustration of searching for donors during critical hours by providing a centralized, verified, and accessible platform for all.
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="h-100 p-4 border shadow-sm">
              <Card.Body>
                <h3 className="text-danger">How You Can Help</h3>
                <p className="text-muted fs-5">
                  It starts with a simple registration. By signing up as a donor, you enter a network of life-savers. Whether you are an experienced donor or a first-timer, your commitment helps us maintain a healthy supply of all blood types. Our platform ensures your privacy and makes it easy to update your status, location, and availability at any time.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <div className="bg-white py-5 mt-4">
        <Container>
          <h2 className="text-center fw-bold mb-5">Key Benefits</h2>
          <Row className="text-center g-4">
            {[
              { title: "Real-Time Matching", text: "Get notified instantly when someone in your area requires your specific blood group." },
              { title: "Verification System", text: "We prioritize safety by ensuring that all donor profiles are genuine and reliable." },
              { title: "Emergency Response", text: "A dedicated channel for critical requests that require immediate attention." },
              { title: "Community Driven", text: "Join thousands of volunteers who are committed to making a difference every single day." }
            ].map((item, index) => (
              <Col md={3} key={index}>
                <div className="p-4 border rounded shadow-sm h-100">
                  <h5 className="fw-bold text-danger mb-3">{item.title}</h5>
                  <p className="text-muted">{item.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default Home;