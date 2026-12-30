import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Loader2, WifiOff } from 'lucide-react';
import { Footer } from './Footer';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

interface LoginViewProps {
  onLoginSuccess: (token: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [invalidAlert, setInvalidAlert] = useState(false);
  const [networkAlert, setNetworkAlert] = useState(false);

  const clearErrors = () => {
    setUsernameError('');
    setPasswordError('');
    setInvalidAlert(false);
    setNetworkAlert(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    let hasValidationError = false;
    if (!trimmedUser) {
      setUsernameError('Username wajib diisi');
      hasValidationError = true;
    }
    if (!trimmedPass) {
      setPasswordError('Password wajib diisi');
      hasValidationError = true;
    }
    if (hasValidationError) return;

    setIsSubmitting(true);

    try {
      const res = await fetch(API_BASE + '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: trimmedUser, password: trimmedPass }),
      });
      const data = await res.json();

      if (res.ok && data.success && data.data?.token) {
        setIsSubmitting(false);
        onLoginSuccess(data.data.token);
      } else {
        setIsSubmitting(false);
        setInvalidAlert(true);
      }
    } catch {
      setIsSubmitting(false);
      setNetworkAlert(true);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-canvas text-platinum flex flex-col justify-between overflow-x-hidden">
      {/* Top Bar */}
      <header className="w-full flex items-center justify-between border-b border-hairline px-5 md:px-12 py-6">
        <div className="flex items-center gap-3">
          <span className="font-syne font-bold text-xl sm:text-2xl tracking-tighthead text-platinum whitespace-nowrap">
            ARCHIVE / 01
          </span>
          <span className="text-[11px] text-muted font-space tracking-widesttag uppercase border border-hairline px-2 py-0.5 whitespace-nowrap">
            ADMIN
          </span>
        </div>
      </header>

      {/* Main Centered Login Workspace */}
      <main className="w-full flex-1 flex flex-col items-center justify-center px-5 py-12 sm:py-16">
        <div className="w-full max-w-[400px] flex flex-col">
          {/* Eyebrow & Heading */}
          <div className="mb-8">
            <p className="font-space text-xs font-semibold tracking-widesttag text-muted uppercase mb-2">
              ADMIN ACCESS
            </p>
            <h1 className="font-syne text-3xl sm:text-4xl font-bold text-platinum tracking-tighthead mb-2">
              Admin Login
            </h1>
            <p className="font-inter text-sm text-muted">
              Masuk ke panel administrasi toko.
            </p>
          </div>

          {/* Invalid Credentials Alert */}
          {invalidAlert && (
            <div
              role="alert"
              className="mb-6 p-3.5 border border-errortone/40 bg-obsidian-surface text-errortone flex items-start gap-3 animate-fade-in"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.6} />
              <div className="font-inter text-xs leading-relaxed">
                Username atau password salah. Silakan periksa kembali akun admin Anda.
              </div>
            </div>
          )}

          {/* Network Error Alert */}
          {networkAlert && (
            <div
              role="alert"
              className="mb-6 p-3.5 border border-errortone/40 bg-obsidian-surface text-errortone flex items-start gap-3 animate-fade-in"
            >
              <WifiOff className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.6} />
              <div className="font-inter text-xs leading-relaxed">
                Tidak dapat terhubung ke server. Coba lagi beberapa saat lagi.
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7 w-full">
            {/* USERNAME */}
            <div className="flex flex-col">
              <label
                htmlFor="usernameInput"
                className="font-space text-[11px] font-semibold tracking-widesttag text-muted uppercase mb-1.5"
              >
                USERNAME
              </label>
              <input
                id="usernameInput"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (usernameError) setUsernameError('');
                  if (invalidAlert) setInvalidAlert(false);
                }}
                placeholder="Masukkan username admin"
                disabled={isSubmitting}
                className={`input-underline w-full py-2.5 px-0 font-inter text-sm sm:text-base text-platinum placeholder:text-muted/40 min-h-[44px] ${
                  usernameError || invalidAlert ? 'input-error' : ''
                }`}
              />
              {usernameError && (
                <p className="mt-1.5 font-inter text-xs text-errortone flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                  <span>{usernameError}</span>
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col">
              <label
                htmlFor="passwordInput"
                className="font-space text-[11px] font-semibold tracking-widesttag text-muted uppercase mb-1.5"
              >
                PASSWORD
              </label>
              <div className="relative flex items-center">
                <input
                  id="passwordInput"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                    if (invalidAlert) setInvalidAlert(false);
                  }}
                  placeholder="••••••••••••"
                  disabled={isSubmitting}
                  className={`input-underline w-full py-2.5 pr-9 px-0 font-inter text-sm sm:text-base text-platinum placeholder:text-muted/40 min-h-[44px] ${
                    passwordError || invalidAlert ? 'input-error' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  title={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-muted hover:text-platinum transition-colors p-1.5 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.6} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </button>
              </div>
              {passwordError && (
                <p className="mt-1.5 font-inter text-xs text-errortone flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                  <span>{passwordError}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full h-12 bg-platinum hover:bg-white active:bg-platinum-dim text-obsidian font-space font-semibold text-xs tracking-widesttag uppercase flex items-center justify-center gap-2 transition-colors ${
                  isSubmitting ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />}
                <span>{isSubmitting ? 'MEMVERIFIKASI…' : 'MASUK'}</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};
