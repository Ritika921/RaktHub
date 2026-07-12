import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { fields } from './fields';

const Login = () => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setErrorMsg('');
      try {
        await signInWithEmailAndPassword(auth, values.email, values.password);
        alert('Login Successful!');
        navigate('/');
      } catch (error) {
        setErrorMsg('Invalid email or password.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="w-100" style={{ maxWidth: '400px' }}>
        <Card className="shadow rounded border-0">
          <Card.Body className="p-4">
            <h2 className="text-center text-danger fw-bold mb-4">Login</h2>
            
            {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}

            <Form onSubmit={formik.handleSubmit}>
              {fields.map((item, index) => (
                <Form.Group className="mb-3" controlId={item.name} key={index}>
                  <Form.Label className="fw-semibold">{item.label}</Form.Label>
                  <Form.Control
                    type={item.type}
                    name={item.name}
                    placeholder={item.placeholder}
                    {...formik.getFieldProps(item.name)}
                    isInvalid={formik.touched[item.name] && formik.errors[item.name]}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors[item.name]}
                  </Form.Control.Feedback>
                </Form.Group>
              ))}

              <Button 
                variant="danger" 
                type="submit" 
                className="w-100 fw-bold py-2 mt-2"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? 'Logging in...' : 'Login'}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
};

export default Login;