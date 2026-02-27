import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, RefreshCcw, ArrowLeft } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const navLinks = [
        { name: 'Roles', path: '/recommendations' },
        { name: 'Jobs', path: '/jobs' },
        { name: 'Report', path: '/report/1' },
    ];

    const isHome = location.pathname === '/';

    return (
        <nav className="glass" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            borderBottom: '1px solid var(--border-glass)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                {!isHome && (
                    <button
                        onClick={() => navigate(-1)}
                        className="btn-secondary"
                        style={{
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.8rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            borderRadius: '8px'
                        }}
                    >
                        <ArrowLeft size={16} /> Back
                    </button>
                )}
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        color: 'white',
                        padding: '0.5rem',
                        borderRadius: '10px',
                        display: 'flex',
                        boxShadow: '0 0 15px var(--primary-glow)'
                    }}>
                        <Activity size={24} />
                    </div>
                    <span className="font-heading" style={{ fontSize: '1.6rem', color: 'white', fontWeight: 900, letterSpacing: '-0.03em' }}>
                        SKILL <span style={{ color: 'var(--primary)' }}>ALIGN</span>
                    </span>
                </Link>
            </div>

            <div style={{ display: 'flex', gap: '2.5rem' }}>
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        style={{
                            textDecoration: 'none',
                            color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-secondary)',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            transition: 'var(--transition)',
                            padding: '0.5rem 0'
                        }}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <button className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
                    <RefreshCcw size={16} /> New Resume
                </button>
                <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-glass)',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontWeight: '800',
                    fontSize: '0.9rem',
                    boxShadow: 'var(--shadow-3d)'
                }}>
                    JS
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
