import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Field from './Field';
import { Mail, Lock } from './Icons';
import { signin } from '../utils/api';
import { saveSession } from '../utils/session';

const NETWORK_ERROR = import.meta.env.PROD
  ? 'Cannot reach the server right now. It may be waking up, please wait a minute and try again.'
  : 'Cannot connect to the backend server. Start it first: open a second terminal, run  cd Backend  then  npm start  (see README).';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await signin(email, password);
      saveSession(data, email);
      navigate('/');
    } catch (err) {
      setError(err.response ? err.response.data?.error || 'Something went wrong. Please try again.' : NETWORK_ERROR);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout image="/img/1735483820913.jpg" title="Welcome back to LiveNature" text="Step into a world where nature thrives. Your green journey starts again.">
      <form className="authform" onSubmit={handleSubmit}>
        <h1>Sign in</h1>
        <p className="authform__sub">New here? <Link to="/signup">Create an account</Link></p>

        {state?.registered && <div className="alert alert--ok">Account created! Please sign in.</div>}
        {error && <div className="alert alert--err" role="alert">{error}</div>}

        <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <Field icon={Lock} label="Password" type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />

        <button className="btn btn-primary btn-block" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </AuthLayout>
  );
};

export default SignIn;
