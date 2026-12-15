'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import { motion } from 'framer-motion';
import { loginWithEmail, loginWithGoogle, registerWithEmail } from '@/lib/api';
import { useAuthStore } from '@/lib/authStore';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: Record<string, unknown>) => void;
          renderButton: (el: HTMLElement | null, options: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const setTokens = useAuthStore((s) => s.setTokens);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async (response: { credential: string }) => {
        try {
          const data = await loginWithGoogle(response.credential);
          setUser(data.user);
          setTokens(data.accessToken, data.refreshToken);
          router.push('/');
        } catch {
          setError('Google sign-in failed. Try again.');
        }
      },
    });
    window.google.accounts.id.renderButton(document.getElementById('google-signin-button'), {
      theme: 'outline',
      size: 'large',
      width: 320,
    });
  }, [router, setTokens, setUser]);

  async function handleEmailLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = isSignup
        ? await registerWithEmail(name, email, password)
        : await loginWithEmail(email, password);
      setUser(data.user);
      setTokens(data.accessToken, data.refreshToken);
      router.push('/');
    } catch {
      setError(isSignup ? 'Please use a name, valid email and a 6+ character password.' : 'Use any valid email and a password with 6+ characters.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex rounded-full bg-ink/5 p-1 text-sm">
            <button onClick={() => { setIsSignup(false); setError(''); }} className={`flex-1 rounded-full py-2 ${!isSignup ? 'bg-white font-medium shadow-sm' : 'text-ink/55'}`}>Sign in</button>
            <button onClick={() => { setIsSignup(true); setError(''); }} className={`flex-1 rounded-full py-2 ${isSignup ? 'bg-white font-medium shadow-sm' : 'text-ink/55'}`}>Create account</button>
          </div>
          <h1 className="mt-8 font-display text-3xl font-semibold">{isSignup ? 'Never miss a better price.' : 'Welcome back'}</h1>
          <p className="mt-2 text-ink/60">{isSignup ? 'Save products, set targets and get price-drop alerts.' : 'Sign in to track prices and get drop alerts.'}</p>

          <div id="google-signin-button" className="mt-8" />

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-line" />
            <span className="text-xs text-ink/40">or</span>
            <div className="h-px flex-1 bg-line" />
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            {isSignup && (
              <div>
                <label className="mb-1.5 block text-sm font-medium">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-lg border border-line px-4 py-3 outline-none focus:border-ink" placeholder="Your name" />
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-sm font-medium">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-line px-4 py-3 outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-line px-4 py-3 outline-none focus:border-ink"
              />
            </div>
            {error && <p className="text-sm text-clay">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-ink py-3 text-sm font-medium text-paper transition hover:bg-ink/90 disabled:opacity-50"
            >
              {loading ? (isSignup ? 'Creating account…' : 'Signing in…') : (isSignup ? 'Create free account' : 'Sign in')}
            </button>
          </form>
        </motion.div>
      </div>
    </>
  );
}
