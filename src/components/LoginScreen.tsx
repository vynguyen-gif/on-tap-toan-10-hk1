import React, { useState } from 'react';
import { Eye, EyeOff, GraduationCap, Lock, LogIn, ShieldCheck, User } from 'lucide-react';
import { authApi } from '../services/api';
import type { UserProfile } from '../types/exam';

interface LoginScreenProps {
  setupRequired: boolean;
  initialError?: string;
  onAuthenticated: (user: UserProfile) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  setupRequired,
  initialError = '',
  onAuthenticated,
}) => {
  const [username, setUsername] = useState(setupRequired ? 'giaovien' : '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('Giáo viên Toán 10');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (setupRequired) {
        if (password !== confirmPassword) {
          throw new Error('Mật khẩu xác nhận chưa khớp.');
        }
        const { user } = await authApi.setupTeacher({
          username: username.trim(),
          password,
          fullName: fullName.trim() || 'Giáo viên Toán 10',
        });
        onAuthenticated(user);
      } else {
        const { user } = await authApi.login(username.trim(), password);
        onAuthenticated(user);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg shadow-slate-200/60">
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
            {setupRequired ? <ShieldCheck className="w-6 h-6" /> : <GraduationCap className="w-6 h-6" />}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Ôn tập Cuối Học kì I – Toán 10
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            {setupRequired
              ? 'Thiết lập tài khoản Giáo viên quản trị lần đầu'
              : 'Đăng nhập bằng tài khoản cá nhân để luyện tập & lưu điểm riêng tư'}
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {setupRequired && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Họ và tên giáo viên
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="VD: Cô Nguyễn Thị Vi"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tên đăng nhập
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={setupRequired ? 'giaovien' : 'Nhập tên đăng nhập...'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? 'text' : 'password'}
                required
                autoComplete={setupRequired ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={setupRequired ? 'Tối thiểu 6 ký tự...' : 'Nhập mật khẩu...'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-10 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                tabIndex={-1}
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {setupRequired && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Xác nhận mật khẩu
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm py-2.5 px-4 shadow-xs transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {loading
              ? 'Đang xử lý...'
              : setupRequired
                ? 'Khởi tạo tài khoản Giáo viên'
                : 'Đăng nhập'}
          </button>
        </form>

        {!setupRequired && (
          <p className="mt-5 text-center text-[11px] text-slate-400">
            Học sinh chưa có tài khoản? Liên hệ giáo viên bộ môn để được cấp tên đăng nhập &amp; mật khẩu riêng.
          </p>
        )}
      </div>
    </div>
  );
};
