'use client';

import { useActionState, useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { loginAction, type LoginState } from '@/app/admin/login/actions';
import { Button } from '@/components/ui/Button';

const initialState: LoginState = {};

const INPUT_CLASSES =
  'min-h-11 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-neutral-300 focus:border-maroon focus:bg-white focus:outline-none focus:ring-4 focus:ring-maroon/10 disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-70 motion-reduce:transition-none';

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-status-critical/25 bg-status-critical-soft px-3.5 py-3 text-sm font-medium text-status-critical"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{state.error}</span>
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-semibold text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          disabled={pending}
          placeholder="nama@email.com"
          aria-invalid={state.error ? true : undefined}
          className={INPUT_CLASSES}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-semibold text-ink">
          Kata Sandi
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            disabled={pending}
            placeholder="Masukkan kata sandi"
            aria-invalid={state.error ? true : undefined}
            className={`${INPUT_CLASSES} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            aria-pressed={showPassword}
            disabled={pending}
            className="absolute right-0.5 top-0.5 inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:text-maroon focus-visible:outline-maroon disabled:pointer-events-none disabled:opacity-60"
          >
            {showPassword ? (
              <EyeOff className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Eye className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <Button
        type="submit"
        variant="gold"
        size="lg"
        loading={pending}
        className="mt-1 w-full hover:-translate-y-0.5 hover:shadow-lg hover:shadow-maroon/20 motion-reduce:hover:translate-y-0"
      >
        {pending ? 'Memproses…' : 'Masuk'}
      </Button>

      <p className="text-center text-xs leading-relaxed text-ink-muted">
        Akun pengurus dibuat oleh Super Admin. Tidak ada pendaftaran publik.
      </p>
    </form>
  );
}
