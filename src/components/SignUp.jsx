import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { Mail, Lock, User } from './Icons';
import { signup } from '../utils/api';

const SignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setLoading(true);
    try {
      await signup(fullName, email, password);
      navigate('/signin', { state: { registered: true } });
    } catch (err) {
      setError(err.response ? err.response.data?.error || 'Something went wrong. Please try again.' : 'Cannot connect to the backend server. Start it first: open a second terminal, run  cd Backend  then  npm start  (see README).');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout image="/img/1736095547101.jpg" title="Join LiveNature" text="Where growth meets gratitude. Your garden is just a click away.">
      <form className="authform" onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <p className="authform__sub">Already a member? <Link to="/signin">Sign in</Link></p>

        {error && <div className="alert alert--err" role="alert">{error}</div>}

        <Field icon={User} label="Full name" placeholder="Your name" value={fullName} onChange={(e) => setFullName(e.target.value)} required autoComplete="name" />
        <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <Field icon={Lock} label="Password" type="password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" />

        <button className="btn btn-primary btn-block" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
      </form>
    </AuthLayout>
  );
};

export default SignUp;
