import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MaterialIcon } from '../components/common/MaterialIcon';

export function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 900);
  };

  return (
    <div className="w-full px-margin-mobile md:px-margin py-space-xl flex items-center justify-center min-h-[70vh]">
      <div className="w-full max-w-md bg-surface-container-lowest p-space-lg md:p-space-xl shadow-sm flex flex-col gap-space-lg">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
            AUREUS CLIENTELE PORTAL
          </span>
          <h1 className="font-headline-md text-headline-md uppercase text-on-surface">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-space-xs bg-surface-container-low p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-space-sm font-label-lg text-label-lg uppercase transition-colors ${
              mode === 'login'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`py-space-sm font-label-lg text-label-lg uppercase transition-colors ${
              mode === 'signup'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
          {mode === 'signup' && (
            <div className="flex flex-col gap-space-xs">
              <label
                htmlFor="auth-name"
                className="font-label-sm text-label-sm uppercase text-on-surface-variant"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="ALEXANDER VANCE"
                className="w-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
              />
            </div>
          )}

          <div className="flex flex-col gap-space-xs">
            <label
              htmlFor="auth-email"
              className="font-label-sm text-label-sm uppercase text-on-surface-variant"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="CLIENT@AUREUS.COM"
              className="w-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-space-xs">
            <label
              htmlFor="auth-password"
              className="font-label-sm text-label-sm uppercase text-on-surface-variant"
            >
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className={`mt-space-xs w-full py-space-md font-label-lg text-label-lg uppercase transition-colors flex items-center justify-center gap-space-sm ${
              submitted
                ? 'bg-secondary text-on-secondary'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            <span>
              {submitted
                ? 'Authenticated'
                : mode === 'login'
                  ? 'Enter Archive'
                  : 'Join Aureus'}
            </span>
            <MaterialIcon
              name={submitted ? 'check' : 'arrow_forward'}
              className="text-[18px]"
            />
          </button>
        </form>

        <div className="flex items-center justify-between pt-space-sm border-t border-outline-variant/40">
          <Link
            to="/catalog"
            className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-on-surface underline underline-offset-4"
          >
            Continue as Guest
          </Link>
          <Link
            to="/admin"
            className="font-label-sm text-label-sm uppercase text-secondary hover:text-on-surface"
          >
            Admin Console →
          </Link>
        </div>
      </div>
    </div>
  );
}
