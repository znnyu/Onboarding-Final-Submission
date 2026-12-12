
import { useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import './Auth.css';

type AuthMode = 'signin' | 'signup' | 'reset';

export default function Auth() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function changeMode(newMode: AuthMode) {
    setMode(newMode);
    setError('');
    setMessage('');
    setPassword('');
    setShowPassword(false);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      if (mode === 'signup') {
        if (password.length < 15) {
          throw new Error(
            'Your password must contain at least 15 characters.'
          );
        }

        if (!firstName.trim()) {
          throw new Error('Please enter your first name.');
        }

        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              first_name: firstName.trim(),
            },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        setMessage(
          'Check your email for a confirmation link to complete your registration.'
        );
        setPassword('');

      } else if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/?recovery=true`,
          }
        );

        if (error) throw error;

        setMessage(
          'If an account exists for this email, check your inbox for a password recovery link.'
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="onboarding-auth">
      <div className="auth-container">

        <div className="auth-brand">
          Onboarding<span>.</span>
        </div>

        <div className="auth-hero">
          <span className="auth-eyebrow">YOUR JOURNEY</span>
          <h1>Every career has a beginning.</h1>
          <p>Build the confidence to navigate yours.</p>
        </div>

        {mode !== 'reset' && (
          <div className="auth-tabs">
            <button
              type="button"
              disabled={loading}
              className={mode === 'signin' ? 'active' : ''}
              onClick={() => changeMode('signin')}
            >
              Sign in
            </button>

            <button
              type="button"
              disabled={loading}
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => changeMode('signup')}
            >
              Create account
            </button>
          </div>
        )}

        <div className="auth-heading">
          <h2>
            {mode === 'signin'
              ? 'Welcome back'
              : mode === 'signup'
              ? 'Begin your journey'
              : 'Reset your password'}
            <span>.</span>
          </h2>

          <p>
            {mode === 'signin'
              ? 'Your next chapter is waiting.'
              : mode === 'signup'
              ? 'Take the first step toward your professional future.'
              : "We'll send you a password recovery link."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {mode === 'signup' && (
            <label>
              First name
              <input
                type="text"
                placeholder="Enter your first name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="given-name"
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          {mode !== 'reset' && (
            <>
              <label>
                Password
                <div className="auth-password">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={
                      mode === 'signup'
                        ? 'new-password'
                        : 'current-password'
                    }
                    minLength={mode === 'signup' ? 15 : undefined}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </label>

              {mode === 'signup' && (
                <p className="auth-hint">
                  Use at least 15 characters.
                </p>
              )}

              {mode === 'signin' && (
                <button
                  type="button"
                  className="auth-text-button"
                  disabled={loading}
                  onClick={() => changeMode('reset')}
                >
                  Forgot password?
                </button>
              )}
            </>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          {message && (
            <div className="auth-success" role="status">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : mode === 'signin'
              ? 'Sign in'
              : mode === 'signup'
              ? 'Create account'
              : 'Send recovery email'}
          </button>

          {mode === 'reset' && (
            <button
              type="button"
              className="auth-text-button"
              disabled={loading}
              onClick={() => changeMode('signin')}
            >
              Return to sign in
            </button>
          )}

        </form>

        <p className="auth-footer">
          Authentication powered by Supabase
        </p>

      </div>
    </main>
  );
}
