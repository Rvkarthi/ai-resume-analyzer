import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Upload as UploadIcon, Activity, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Upload from '../components/Dashboard/Upload';
import Results from '../components/Dashboard/Results';
import { toast } from 'sonner';

export default function Dashboard() {
    const { user, refreshUser, api } = useAuth();
    const [step, setStep] = useState('upload'); // upload, analyzing, results
    const [results, setResults] = useState(null);

    const handleFileSelect = async (file) => {
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size exceeds 5MB');
            return;
        }

        if (user.credits <= 0) {
            toast.error('You have used all your daily credits.');
            return;
        }

        setStep('analyzing');

        try {
            const formData = new FormData();
            formData.append('resume', file);

            const res = await api.post('/analyze', formData);

            setResults(res.data);
            await refreshUser();
            setStep('results');
            toast.success('Analysis Complete!');

        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.msg || 'Analysis failed');
            setStep('upload');
        }
    };

    return (
        <div className="min-h-screen pt-24 px-4 pb-10 bg-background text-white">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">Welcome back{user ? `, ${user.email.split('@')[0]}` : ''}!</h1>
                        <p className="text-gray-400">Optimize your resume for ATS scanners and increase your interview chances.</p>
                    </div>

                    {step === 'results' && (
                        <button
                            onClick={() => { setStep('upload'); setResults(null); }}
                            className="text-sm font-medium text-primary hover:underline"
                        >
                            Analyze Another Resume
                        </button>
                    )}
                </div>

                {/* Workflow Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                    {[
                        { id: 'upload', label: '1. Upload PDF', icon: UploadIcon, desc: 'Upload your professional resume scan' },
                        { id: 'analyzing', label: '2. AI Analysis', icon: Activity, desc: 'Our AI extracts skills and gaps' },
                        { id: 'results', label: '3. Get Results', icon: CheckCircle2, desc: 'Download ATS score & tips' }
                    ].map((s, i) => {
                        const isActive = step === s.id;
                        const isPast = (step === 'analyzing' && i === 0) || (step === 'results' && i < 2);

                        return (
                            <div key={i} className={`p-4 rounded-xl border transition-all ${isActive || isPast ? 'bg-white/5 border-primary/50' : 'bg-transparent border-white/5 opacity-50'}`}>
                                <div className="flex items-center gap-3 mb-1">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isActive || isPast ? 'bg-primary text-white' : 'bg-white/10 text-gray-400'}`}>
                                        <s.icon size={16} />
                                    </div>
                                    <span className={`font-bold ${isActive || isPast ? 'text-white' : 'text-gray-400'}`}>{s.label}</span>
                                </div>
                                <p className="text-xs text-gray-500 pl-11">{s.desc}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Main Content Area */}
                <div className="min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {step === 'upload' && (
                            <motion.div
                                key="upload"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                <Upload onFileSelect={handleFileSelect} />
                            </motion.div>
                        )}

                        {step === 'analyzing' && (
                            <motion.div
                                key="analyzing"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center h-96 text-center"
                            >
                                <div className="relative w-24 h-24 mb-8">
                                    <div className="absolute inset-0 border-4 border-white/10 rounded-full" />
                                    <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin" />
                                    <Activity className="absolute inset-0 m-auto text-primary" size={32} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Analyzing your Resume...</h3>
                                <p className="text-gray-400 max-w-sm mx-auto">Our AI is scanning for ATS compatibility, keyword matches, and formatting issues.</p>
                            </motion.div>
                        )}

                        {step === 'results' && results && (
                            <motion.div
                                key="results"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Results data={results} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
