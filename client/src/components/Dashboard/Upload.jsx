import { useState } from 'react';
import { Upload as UploadIcon, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Upload({ onFileSelect }) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onFileSelect(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`
                border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center text-center transition-all duration-300 h-96 
                ${isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-white/10 bg-white/5 hover:border-white/20'}
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
        >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(124,58,237,0.2)]">
                <FileText className="text-primary w-10 h-10" />
            </div>

            <h3 className="text-2xl font-bold mb-2">Upload your Resume</h3>
            <p className="text-gray-400 mb-8">Drag and drop your PDF here, or click to browse files.<br /><span className="text-xs uppercase tracking-wide opacity-70">Max Size: 5MB</span></p>

            <label className="relative cursor-pointer">
                <input type="file" className="hidden" accept=".pdf" onChange={handleChange} />
                <span className="px-8 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold shadow-lg shadow-primary/30 transition-all hover:shadow-primary/50">
                    Select File
                </span>
            </label>
        </motion.div>
    );
}
