'use client';

import { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import styles from './signin.module.css';

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/consumer';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('consumer');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError('Invalid email or password. Try demo credentials below.');
    } else {
      router.push(callbackUrl);
    }
  };

  const handleDemoLogin = async (demoRole: string) => {
    setLoading(true);
    const result = await signIn('credentials', {
      ...(demoRole === 'consumer'
        ? { email: 'consumer@demo.com', password: 'demo123' }
        : { email: 'restaurant@demo.com', password: 'demo123' }),
      redirect: false,
    });
    setLoading(false);
    if (!result?.error) {
      router.push(demoRole === 'consumer' ? '/consumer' : '/restaurant');
    }
  };

  const handleSocialLogin = (provider: string) => {
    signIn(provider, { callbackUrl });
  };

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.brand}>
          <span className={styles.brandLogo}>🌽</span>
          <span className={styles.brandName}>MAIZ</span>
        </div>
        <div className={styles.tagline}>
          <h2>Extraordinary dining</h2>
          <h2>experiences await.</h2>
          <p>Reserve your table at the finest Mexican restaurants near you.</p>
        </div>
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🍽️</span>
            <span>Curated restaurant selection</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>⚡</span>
            <span>Instant table booking</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🌿</span>
            <span>Dietary preferences &amp; allergies</span>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h1 className={styles.cardTitle}>Welcome back</h1>
            <p className={styles.cardSubtitle}>Sign in to your account</p>
          </div>

          <div className={styles.roleTabs}>
            <button
              className={`${styles.roleTab} ${role === 'consumer' ? styles.roleTabActive : ''}`}
              onClick={() => setRole('consumer')}
            >
              🍽️ Diner
            </button>
            <button
              className={`${styles.roleTab} ${role === 'restaurant' ? styles.roleTabActive : ''}`}
              onClick={() => setRole('restaurant')}
            >
              🏪 Restaurant
            </button>
          </div>

          <div className={styles.socialButtons}>
            <button
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('google')}
              type="button"
            >
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
                <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
                <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
                <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" />
              </svg>
              Continue with Google
            </button>
            <button
              className={`${styles.socialBtn} ${styles.facebookBtn}`}
              onClick={() => handleSocialLogin('facebook')}
              type="button"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className={styles.divider}>
            <span>or sign in with email</span>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.error}>{error}</div>}

            <div className={styles.field}>
              <label className={styles.fieldLabel}>Email</label>
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  type="email"
                  className={styles.input}
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel}>Password</label>
              <div className={styles.inputWrapper}>
                <Lock size={16} className={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={styles.input}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className={styles.demoSection}>
            <p className={styles.demoTitle}>🔑 Demo Accounts</p>
            <div className={styles.demoBtns}>
              <button
                className={styles.demoBtn}
                onClick={() => handleDemoLogin('consumer')}
                disabled={loading}
              >
                Sign in as Diner
              </button>
              <button
                className={`${styles.demoBtn} ${styles.demoBtnAlt}`}
                onClick={() => handleDemoLogin('restaurant')}
                disabled={loading}
              >
                Sign in as Restaurant
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignInForm />
    </Suspense>
  );
}
