import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Wand2 } from 'lucide-react';

export default function Results({ data }) {
    const { score, mistakes } = data;

    return (
        <div className="space-y-8 pb-20">
            {/* Score Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 rounded-3xl text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500" />

                <h2 className="text-2xl font-bold mb-6">Your ATS Score</h2>

                <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                    {/* SVG Circle Gauge */}
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="96" cy="96" r="88" className="text-white/10" strokeWidth="12" fill="none" stroke="currentColor" />
                        <motion.circle
                            cx="96" cy="96" r="88"
                            className="text-primary"
                            strokeWidth="12"
                            fill="none"
                            stroke="currentColor"
                            strokeDasharray="553"
                            strokeDashoffset="553"
                            animate={{ strokeDashoffset: 553 - (553 * score) / 100 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-5xl font-bold">{score}%</span>
                        <span className="text-sm text-primary uppercase tracking-wider font-bold mt-1">
                            {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work'}
                        </span>
                    </div>
                </div>

                <div className="max-w-md mx-auto bg-white/5 rounded-xl p-4 border border-white/10 flex items-center gap-3">
                    <Wand2 className="text-primary shrink-0" size={20} />
                    <p className="text-sm text-gray-300 italic">"Strong alignment detected, but keyword optimization could boost visibility."</p>
                </div>
            </motion.div>

            {/* Mistakes/Improvements */}
            <div className="grid gap-4">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Mistakes & Improvements</h3>
                    <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded border border-red-500/20">{mistakes.length} ISSUES FOUND</span>
                </div>

                {mistakes.map((mistake, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 rounded-2xl border-l-4 border-l-red-500 hover:bg-white/5 transition-colors group"
                    >
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-red-500/10 rounded-lg text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                                <AlertCircle size={24} />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg mb-1">{mistake.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{mistake.description}</p>
                                <button className="mt-4 text-xs font-bold text-primary flex items-center hover:text-white transition-colors">
                                    VIEW SUGGESTIONS <ArrowRight size={14} className="ml-1" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Auto Fix */}
            <div className="glass-card p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 border-primary/20 bg-primary/5">
                <div>
                    <h3 className="text-xl font-bold mb-2">Ready for a perfect 100?</h3>
                    <p className="text-gray-400 text-sm">Let our AI rewrite these sections using high-impact industry terms automatically.</p>
                </div>
                <button className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center whitespace-nowrap">
                    <Wand2 className="mr-2" size={18} /> Auto-Fix Resume
                </button>
            </div>
        </div>
    );
}
