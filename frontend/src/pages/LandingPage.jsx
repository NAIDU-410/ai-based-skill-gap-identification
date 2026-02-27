import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, CheckCircle, ArrowRight, ShieldCheck, Zap, FileText, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { resumeApi } from '../api/api';

const LandingPage = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleUpload = async () => {
        if (file) {
            try {
                // We'll navigate to processing and pass the file/promise
                navigate('/processing', { state: { file: file } });
            } catch (error) {
                console.error("Upload failed", error);
                alert("Failed to start analysis. Please try again.");
            }
        } else {
            fileInputRef.current?.click();
        }
    };

    const onFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            setFile(droppedFile);
        }
    };

    return (
        <div className="landing-container" style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '6rem 2rem',
            textAlign: 'center'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.6rem 1.2rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-glass)',
                    color: 'var(--primary)',
                    borderRadius: '100px',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    marginBottom: '2rem',
                    boxShadow: '0 0 20px var(--primary-glow)',
                    letterSpacing: '0.05em'
                }}>
                    <Sparkles size={16} /> AI BASED SKILL GAP IDENTIFICATION
                </div>

                <h1 style={{ fontSize: '5rem', marginBottom: '1.5rem', lineHeight: '1', fontWeight: 900 }}>
                    Unlock Your <br />
                    <span className="gradient-text">True Potential</span>
                </h1>

                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    maxWidth: '700px',
                    margin: '0 auto 4rem',
                    lineHeight: '1.6'
                }}>
                    Experience the future of hiring. Our AI platform maps your unique
                    DNA to <span style={{ color: 'white', fontWeight: 600 }}>10,000+ elite opportunities</span>.
                </p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '3rem',
                    marginBottom: '5rem',
                    flexWrap: 'wrap'
                }}>
                    {[
                        'AI-Powered Job Matching',
                        'Real-time Market Insights',
                        'Predictive Callback Logic',
                        '3D Skill Visualization'
                    ].map((text, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1rem', color: 'white', fontWeight: 500 }}>
                            <CheckCircle size={20} color="var(--primary)" /> {text}
                        </div>
                    ))}
                </div>

                <motion.div
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                    whileHover={{ scale: 1.01 }}
                    className="premium-card"
                    style={{
                        maxWidth: '550px',
                        margin: '0 auto',
                        padding: '4rem',
                        borderWidth: '2px',
                        borderStyle: isDragging ? 'dashed' : 'solid',
                        borderColor: isDragging ? 'var(--primary)' : 'var(--border-glass)',
                        background: isDragging
                            ? 'rgba(0, 102, 255, 0.05)'
                            : 'linear-gradient(135deg, #121214, #1a1a1e)',
                        cursor: 'pointer',
                        perspective: '1000px',
                        transition: 'var(--transition)'
                    }}
                    onClick={() => !file && fileInputRef.current?.click()}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={onFileChange}
                        style={{ display: 'none' }}
                        accept=".pdf,.docx"
                    />

                    <AnimatePresence mode="wait">
                        {!file ? (
                            <motion.div
                                key="upload-prompt"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '20px',
                                    background: 'var(--bg-deep)',
                                    border: '1px solid var(--border-glass)',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    margin: '0 auto 2rem',
                                    color: isDragging ? 'var(--secondary)' : 'var(--primary)',
                                    boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)',
                                    transition: 'var(--transition)'
                                }}>
                                    <Upload size={32} />
                                </div>
                                <h2 style={{ marginBottom: '0.75rem', fontSize: '2rem' }}>
                                    {isDragging ? 'Drop it here' : 'Drop Your Resume'}
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2.5rem' }}>
                                    Transform your career narrative in seconds. <br />
                                    <span style={{ fontSize: '0.85rem', opacity: 0.7 }}>Secure PDF, DOCX • AES-256 Encrypted</span>
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="file-selected"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                style={{ textAlign: 'center' }}
                            >
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '20px',
                                    background: 'var(--bg-deep)',
                                    border: '1px solid var(--primary)',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    margin: '0 auto 2rem',
                                    color: 'var(--secondary)',
                                    boxShadow: '0 0 20px var(--primary-glow)'
                                }}>
                                    <FileText size={40} />
                                </div>
                                <h2 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{file.name}</h2>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                                    {(file.size / 1024 / 1024).toFixed(2)} MB • Ready for Analysis
                                </p>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                    style={{
                                        color: 'var(--primary)',
                                        fontSize: '0.85rem',
                                        fontWeight: 700,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        margin: '0 auto 2.5rem'
                                    }}
                                >
                                    <X size={14} /> Remove and try another
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                        className="btn-primary"
                        style={{ width: '100%', padding: '1.25rem', fontSize: '1.1rem' }}
                        onClick={(e) => { e.stopPropagation(); handleUpload(); }}
                    >
                        {file ? 'Launch AI Analysis' : 'Browse Files'} <Zap size={20} fill="currentColor" />
                    </button>
                </motion.div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '3rem',
                    marginTop: '5rem',
                    padding: '3rem',
                    background: 'rgba(255, 255, 255, 0.02)',
                    borderRadius: '24px',
                    border: '1px solid var(--border-glass)'
                }}>
                    {[
                        { label: '500K+', sub: 'Jobs Indexed' },
                        { label: '88%', sub: 'Match Accuracy' },
                        { label: '2.5x', sub: 'Faster Hiring' }
                    ].map((stat, i) => (
                        <div key={i} style={{ textAlign: 'left' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', marginBottom: '0.25rem' }}>{stat.label}</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{stat.sub}</div>
                        </div>
                    ))}
                    <div style={{ height: '50px', width: '1px', background: 'var(--border-glass)' }} />
                    <div style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <ShieldCheck size={32} color="var(--primary)" />
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            <strong>Enterprise Privacy</strong><br />
                            GDPR Compliant Data Handling
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default LandingPage;
