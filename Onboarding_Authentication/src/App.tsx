
import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './lib/supabase';
import Auth from './components/auth/Auth';

import { OnboardingMobileWireframes } from './components/generated/OnboardingMobileWireframes';
import './components/generated/OnboardingMobileWireframes.css';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovering, setRecovering] = useState(
    () => new URLSearchParams(window.location.search)
      .get('recovery') === 'true'
  );
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let authChanged = false;

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, session) => {
        if (!active) return;

        authChanged = true;

        if (event === 'PASSWORD_RECOVERY') {
          setRecovering(true);
        }

        setSession(session);
        setLoading(false);
      });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active || authChanged) return;

      if (error) {
        setError('Unable to restore your session.');
      }

      setSession(data.session);
      setLoading(false);
    }).catch(() => {
      if (!active || authChanged) return;
      setError('Unable to connect to authentication.');
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <main className="onboarding-auth">
        <div className="auth-container">
          <div className="auth-brand">
            Onboarding<span>.</span>
          </div>
          <p>Loading your journey...</p>
        </div>
      </main>
    );
  }

  if (recovering) {
    return (
      <main className="onboarding-auth">
        <div className="auth-container">
          <h2>Password recovery</h2>
          <p>
            Password recovery is currently under development.
          </p>
          <button
            className="auth-submit"
            onClick={async () => {
              const { error } = await supabase.auth.signOut();

              if (error) {
                setError('Unable to sign out. Please try again.');
                return;
              }

              window.location.replace(window.location.origin);
            }}
          >
            Return to sign in
          </button>
          {error && <p role="alert">{error}</p>}
        </div>
      </main>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <>
      <OnboardingMobileWireframes />
    </>
  );
}
