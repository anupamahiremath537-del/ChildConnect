import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../supabase/client';
import { useToast } from '../components/ToastProvider';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [errors, setErrors] = useState({});
  const [isLogin, setIsLogin] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const redirectPath = searchParams.get('redirect') || '/dashboard';
  const message = searchParams.get('message') || '';

  useEffect(() => {
    // Show message if redirected from a form
    if (message) {
      // You could display this message to the user, but alert is fine for now
      // The message is already in the URL, we'll show it in the UI
    }
  }, [message]);

  const validate = () => {
    const next = {};
    if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) next.email = 'Invalid email format';
    if (password.length < 8) next.password = 'Password must be at least 8 characters';
    if (!isLogin) {
      if (!fullName.trim()) next.fullName = 'Full name required';
      if (!username.match(/^[a-zA-Z0-9_]{3,}$/)) next.username = 'Username must be 3+ chars, alphanumeric/underscore';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast.push(error.message, 'error');
      } else {
        toast.push('Signed in successfully', 'success');
        navigate(redirectPath);
      }
    } else {
      // Username uniqueness check
      const { data: existing, error: userCheckError } = await supabase
        .from('profiles')
        .select('id')
        .eq('username', username.trim())
        .limit(1);
      if (userCheckError) {
        toast.push('Error checking username: ' + userCheckError.message, 'error');
        return;
      }
      if (existing && existing.length > 0) {
        setErrors(prev => ({ ...prev, username: 'Username already taken' }));
        toast.push('Username already taken', 'error');
        return;
      }
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        toast.push(error.message, 'error');
      } else {
        const user = data.user;
        if (user) {
          const { error: profileError } = await supabase.from('profiles').insert([
            { id: user.id, name: fullName.trim(), username: username.trim() }
          ]);
          if (profileError) {
            toast.push('Profile error: ' + profileError.message, 'error');
          }
        }
        toast.push('Account created. Check your email to confirm.', 'success');
      }
    }
  };

  return (
    <div className="min-h-screen bg-dark-blue flex items-center justify-center pt-16 px-4">
      <div className="w-full max-w-md">
        {/* Main Auth Card */}
        <div className="auth-card backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img 
                src="/logo.png" 
                alt="ChildConnect Logo" 
                className="h-16 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <h1 className="text-3xl font-semibold contrast-text mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-accent/60 text-sm">
              {isLogin ? 'Sign in to continue' : 'Get started with your account'}
            </p>
            {message && (
              <div className="mt-4 p-3 bg-accent/10 border border-accent/30 rounded-lg">
                <p className="text-accent text-sm">{message}</p>
              </div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-accent/70 text-sm font-medium mb-2">
                Email
              </label>
              <input
                className="auth-input w-full py-3 px-4 rounded-lg bg-white/5 dark:bg-dark-surface border border-white/10 dark:border-dark-muted contrast-text placeholder-white/40 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-accent/70 text-sm font-medium mb-2">
                Password
              </label>
              <input
                className="auth-input w-full py-3 px-4 rounded-lg bg-white/5 dark:bg-dark-surface border border-white/10 dark:border-dark-muted contrast-text placeholder-white/40 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-accent/70 text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    className="auth-input w-full py-3 px-4 rounded-lg bg-white/5 dark:bg-dark-surface border border-white/10 dark:border-dark-muted contrast-text placeholder-white/40 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
                    type="text"
                    placeholder="Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required={!isLogin}
                  />
                  {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-accent/70 text-sm font-medium mb-2">
                    Username
                  </label>
                  <input
                    className="auth-input w-full py-3 px-4 rounded-lg bg-white/5 dark:bg-dark-surface border border-white/10 dark:border-dark-muted contrast-text placeholder-white/40 focus:outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
                    type="text"
                    placeholder="childconnect_hero"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required={!isLogin}
                  />
                  {errors.username && <p className="text-xs text-red-400 mt-1">{errors.username}</p>}
                </div>
              </>
            )}

            {/* Submit Button */}
            <button
              className="auth-btn w-full py-3 px-4 rounded-lg bg-accent/20 hover:bg-accent/30 border border-accent/30 contrast-text font-medium transition-all duration-200 hover:border-accent/50 mt-6"
              type="submit"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Toggle Login/Signup */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-accent/60 hover:text-accent text-sm transition-colors"
            >
              {isLogin ? (
                <>
                  Don't have an account? <span className="text-accent font-medium">Sign Up</span>
                </>
              ) : (
                <>
                  Already have an account? <span className="text-accent font-medium">Sign In</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-6 text-center">
          <p className="text-accent/40 text-xs">
            By continuing, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
