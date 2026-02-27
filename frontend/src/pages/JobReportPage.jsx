import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { AlertTriangle, Lightbulb, PieChart, ShieldCheck, ArrowRight, LineChart, Target, Zap, BookOpen, PlayCircle, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const JobReportPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Grab the dynamic job data passed from JobBoardPage
    const job = location.state?.job || {
        company: "ACME CORP",
        title: "Senior Product Manager",
        location: "San Francisco, CA",
        salary: "$140,000 – $165,000",
        type: "Hybrid",
        applyUrl: "https://example.com/apply"
    };

    const [showAnalysis, setShowAnalysis] = useState(false);
    const [applyStatus, setApplyStatus] = useState('idle'); // 'idle' | 'applying' | 'applied'

    const handleApply = () => {
        if (applyStatus !== 'idle') return;

        setApplyStatus('applying');

        // Open window immediately to bypass popup blockers!
        const applyWindow = window.open('about:blank', '_blank');

        // Simulate network request for 1-click apply API
        setTimeout(() => {
            setApplyStatus('applied');
            if (applyWindow && job.applyUrl) {
                applyWindow.location.href = job.applyUrl;
            } else if (job.applyUrl) { // Fallback if blocked
                window.location.href = job.applyUrl;
            }
        }, 1500);
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: showAnalysis ? '1fr 1fr' : '1fr',
            height: 'calc(100vh - 73px)',
            overflow: 'hidden',
            transition: 'grid-template-columns 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            background: 'var(--bg-deep)'
        }}>
            {/* Left Panel: Job Details */}
            <section style={{
                padding: '4rem',
                overflowY: 'auto',
                borderRight: showAnalysis ? '1px solid var(--border-glass)' : 'none',
                background: 'var(--bg-card)',
                maxWidth: showAnalysis ? '100%' : '900px',
                margin: showAnalysis ? '0' : '0 auto',
                boxShadow: showAnalysis ? 'none' : '0 0 50px rgba(0,0,0,0.5)'
            }}>
                <div style={{ marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '0.1em' }}>{job.company.toUpperCase()}</span>
                        <div style={{ height: '1px', width: '40px', background: 'var(--border-glass)' }} />
                    </div>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '0.5rem', fontWeight: 900, lineHeight: 1 }}>{job.title}</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{job.location} • {job.type} • <span style={{ color: 'white' }}>{job.salary} / year</span></p>
                </div>

                <div style={{ marginBottom: '3rem', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid var(--border-glass)' }}>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'white' }}>Executive Summary</h4>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        We're seeking a Strategic Product Manager to lead our core product platform. You'll be responsible for defining the product vision, working with engineering and design to execute, and collaborating with sales, marketing, and customer success to ensure product-market fit.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Target size={18} /> Responsibilities
                        </h4>
                        <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '1.2rem', fontSize: '0.95rem' }}>
                            <li style={{ marginBottom: '0.75rem' }}>Drive quarterly strategic planning cross-functionally</li>
                            <li style={{ marginBottom: '0.75rem' }}>Lead product vision and roadmap for core platform</li>
                            <li style={{ marginBottom: '0.75rem' }}>Partner with engineering on technical architecture</li>
                            <li style={{ marginBottom: '0.75rem' }}>Own OKRs and metrics for product area</li>
                            <li>Hire and mentor junior PMs as the team scales</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Zap size={18} /> Requirements
                        </h4>
                        <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '1.2rem', fontSize: '0.95rem' }}>
                            <li style={{ marginBottom: '0.75rem' }}>5-8 years of product management experience</li>
                            <li style={{ marginBottom: '0.75rem' }}>Track record at B2B SaaS companies</li>
                            <li style={{ marginBottom: '0.75rem' }}>Experience working with engineering & design</li>
                            <li>Strong data literacy — SQL and advanced BI</li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    marginTop: '4rem',
                    padding: '3rem 0 0',
                    borderTop: '1px solid var(--border-glass)',
                    display: 'flex',
                    gap: '1.5rem'
                }}>
                    <button
                        onClick={() => setShowAnalysis(!showAnalysis)}
                        className="btn-primary"
                        style={{
                            flex: 1.5,
                            fontSize: '1.1rem',
                            padding: '1.1rem'
                        }}
                    >
                        {showAnalysis ? 'Hide Analysis Panel' : 'Compute Alignment Analysis'} <LineChart size={20} />
                    </button>
                    <button
                        className={applyStatus === 'applied' ? "" : "btn-secondary"}
                        style={{
                            flex: 1,
                            padding: '1.1rem',
                            fontSize: '1.1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.3s ease',
                            background: applyStatus === 'applied' ? 'rgba(34, 197, 94, 0.1)' : undefined,
                            color: applyStatus === 'applied' ? '#22c55e' : undefined,
                            border: applyStatus === 'applied' ? '1px solid rgba(34, 197, 94, 0.5)' : undefined,
                            borderRadius: '12px',
                            cursor: applyStatus === 'applied' ? 'default' : 'pointer',
                        }}
                        onClick={handleApply}
                        disabled={applyStatus !== 'idle'}
                    >
                        {applyStatus === 'idle' && <>1-Click Apply ⚡</>}
                        {applyStatus === 'applying' && (
                            <>
                                <Loader2 size={20} className="spin" /> Sending Profile...
                            </>
                        )}
                        {applyStatus === 'applied' && (
                            <>
                                <CheckCircle2 size={20} /> Application Sent!
                            </>
                        )}
                    </button>
                </div>
            </section>

            {/* Right Panel: Intelligence Analysis */}
            <AnimatePresence>
                {showAnalysis && (
                    <motion.section
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{ padding: '4rem', overflowY: 'auto', background: 'var(--bg-deep)' }}
                    >
                        <div className="premium-card" style={{ padding: '3rem', marginBottom: '3rem', background: 'linear-gradient(145deg, #121214, #050505)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1e40af', letterSpacing: '0.1em', textTransform: 'lowercase' }}>your alignment analysis</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', textShadow: '0 0 20px var(--primary-glow)' }}>88%</div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 900, letterSpacing: '0.05em' }}>PEAK ALIGNMENT</div>
                                    </div>
                                    <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(0, 102, 255, 0.1)', border: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        <PieChart size={28} color="var(--primary)" />
                                    </div>
                                </div>
                            </div>

                            <div style={{ height: '380px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '3rem', position: 'relative' }}>
                                {/* Central Global Score */}
                                <div style={{ position: 'absolute', textAlign: 'center', zIndex: 10 }}>
                                    <div style={{ fontSize: '3rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>88<span style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>%</span></div>
                                    <div style={{ fontSize: '0.65rem', fontWeight: 900, color: 'var(--text-muted)', letterSpacing: '0.1em', marginTop: '0.25rem' }}>TOTAL MATCH</div>
                                </div>

                                <svg width="340" height="340" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                                    {/* Definitions for gradients */}
                                    <defs>
                                        <linearGradient id="grad-tech" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#0066FF" />
                                            <stop offset="100%" stopColor="#00CCFF" />
                                        </linearGradient>
                                        <linearGradient id="grad-strat" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#8B5CF6" />
                                            <stop offset="100%" stopColor="#D946EF" />
                                        </linearGradient>
                                        <linearGradient id="grad-exec" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#F97316" />
                                            <stop offset="100%" stopColor="#FACC15" />
                                        </linearGradient>
                                    </defs>

                                    {/* Background Rings (Required 100%) */}
                                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                                    <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                                    <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />

                                    {/* User Progress Rings */}
                                    {/* Technical - 92% */}
                                    <motion.circle
                                        cx="50" cy="50" r="40" fill="none"
                                        stroke="url(#grad-tech)" strokeWidth="7"
                                        strokeLinecap="round"
                                        strokeDasharray="251.2"
                                        initial={{ strokeDashoffset: 251.2 }}
                                        animate={{ strokeDashoffset: 251.2 * (1 - 0.92) }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        style={{ filter: 'drop-shadow(0 0 8px rgba(0,102,255,0.4))' }}
                                    />
                                    {/* Strategy - 65% */}
                                    <motion.circle
                                        cx="50" cy="50" r="32" fill="none"
                                        stroke="url(#grad-strat)" strokeWidth="7"
                                        strokeLinecap="round"
                                        strokeDasharray="201"
                                        initial={{ strokeDashoffset: 201 }}
                                        animate={{ strokeDashoffset: 201 * (1 - 0.65) }}
                                        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                                        style={{ filter: 'drop-shadow(0 0 8px rgba(139,92,246,0.4))' }}
                                    />
                                    {/* Execution - 88% */}
                                    <motion.circle
                                        cx="50" cy="50" r="24" fill="none"
                                        stroke="url(#grad-exec)" strokeWidth="7"
                                        strokeLinecap="round"
                                        strokeDasharray="150.7"
                                        initial={{ strokeDashoffset: 150.7 }}
                                        animate={{ strokeDashoffset: 150.7 * (1 - 0.88) }}
                                        transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                                        style={{ filter: 'drop-shadow(0 0 8px rgba(249,115,22,0.4))' }}
                                    />
                                </svg>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '2rem' }}>
                                {[
                                    { label: 'Technical', val: '92%', color: '#0066FF' },
                                    { label: 'Strategy', val: '65%', color: '#8B5CF6' },
                                    { label: 'Execution', val: '88%', color: '#F97316' }
                                ].map((stat, idx) => (
                                    <div key={idx} style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                                        <div style={{ fontSize: '0.6rem', fontWeight: 900, color: 'var(--text-muted)', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>{stat.label.toUpperCase()}</div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: stat.color }}>{stat.val}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '3rem' }}>
                            <h5 style={{ fontSize: '0.9rem', fontWeight: 900, color: '#f87171', letterSpacing: '0.1em', marginBottom: '2rem' }}>MISSING CRITICAL SKILLS</h5>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {[
                                    { skill: 'Strategic Hiring', relevance: '72%', desc: 'Missing from your core profile DNA. Required for 72% of Director-track roles.' },
                                    { skill: 'Board Interaction', relevance: '30%', desc: 'A competitive differentiator. Not detected in your recent professional narrative.' }
                                ].map((s, i) => (
                                    <div key={i} style={{ padding: '1.75rem', background: 'rgba(239, 68, 68, 0.03)', borderRadius: '16px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                            <AlertTriangle size={18} color="#f87171" />
                                            <span style={{ fontWeight: 800, fontSize: '1rem', color: 'white' }}>{s.skill}</span>
                                            <div style={{ height: '4px', width: '40px', background: '#f87171', borderRadius: '2px', opacity: 0.5 }} />
                                        </div>
                                        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{s.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '4rem' }}>
                            <h5 style={{ fontSize: '0.9rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '0.1em', marginBottom: '2rem' }}>RECOMMENDED UPSKILLING</h5>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {[
                                    { title: 'Executive Presence: Board Interaction', provider: 'LinkedIn Learning', duration: '4h 20m', level: 'Advanced', url: 'https://www.linkedin.com/learning/' },
                                    { title: 'Strategic Hiring & Talent Acquisition', provider: 'GeeksforGeeks', duration: '8h 15m', level: 'Director Level', url: 'https://www.geeksforgeeks.org/' },
                                    { title: 'Mastering Product Vision & Roadmaps', provider: 'Coursera', duration: '15h 30m', level: 'Intermediate', url: 'https://www.coursera.org/' }
                                ].map((course, i) => (
                                    <motion.a
                                        key={i}
                                        href={course.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ x: 10, scale: 1.01 }}
                                        style={{
                                            padding: '1.5rem',
                                            background: 'rgba(255,255,255,0.02)',
                                            borderRadius: '20px',
                                            border: '1px solid var(--border-glass)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1.5rem',
                                            cursor: 'pointer',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(0, 102, 255, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                                            <PlayCircle size={24} color="var(--primary)" />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '0.4rem' }}>{course.title}</h4>
                                            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><BookOpen size={14} /> {course.provider}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={14} /> {course.duration}</span>
                                            </div>
                                        </div>
                                        <div style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', fontSize: '0.65rem', fontWeight: 900, color: 'var(--secondary)' }}>
                                            {course.level}
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.02, rotateY: -2 }}
                            className="premium-card"
                            style={{
                                padding: '2.5rem',
                                background: 'linear-gradient(135deg, var(--primary), #0044BB)',
                                color: 'white',
                                cursor: 'pointer',
                                boxShadow: '0 20px 40px rgba(0, 102, 255, 0.2)'
                            }}
                            onClick={() => navigate('/optimize', { state: { job } })}
                        >
                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ background: 'rgba(255, 255, 255, 0.2)', width: '70px', height: '70px', borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                                    <ShieldCheck size={40} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 900 }}>optimize resume</h4>
                                    <p style={{ opacity: 0.9, fontSize: '1rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                                        Synthesize missing skills into your narrative using AI-driven phrasing.
                                    </p>
                                    <button style={{ background: 'white', color: 'var(--primary)', padding: '0.8rem 1.8rem', borderRadius: '12px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                        REGENERATE RESUME <ArrowRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.section>
                )}
            </AnimatePresence>
        </div>
    );
};

export default JobReportPage;
