import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function AdminLogin() {
  const { login, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const [otpStep, setOtpStep] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const res = await login(values);
      if (res.requiresOtp) {
        setPendingEmail(values.email);
        setOtpStep(true);
        toast.success('Verification code sent to your email');
      } else {
        toast.success('Welcome back, Ruchit');
        navigate('/admin');
      }
    } catch (err) { toast.error(err.message); } finally { setSubmitting(false); }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await verifyOtp({ email: pendingEmail, otp });
      toast.success('Verified');
      navigate('/admin');
    } catch (err) { toast.error(err.message); } finally { setSubmitting(false); }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface border border-border rounded-2xl shadow-soft p-8">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> Protected CMS
          </span>
          <h1 className="text-2xl font-bold mt-3 text-text">Admin Sign In</h1>
          <p className="text-sm text-muted mt-1">Manage your 3D portfolio, projects, and resumes.</p>
        </div>
        {!otpStep ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="email" {...register('email')} placeholder="ruchitsolanki08@gmail.com" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border bg-bg text-sm" />
              </div>
              {errors.email && <p className="text-xs text-error mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="password" {...register('password')} placeholder="••••••••" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border bg-bg text-sm" />
              </div>
              {errors.password && <p className="text-xs text-error mt-1">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={submitting} className="w-full py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:brightness-95 disabled:opacity-50">
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <p className="text-sm text-muted">Enter the 6-digit code sent to <strong className="text-text">{pendingEmail}</strong>.</p>
            <input type="text" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" className="w-full text-center tracking-[0.5em] text-lg font-semibold py-2.5 rounded-xl border border-border bg-bg" required />
            <button type="submit" disabled={submitting} className="w-full py-2.5 rounded-xl bg-primary text-white font-medium text-sm">{submitting ? 'Verifying...' : 'Verify OTP'}</button>
          </form>
        )}
      </div>
    </div>
  );
}
