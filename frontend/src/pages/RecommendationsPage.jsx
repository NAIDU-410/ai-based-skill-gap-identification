import { motion } from 'framer-motion';
import { Search, ChevronRight, TrendingUp, Target, BarChart3 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useState } from 'react';

const RecommendationsPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const data = location.state?.data || {};
    const skills = data.skills || ['Python', 'FastAPI', 'React', 'Node.js', 'System Design'];
    const summary = data.summary || "Your profile is being analyzed for the best fit.";

    const roles = [
        {
            title: 'Full Stack Developer',
            match: 92,
            status: 'EXCELLENT FIT',
            reasoning: 'Your cross-functional engineering experience perfectly aligns with top-tier requirements. Our engine detected high-density keywords in full stack development and system architecture.',
            salary: '22-28%'
        },
        {
            title: 'Java Developer',
            match: 87,
            status: 'STRONG FIT',
            reasoning: 'Your experience with backend services and object-oriented programming maps strongly to Enterprise Java roles. High keyword hits on Spring Boot and microservices scaling.',
            salary: '18-24%'
        },
        {
            title: 'Frontend Dev',
            match: 81,
            status: 'GREAT FIT',
            reasoning: 'Strong alignment with UI/UX implementation and frontend frameworks. Your background shows a consistent track record of building responsive, user-centric web applications.',
            salary: '15-20%'
        },
        {
            title: 'Software Development Engineer 1 (SDE1)',
            match: 76,
            status: 'GOOD FIT',
            reasoning: 'Solid foundation in algorithms and data structures makes you a competitive candidate for entry-level Big Tech roles. Consider highlighting more production deployments.',
            salary: '10-15%'
        },
        {
            title: 'Software Development Engineer 2 (SDE2)',
            match: 71,
            status: 'POSSIBLE FIT',
            reasoning: 'You have the necessary baseline skills, but lack some keywords around distributed systems and large-scale cloud architecture required for mid-level Big Tech tiers.',
            salary: '25-30%'
        },
    ];

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRole, setSelectedRole] = useState(roles[0]);

    const filteredRoles = roles.filter(role =>
        role.title.toLowerCase().includes(searchQuery.toLowerCase())
    );


    return (
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', height: 'calc(100vh - 73px)' }}>
            {/* Sidebar */}
            <aside className="glass" style={{
                borderRight: '1px solid var(--border-glass)',
                padding: '2.5rem 1.5rem',
                overflowY: 'auto'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    <Target size={18} color="var(--primary)" />
                    <h4 style={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.05em' }}>PREDICTED ROLES</h4>
                </div>

                <div style={{ position: 'relative', marginBottom: '2rem' }}>
                    <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search roles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            background: 'rgba(255, 255, 255, 0.03)',
                            padding: '0.75rem 1rem 0.75rem 2.8rem',
                            borderRadius: '12px',
                            border: '1px solid var(--border-glass)',
                            fontSize: '0.9rem',
                            color: 'white',
                            outline: 'none'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {filteredRoles.map((role, i) => {
                        const isSelected = selectedRole.title === role.title;
                        return (
                            <motion.div
                                key={i}
                                onClick={() => setSelectedRole(role)}
                                whileHover={{ x: 6, scale: 1.02 }}
                                style={{
                                    padding: '1.25rem',
                                    borderRadius: '16px',
                                    background: isSelected ? 'var(--bg-card)' : 'transparent',
                                    border: isSelected ? '1px solid var(--primary)' : '1px solid transparent',
                                    color: 'white',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    boxShadow: isSelected ? '0 10px 30px -5px rgba(0, 102, 255, 0.3)' : 'none',
                                    transition: 'var(--transition)'
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>{role.title}</div>
                                    <div style={{ fontSize: '0.7rem', color: isSelected ? 'var(--primary)' : 'var(--text-muted)', fontWeight: 800 }}>{role.status}</div>
                                </div>
                                <div style={{
                                    fontWeight: 800,
                                    fontSize: '0.9rem',
                                    color: isSelected ? 'white' : 'var(--primary)'
                                }}>{role.match}%</div>
                            </motion.div>
                        );
                    })}
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ padding: '4rem', maxWidth: '1100px', overflowY: 'auto' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.98, rotateX: 2 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ duration: 0.5 }}
                    className="premium-card"
                    style={{ padding: '4rem', background: 'linear-gradient(145deg, #121214, #0a0a0c)' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3.5rem' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: 900, color: 'var(--secondary)', letterSpacing: '0.1em' }}>PRECISION MATCH #1</span>
                                <div style={{ height: '1px', flex: 1, background: 'linear-gradient(90deg, var(--secondary), transparent)' }} />
                            </div>
                            <h2 style={{ fontSize: '3.5rem', lineHeight: '1', fontWeight: 900, transition: '0.3s' }}>
                                {selectedRole.title}
                            </h2>
                        </div>
                        <div style={{ textAlign: 'center', position: 'relative' }}>
                            <svg width="120" height="120" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 0 10px var(--primary-glow))' }}>
                                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                                <motion.circle
                                    key={selectedRole.title} // Re-animate on change
                                    cx="50" cy="50" r="45"
                                    fill="none"
                                    stroke="var(--primary)"
                                    strokeWidth="8"
                                    strokeDasharray="283"
                                    initial={{ strokeDashoffset: 283 }}
                                    animate={{ strokeDashoffset: 283 - (283 * (selectedRole.match / 100)) }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                                <text x="50" y="55" fontSize="22" fontWeight="900" fill="white" textAnchor="middle">{selectedRole.match}%</text>
                            </svg>
                            <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', fontWeight: 800, color: 'var(--secondary)', letterSpacing: '0.05em' }}>
                                {selectedRole.status}
                            </div>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '2.5rem', marginBottom: '3.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
                            <BarChart3 size={18} color="var(--primary)" />
                            <h5 style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>MATCH REASONING</h5>
                        </div>
                        <motion.p
                            key={`reasoning-${selectedRole.title}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: '1.7' }}
                        >
                            {selectedRole.reasoning.split(' ').map((word, i) => {
                                // Highlight specific keywords based on role
                                const highlights = ['full stack', 'architecture', 'backend', 'object-oriented', 'UI/UX', 'algorithms', 'distributed systems'];
                                const isHighlight = highlights.some(h => word.toLowerCase().includes(h.split(' ')[0]));
                                return (
                                    <span key={i} style={{ color: isHighlight ? 'white' : 'inherit', fontWeight: isHighlight ? 600 : 'normal' }}>
                                        {word}{' '}
                                    </span>
                                )
                            })}
                        </motion.p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
                        {skills.slice(0, 8).map((tag, i) => (
                            <span key={i} style={{
                                padding: '0.6rem 1.25rem',
                                background: 'rgba(0, 102, 255, 0.05)',
                                border: '1px solid var(--border-glass)',
                                borderRadius: '10px',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                color: 'white'
                            }}>{tag}</span>
                        ))}
                    </div>

                    <button
                        className="btn-primary"
                        style={{ width: '100%', padding: '1.5rem', fontSize: '1.2rem' }}
                        onClick={() => navigate('/jobs')}
                    >
                        Explore Open Positions <ChevronRight size={24} />
                    </button>
                </motion.div>

                <div style={{
                    marginTop: '2.5rem',
                    padding: '1.75rem',
                    background: 'rgba(0, 102, 255, 0.03)',
                    borderRadius: '20px',
                    border: '1px solid var(--border-glass)',
                    display: 'flex',
                    gap: '1.5rem',
                    alignItems: 'center'
                }}>
                    <div style={{ background: 'var(--primary)', color: 'white', padding: '0.6rem', borderRadius: '12px', boxShadow: '0 0 15px var(--primary-glow)' }}>
                        <TrendingUp size={20} />
                    </div>
                    <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        <strong style={{ color: 'white' }}>Actionable Insight:</strong> Transitioning to a {selectedRole.title} role in this sector typically yields a <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>{selectedRole.salary} salary increase</span> based on your current trajectory.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default RecommendationsPage;
