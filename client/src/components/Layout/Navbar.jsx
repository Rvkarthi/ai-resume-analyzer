import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, LogOut, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white font-bold">
                            <Sparkles size={18} />
                        </div>
                        <span className="font-bold text-xl tracking-tight">ResumeAI</span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                <div className="hidden md:flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm">
                                    <span className="text-gray-400 mr-2">Credits:</span>
                                    <span className="text-primary font-bold">{user.credits}/2</span>
                                </div>
                                <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                                    <LayoutDashboard size={20} />
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                                >
                                    <LogOut size={20} />
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/auth"
                                className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-medium transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
