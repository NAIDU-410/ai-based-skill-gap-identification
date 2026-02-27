import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Loader2, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import { resumeApi } from '../api/api';

const ProcessingPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const file = location.state?.file;
    const [step, setStep] = useState(0);

    const steps = [
        "Extracting core skills",
        "Identifying domain expertise",
        "Mapping career trajectory",
        "Detecting key achievements",
        "Analyzing market fit"
    ];

    useEffect(() => {
        if (!file) {
            navigate('/');
            return;
        }

        let isMounted = true;

        const processResume = async () => {
            try {
                // Simulate step progress while uploading
                const stepInterval = setInterval(() => {
                    setStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
                }, 500);

                const response = await resumeApi.upload(file);

                clearInterval(stepInterval);
                if (isMounted) {
                    setStep(steps.length - 1);
                    setTimeout(() => {
                        navigate('/recommendations', { state: { data: response.data } });
                    }, 800);
                }
            } catch (error) {
                console.error("Processing error", error);
                alert("An error occurred during processing.");
                navigate('/');
            }
        };

        processResume();

        return () => {
            isMounted = false;
        };
    }, [file, navigate, steps.length]);

    return (
        <div style={{
            height: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center'
        }}>
            <div style={{ position: 'relative', marginBottom: '4rem' }}>
                <div style={{
                    width: '140px',
                    height: '140px',
                    borderRadius: '30px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-glass)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: 'var(--shadow-3d), 0 0 30px var(--primary-glow)',
                    position: 'relative',
                    zIndex: 2,
                    transform: 'rotateX(20deg) rotateY(-10deg)'
                }} className="animate-float">
                    <Loader2 className="animate-spin" size={60} color="var(--primary)" />
                    <Cpu size={24} color="white" style={{ position: 'absolute', opacity: 0.5 }} />
                </div>
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            border: '2px solid var(--primary)',
                            borderRadius: '30px',
                            zIndex: 1
                        }}
                    />
                ))}
            </div>

            <h2 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 900 }}>
                Synthesizing <span className="gradient-text">Profile DNA</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.1rem' }}>Our AI engine is processing 10k+ data points for precision matching.</p>

            <div style={{ width: '450px', textAlign: 'left', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid var(--border-glass)' }}>
                {steps.map((text, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0.2 }}
                        animate={{ opacity: i <= step ? 1 : 0.2 }}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem',
                            borderBottom: i === steps.length - 1 ? 'none' : '1px solid var(--border-glass)'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            {i < step ? (
                                <CheckCircle2 size={20} color="var(--secondary)" />
                            ) : i === step ? (
                                <Loader2 size={20} className="animate-spin" color="var(--primary)" />
                            ) : (
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)' }} />
                            )}
                            <span style={{ fontWeight: i === step ? 700 : 500, color: 'white' }}>{text}</span>
                        </div>
                        <span style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            letterSpacing: '0.05em',
                            color: i < step ? 'var(--secondary)' : i === step ? 'var(--primary)' : 'var(--text-muted)'
                        }}>
                            {i < step ? 'SYNCED' : i === step ? 'PROCESSING' : 'QUEUE'}
                        </span>
                    </motion.div>
                ))}
            </div>

            <div style={{ marginTop: '5rem', width: '450px' }}>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden', padding: '2px' }}>
                    <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: `${(step + 1) * 20}%` }}
                        style={{
                            height: '100%',
                            background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                            borderRadius: '10px',
                            boxShadow: '0 0 10px var(--primary-glow)'
                        }}
                    />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.9rem', fontWeight: 700 }}>
                    <span style={{ color: 'var(--primary)' }}>{(step + 1) * 20}% OPTIMIZED</span>
                    <span style={{ color: 'var(--text-secondary)' }}>Processing Real-time Assets...</span>
                </div>
            </div>

            <div style={{ marginTop: '4rem', fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <ShieldCheck size={18} color="var(--secondary)" />
                <span>End-to-End Encryption Active • Privacy Guaranteed</span>
            </div>
        </div>
    );
};

export default ProcessingPage;
