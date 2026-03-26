'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { login } from '@/app/store/authSlice';
import mockData from '@/app/data/mockDB.json';
import { useState } from 'react';
import { Icon } from '@iconify/react';

const LoginPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [viewPassword, setViewPassword] = useState('password');
  const [error, setError] = useState('');

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const user = mockData.admin.username === username && mockData.admin.password === password;

    if (user) {
      setError('');
      dispatch(
        login({
          id: mockData.admin.id,
          name: mockData.admin.name,
          username: mockData.admin.username,
          role: mockData.admin.role,
        }),
      );
      router.push('/dashboard');
      return;
    }

    setError('Incorrect username or password. Use admin / admin for the demo.');
  };

  const revealPassword = () => {
    setViewPassword((current) => (current === 'password' ? 'text' : 'password'));
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[36px] border border-white/70 bg-white/80 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden bg-[#0f172a] px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,94,252,0.35),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.22),transparent_30%)]" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-violet-200">HRMS Suite</p>
            <h1 className="mt-5 max-w-md text-5xl font-semibold leading-tight">
              Built for teams that need hiring, payroll, and people operations in one place.
            </h1>
            <p className="mt-6 max-w-md text-base text-slate-300">
              Track talent, attendance, and workforce performance from a single workspace with a clear executive view.
            </p>
          </div>
          <div className="relative grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-semibold">248</p>
              <p className="mt-2 text-sm text-slate-300">Active employees</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-semibold">93.6%</p>
              <p className="mt-2 text-sm text-slate-300">Attendance rate</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-semibold">17</p>
              <p className="mt-2 text-sm text-slate-300">Open positions</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-8 sm:px-10 sm:py-12">
          <div className="mx-auto flex max-w-md flex-col gap-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-500">Sign in</p>
              <h2 className="mt-3 text-4xl font-semibold text-slate-900">Welcome back</h2>
              <p className="mt-2 text-base text-slate-500">Enter your admin credentials to open the HR dashboard.</p>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-violet-50 p-4 text-sm text-violet-800">
              Demo credentials: <span className="font-semibold">admin</span> / <span className="font-semibold">admin</span>
            </div>

            <form className="flex flex-col gap-4" action="">
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Username</span>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  id="username"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-violet-300"
                  placeholder="Enter your username"
                  type="text"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Password</span>
                <div className="relative">
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 pr-12 outline-none transition focus:border-violet-300"
                    placeholder="Enter your password"
                    type={viewPassword}
                  />
                  <button type="button" onClick={revealPassword} className="absolute right-4 top-4 text-slate-400 transition hover:text-violet-600">
                    <Icon icon={viewPassword === 'password' ? 'solar:eye-bold-duotone' : 'solar:eye-closed-bold-duotone'} width={20} height={20} />
                  </button>
                </div>
              </label>
              {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
              <div className="flex justify-end">
                <Link className="text-sm font-medium text-violet-600 transition hover:text-violet-800" href="/forgetPassword">
                  Forgot password?
                </Link>
              </div>
              <button onClick={handleClick} className="mt-2 rounded-2xl bg-[var(--brand)] py-4 text-base font-semibold text-white transition hover:bg-[var(--brand-strong)]" type="submit">
                Open dashboard
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};

export default LoginPage;
