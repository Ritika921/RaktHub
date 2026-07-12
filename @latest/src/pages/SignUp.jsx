import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup';
import { useFormik } from "formik";
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

const SignUp = () => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().min(6, 'Min 6 characters').required('Required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setErrorMsg('');
      try {
        await createUserWithEmailAndPassword(auth, values.email, values.password);
        alert('Account Created!');
        navigate('/login');
      } catch (error) {
        setErrorMsg(error.message);
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="w-100" style={{ maxWidth: '400px' }}>
        <Card className="p-4 shadow rounded border-0">
          <h2 className="text-center text-danger fw-bold mb-4">Sign Up</h2>
          {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}
          <Form onSubmit={formik.handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" {...formik.getFieldProps('email')} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" {...formik.getFieldProps('password')} />
            </Form.Group>
            <Button variant="danger" type="submit" className="w-100 fw-bold" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? 'Signing up...' : 'Sign Up'}
            </Button>
          </Form>
        </Card>
      </div>
    </Container>
  );
};

export default SignUp;