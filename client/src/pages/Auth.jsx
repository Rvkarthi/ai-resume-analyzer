import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(formData.email, formData.password);
                toast.success('Welcome back!');
            } else {
                await signup(formData.email, formData.password);
                toast.success('Account created successfully!');
            }
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.msg || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen pt-16 flex items-center justify-center relative overscroll-none">
            {/* Background */}
            <div className="absolute inset-0 bg-background overflow-hidden">
                <div className="absolute top-[20%] right-[30%] w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
            </div>

            <div className="flex w-full max-w-5xl mx-auto z-10 p-6 md:p-0">
                {/* Left Side (Marketing) - Hidden on Mobile */}
                <div className="hidden md:flex md:w-1/2 flex-col justify-center p-10">
                    <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-medium w-fit mb-6">
                        <span className="text-primary mr-2">✨</span> NEW: GPT-4o POWERED ANALYSIS
                    </div>
                    <h1 className="text-5xl font-bold leading-tight mb-6">
                        Optimize Your Resume for <span className="text-primary">ATS</span> with AI
                    </h1>
                    <p className="text-gray-400 mb-8 max-w-sm">
                        Join 50,000+ job seekers landing more interviews. Our AI-driven engine provides real-time feedback.
                    </p>

                    <div className="space-y-4">
                        {['Get 2 free scan credits every single day', '99.8% Accuracy on top ATS systems', 'Industry-specific keyword generation'].map((item, i) => (
                            <div key={i} className="flex items-center space-x-3 text-sm font-medium glass-card p-3 rounded-lg w-fit">
                                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side (Form) */}
                <div className="w-full md:w-1/2 flex items-center justify-center p-4">
                    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
                        <h2 className="text-2xl font-bold mb-2">
                            {isLogin ? 'Welcome Back' : 'Create an Account'}
                        </h2>
                        <p className="text-gray-400 mb-8 text-sm">
                            {isLogin ? 'Enter your details to access your dashboard' : 'Start optimizing your resume today'}
                        </p>

                        <div className="flex bg-white/5 p-1 rounded-lg mb-6">
                            <button
                                onClick={() => setIsLogin(true)}
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isLogin ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => setIsLogin(false)}
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isLogin ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                            >
                                Register
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 px-4 bg-primary hover:bg-primary-hover text-white rounded-lg font-semibold shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.5)] transition-all transform active:scale-[0.98]"
                            >
                                {isLogin ? 'Sign In' : 'Sign Up'}
                            </button>
                        </form>

                        <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5 text-primary text-xs font-bold">i</div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Free plan includes <span className="text-white font-medium">2 daily AI credits</span>. Credits reset every 24 hours at 12:00 AM UTC.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
