import { motion } from 'framer-motion';
import { MapPin, Briefcase, Building2, DollarSign, Filter, ChevronRight, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import apiClient from '../api/api';

const JobBoardPage = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await apiClient.get('/job');
                setJobs(response.data);
            } catch (error) {
                console.error("Failed to fetch jobs", error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', minHeight: 'calc(100vh - 73px)' }}>
            {/* Filters */}
            <aside className="glass" style={{ borderRight: '1px solid var(--border-glass)', padding: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
                    <Filter size={20} color="var(--primary)" />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Filters</h3>
                </div>

                <div style={{ marginBottom: '2.5rem' }}>
                    <h5 style={{ fontSize: '0.75rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>LOCATION</h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['Remote', 'San Francisco', 'New York', 'Austin'].map(loc => (
                            <label key={loc} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.95rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                <input type="checkbox" style={{ accentColor: 'var(--primary)' }} /> {loc}
                            </label>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: '2.5rem' }}>
                    <h5 style={{ fontSize: '0.75rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>EXPERIENCE</h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['Entry', 'Mid-Level', 'Senior', 'Leadership'].map(lv => (
                            <label key={lv} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.95rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                <input type="checkbox" style={{ accentColor: 'var(--primary)' }} /> {lv}
                            </label>
                        ))}
                    </div>
                </div>

                <button style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.05em' }}>RESET FILTERS</button>
            </aside>

            {/* Main Board */}
            <main style={{ padding: '4rem', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem' }}>
                    <div>
                        <h2 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>Job Matrix</h2>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', fontSize: '1.1rem' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 700 }}>247 matches</span> pinpointed for your profile.
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <select style={{
                            background: 'var(--bg-card)',
                            color: 'white',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border-glass)',
                            fontWeight: 600,
                            outline: 'none'
                        }}>
                            <option>Relevance</option>
                            <option>Salary: High to Low</option>
                        </select>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {jobs.map((job, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="premium-card"
                            style={{
                                padding: '2.5rem',
                                background: 'linear-gradient(135deg, #121214, #0d0d0f)',
                                position: 'relative'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                        <div style={{ background: 'var(--bg-deep)', padding: '0.4rem 0.8rem', borderRadius: '8px', border: '1px solid var(--border-glass)', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 800 }}>
                                            {job.company.toUpperCase()}
                                        </div>
                                        <div style={{ color: 'var(--secondary)', fontSize: '0.7rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Zap size={12} fill="currentColor" /> HIGH MATCH
                                        </div>
                                    </div>
                                    <h4 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', fontWeight: 800 }}>{job.title}</h4>

                                    <div style={{ display: 'flex', gap: '2.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}><MapPin size={16} /> {job.location}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}><Briefcase size={16} /> {job.exp}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}><Building2 size={16} /> {job.type}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}><DollarSign size={16} color="var(--primary)" /> <span style={{ color: 'white', fontWeight: 700 }}>{job.salary}</span></div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                        {job.skills.map(s => (
                                            <span key={s} style={{
                                                padding: '0.5rem 1rem',
                                                background: 'rgba(255,255,255,0.03)',
                                                border: '1px solid var(--border-glass)',
                                                borderRadius: '8px',
                                                fontSize: '0.8rem',
                                                fontWeight: 600,
                                                color: 'var(--text-secondary)'
                                            }}>{s}</span>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-end' }}>
                                    <button
                                        onClick={() => navigate(`/report/${job.id}`, { state: { job } })}
                                        className="btn-primary"
                                        style={{ padding: '1rem 2rem' }}
                                    >
                                        more details <ChevronRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default JobBoardPage;
