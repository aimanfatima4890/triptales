import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import FormField from '../components/FormField.jsx';
import Alert from '../components/Alert.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { getErrorMessage } from '../services/api.js';

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (values.name.trim().length < 2) er.name = 'Name must be at least 2 characters';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) er.email = 'Enter a valid email address';
        if (values.password.length < 8) er.password = 'Password must be at least 8 characters';
    else if (!/[^A-Za-z0-9\s]/.test(values.password)) er.password = 'Password must include at least one symbol (e.g. @ # $ !)';
    if (values.confirm !== values.password) er.confirm = 'Passwords do not match';
    setErrors(er);
    if (Object.keys(er).length) return;

    setSubmitting(true);
    setServerError('');
    try {
      await register(values.name.trim(), values.email, values.password);
      toast.success('Account created. Welcome to TripTales!');
      navigate('/explore', { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container page auth-page">
      <form className="card form-card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Create your account</h1>
        <p className="muted">Save trips, plan itineraries and keep your favourite places.</p>
        <Alert message={serverError} />
        <FormField label="Full name" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
        <FormField label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
        <FormField label="Password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={handleChange} error={errors.password} hint="hint="At least 8 characters, including a symbol" />
        <FormField label="Confirm password" name="confirm" type="password" autoComplete="new-password" value={values.confirm} onChange={handleChange} error={errors.confirm} />
        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>{submitting ? 'Creating account…' : 'Sign up'}</button>
        <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
