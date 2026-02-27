import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Sparkles, Download, Check, FileText, Send, Loader2, CheckCircle2, ShieldAlert, ArrowLeft, Zap, Cpu, Info, FileDown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

const ResumeOptimizationPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Grab the dynamic job data passed from JobReportPage
    const job = location.state?.job || {
        company: "ACME CORP",
        title: "Senior Product Manager",
        location: "San Francisco, CA",
        salary: "$140,000 – $165,000",
        type: "Hybrid",
        applyUrl: "https://example.com/apply"
    };

    const [stage, setStage] = useState('review'); // review | generating | finished
    const [regenStep, setRegenStep] = useState(0);
    const [isDownloading, setIsDownloading] = useState(false);
    const [applyStatus, setApplyStatus] = useState('idle'); // 'idle' | 'applying' | 'applied'

    const handleApply = () => {
        if (applyStatus !== 'idle') return;

        setApplyStatus('applying');

        // Open window immediately to bypass popup blockers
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

    const handleDownload = async (format = 'pdf') => {
        setIsDownloading(true);

        try {
            if (format === 'pdf') {
                const doc = new jsPDF();

                // Header
                doc.setFont("helvetica", "bold");
                doc.setFontSize(22);
                doc.setTextColor(0, 102, 255);
                doc.text("SKILL ALIGN - OPTIMIZED RESUME", 20, 20);

                // Summary
                doc.setFontSize(14);
                doc.setTextColor(40, 40, 40);
                doc.text("EXECUTIVE SUMMARY", 20, 40);

                doc.setFont("helvetica", "normal");
                doc.setFontSize(11);
                doc.setTextColor(80, 80, 80);
                const summary = "Strategic Product Leader with 8+ years of high-scale growth experience. Synthesized PM team from inception to 5 members, established enterprise-grade interview protocols and directly managed Board-level stakeholders.";
                const splitSummary = doc.splitTextToSize(summary, 170);
                doc.text(splitSummary, 20, 48);

                // Experience
                doc.setFont("helvetica", "bold");
                doc.setFontSize(14);
                doc.setTextColor(40, 40, 40);
                doc.text("PROFESSIONAL EXPERIENCE", 20, 75);

                doc.setFontSize(12);
                doc.text("Senior Product Manager | HighTech Corp", 20, 85);

                doc.setFont("helvetica", "normal");
                doc.setTextColor(0, 102, 255);
                doc.text("2019 - Present", 160, 85);

                doc.setFontSize(11);
                doc.setTextColor(80, 80, 80);
                doc.text("• Orchestrated strategic hiring frameworks, scaling the PM team by 150%.", 25, 95);
                doc.text("• Led Board Interaction sessions, translating roadmap into commercial outcomes.", 25, 103);
                doc.text("• Defined core product strategy for $50M+ ARR platform.", 25, 111);

                doc.save('SkillAlign_Optimized_Resume.pdf');
            } else if (format === 'docx') {
                const doc = new Document({
                    sections: [{
                        properties: {},
                        children: [
                            new Paragraph({
                                text: "SKILL ALIGN - OPTIMIZED RESUME",
                                heading: HeadingLevel.HEADING_1,
                            }),
                            new Paragraph({
                                text: "EXECUTIVE SUMMARY",
                                heading: HeadingLevel.HEADING_2,
                            }),
                            new Paragraph({
                                children: [
                                    new TextRun("Strategic Product Leader with 8+ years of high-scale growth experience. Synthesized PM team from inception to 5 members, established enterprise-grade interview protocols and directly managed Board-level stakeholders."),
                                ],
                            }),
                            new Paragraph({ text: "" }),
                            new Paragraph({
                                text: "PROFESSIONAL EXPERIENCE",
                                heading: HeadingLevel.HEADING_2,
                            }),
                            new Paragraph({
                                children: [
                                    new TextRun({ text: "Senior Product Manager | HighTech Corp", bold: true }),
                                    new TextRun({ text: "\t\t\t\t\t2019 - Present", color: "0066FF" }),
                                ],
                            }),
                            new Paragraph({
                                text: "• Orchestrated strategic hiring frameworks, scaling the PM team by 150%.",
                                bullet: { level: 0 }
                            }),
                            new Paragraph({
                                text: "• Led Board Interaction sessions, translating roadmap into commercial outcomes.",
                                bullet: { level: 0 }
                            }),
                            new Paragraph({
                                text: "• Defined core product strategy for $50M+ ARR platform.",
                                bullet: { level: 0 }
                            }),
                        ],
                    }],
                });

                const blob = await Packer.toBlob(doc);
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "SkillAlign_Optimized_Resume.docx";
                link.click();
                window.URL.revokeObjectURL(url);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsDownloading(false);
        }
    };

    const regenSteps = [
        { label: "Analyzing current content", status: "COMPLETED" },
        { label: "Restructuring skills section", status: "COMPLETED" },
        { label: "Applying market insights", status: "IN PROGRESS" },
        { label: "Generating updated preview", status: "PENDING" }
    ];

    useEffect(() => {
        if (stage === 'generating') {
            const timer = setInterval(() => {
                setRegenStep(prev => {
                    if (prev < regenSteps.length - 1) return prev + 1;
                    clearInterval(timer);
                    setTimeout(() => setStage('finished'), 1000);
                    return prev;
                });
            }, 1500);
            return () => clearInterval(timer);
        }
    }, [stage]);

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem' }}>
            <AnimatePresence mode="wait">
                {stage === 'review' && (
                    <motion.div
                        key="review"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                            <div style={{
                                display: 'inline-flex',
                                padding: '0.4rem 1rem',
                                background: 'rgba(0, 102, 255, 0.1)',
                                color: 'var(--primary)',
                                border: '1px solid var(--border-glass)',
                                borderRadius: '100px',
                                fontSize: '0.75rem',
                                fontWeight: 800,
                                marginBottom: '1.5rem',
                                letterSpacing: '0.05em'
                            }}>
                                ✦ Premium Feature
                            </div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 900, textTransform: 'capitalize' }}>optimize your resume for this role</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Review AI suggestions and confirm your expertise before we generate your updated resume.</p>
                        </div>

                        <div className="premium-card" style={{ padding: '2.5rem', marginBottom: '3rem', background: 'linear-gradient(135deg, #121214, #0a0a0c)', border: '1px solid var(--border-glass)' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                                <div>
                                    <h5 style={{ fontSize: '0.7rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '1.25rem', letterSpacing: '0.1em' }}>BEFORE</h5>
                                    <div style={{
                                        padding: '1.5rem',
                                        background: 'rgba(255,255,255,0.02)',
                                        borderRadius: '12px',
                                        fontSize: '0.85rem',
                                        color: 'var(--text-secondary)',
                                        border: '1px solid var(--border-glass)',
                                        minHeight: '140px'
                                    }}>
                                        <p style={{ marginBottom: '0.75rem' }}>Product Leadership (3 yrs)</p>
                                        <p style={{ marginBottom: '0.75rem' }}>Led product team at Scale.io</p>
                                        <p style={{ marginBottom: '0.75rem' }}>Managed 5 engineers</p>
                                        <p>Shipped multiple product features.</p>
                                    </div>
                                </div>
                                <div>
                                    <h5 style={{ fontSize: '0.7rem', fontWeight: 900, color: 'var(--secondary)', marginBottom: '1.25rem', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        ✦ AFTER
                                    </h5>
                                    <div style={{
                                        padding: '1.5rem',
                                        background: 'rgba(0, 102, 255, 0.03)',
                                        borderRadius: '12px',
                                        fontSize: '0.85rem',
                                        color: 'white',
                                        border: '1px solid rgba(0, 102, 255, 0.2)',
                                        minHeight: '140px',
                                        lineHeight: '1.6'
                                    }}>
                                        <p><span style={{ color: 'var(--secondary)', fontWeight: 700 }}>Strategic Product Leadership</span> (3 yrs)</p>
                                        <p>Led <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>cross-functional product strategy</span> at Scale.io</p>
                                        <p>Managed team of <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>5 engineers</span>, drove launch of <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>3 major features</span>. Reduced feature release time by <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>40% through sprint optimization</span>.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '3rem' }}>
                            <h5 style={{ fontSize: '0.75rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>SUGGESTED ADDITIONS FOR THIS ROLE</h5>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { title: 'Hiring & Team Building', match: '72% of roles', desc: 'Built and scaled a 3-person PM team from 0 to 5 members in 18 months. Established PM competency framework and interview standardization process.' },
                                    { title: 'Board & Executive Visibility', match: '38% of roles', desc: 'Presented quarterly product roadmap to board of directors; led investor demos showcasing product value and growth metrics.' }
                                ].map((s, i) => (
                                    <div key={i} className="premium-card" style={{ padding: '1.5rem', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.01)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                                            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'white' }}>{s.title}</h4>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>{s.match}</span>
                                        </div>
                                        <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '3px solid var(--primary)' }}>
                                            <div style={{ fontSize: '0.65rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>SUGGESTED LANGUAGE:</div>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>"{s.desc}"</p>
                                        </div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                            <input type="checkbox" style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} defaultChecked={i === 0} />
                                            <span>I have this experience — add it to my resume</span>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{
                            padding: '1.25rem',
                            background: 'rgba(5, 150, 105, 0.05)',
                            borderRadius: '12px',
                            border: '1px solid rgba(5, 150, 105, 0.2)',
                            display: 'flex',
                            gap: '1rem',
                            marginBottom: '3rem',
                            alignItems: 'center'
                        }}>
                            <ShieldAlert size={20} color="#10b981" />
                            <div style={{ fontSize: '0.8rem', color: '#10b981', lineHeight: '1.5' }}>
                                <strong style={{ color: 'white' }}>Ethical AI Gate:</strong> We never add false or fabricated skills. All suggestions are based on language patterns from your existing resume. Only check items you genuinely have experience in.
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <button
                                onClick={() => navigate(-1)}
                                className="btn-secondary"
                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}
                            >
                                <ArrowLeft size={18} /> Back
                            </button>
                            <button
                                className="btn-primary"
                                style={{ padding: '1rem 2rem', fontSize: '1rem' }}
                                onClick={() => setStage('generating')}
                            >
                                Generate Updated Resume →
                            </button>
                        </div>
                    </motion.div>
                )}

                {stage === 'generating' && (
                    <motion.div
                        key="generating"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ textAlign: 'center', padding: '6rem 0' }}
                    >
                        <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 4rem' }}>
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                border: '1px solid var(--border-glass)',
                                borderRadius: '50%'
                            }} />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                style={{
                                    position: 'absolute',
                                    top: '-5px', left: '-5px', right: '-5px', bottom: '-5px',
                                    border: '4px solid transparent',
                                    borderTopColor: 'var(--primary)',
                                    borderRadius: '50%'
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: '50%', left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '100px', height: '100px',
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-glass)',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                boxShadow: 'var(--shadow-3d), 0 0 40px var(--primary-glow)'
                            }}>
                                <FileText size={40} color="var(--primary)" />
                            </div>
                        </div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 900 }}>Regenerating Asset</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>AI is restructuring your professional content.</p>

                        <div style={{ width: '400px', margin: '0 auto', textAlign: 'left', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--border-glass)' }}>
                            {regenSteps.map((s, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', borderBottom: i === regenSteps.length - 1 ? 'none' : '1px solid var(--border-glass)', opacity: i > regenStep ? 0.3 : 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        {i < regenStep ? <CheckCircle2 size={16} color="var(--secondary)" /> : i === regenStep ? <Loader2 size={16} className="animate-spin" color="var(--primary)" /> : <div style={{ width: 16 }} />}
                                        <span style={{ fontSize: '0.9rem', fontWeight: i === regenStep ? 700 : 500, color: 'white' }}>{s.label}</span>
                                    </div>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 900, color: i < regenStep ? 'var(--secondary)' : i === regenStep ? 'var(--primary)' : 'var(--text-muted)' }}>
                                        {i < regenStep ? 'SYNCED' : i === regenStep ? 'ACTIVE' : 'READY'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {stage === 'finished' && (
                    <motion.div
                        key="finished"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                            <div style={{ display: 'inline-flex', padding: '1.25rem', background: 'rgba(0, 102, 255, 0.1)', color: 'var(--primary)', borderRadius: '50%', border: '1px solid var(--border-glass)', marginBottom: '2rem', boxShadow: '0 0 30px var(--primary-glow)' }}>
                                <CheckCircle2 size={48} />
                            </div>
                            <h2 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 900 }}>Resume Ready</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>Your match confidence has increased by <span style={{ color: 'var(--secondary)', fontWeight: 900 }}>+12%</span>.</p>
                        </div>

                        <div className="premium-card" style={{ padding: '0', overflow: 'hidden', background: '#0a0a0c', boxShadow: '0 40px 80px rgba(0,0,0,0.6)' }}>
                            <div style={{ background: '#121214', padding: '1.25rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'white' }}>
                                    <FileText size={20} color="var(--primary)" /> <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>RESUME_V2_OPTIMIZED.PDF</span>
                                </div>
                                <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 800 }}>
                                    <span>ENCRYPTED PREVIEW</span>
                                    <span>PAGE 1 / 1</span>
                                </div>
                            </div>
                            <div style={{ padding: '4rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                                <div style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '2rem', marginBottom: '2.5rem' }}>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'white', marginBottom: '0.6rem' }}>EXECUTIVE SUMMARY</div>
                                    <p>Strategic Product Leader with 8+ years of high-scale growth experience. **Synthesized PM team from inception to 5 members**, established enterprise-grade interview protocols and directly managed **Board-level stakeholders**.</p>
                                </div>
                                <div>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'white', marginBottom: '0.6rem' }}>PROFESSIONAL EXPERIENCE</div>
                                    <div style={{ marginBottom: '2rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontWeight: 800 }}>
                                            <span>Senior Product Manager | HighTech Corp</span>
                                            <span style={{ color: 'var(--primary)' }}>2019 – Present</span>
                                        </div>
                                        <ul style={{ marginTop: '1rem', paddingLeft: '1.2rem' }}>
                                            <li style={{ marginBottom: '0.75rem' }}>Orchestrated **strategic hiring frameworks**, scaling the PM team by 150%.</li>
                                            <li style={{ marginBottom: '0.75rem' }}>Led **Board Interaction sessions**, translating roadmap into commercial outcomes.</li>
                                            <li>Defined core **product strategy** for $50M+ ARR platform.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', marginTop: '4rem', justifyContent: 'center' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                                <button
                                    className="btn-secondary"
                                    style={{
                                        flex: 1,
                                        padding: '1.25rem',
                                        fontSize: '0.9rem',
                                        fontWeight: 800,
                                        opacity: isDownloading ? 0.7 : 1,
                                        cursor: isDownloading ? 'wait' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem'
                                    }}
                                    onClick={() => handleDownload('pdf')}
                                    disabled={isDownloading}
                                >
                                    <FileDown size={20} /> PDF
                                </button>
                                <button
                                    className="btn-secondary"
                                    style={{
                                        flex: 1,
                                        padding: '1.25rem',
                                        fontSize: '0.9rem',
                                        fontWeight: 800,
                                        opacity: isDownloading ? 0.7 : 1,
                                        cursor: isDownloading ? 'wait' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem'
                                    }}
                                    onClick={() => handleDownload('docx')}
                                    disabled={isDownloading}
                                >
                                    <FileDown size={20} /> DOCX
                                </button>
                            </div>
                            <button
                                className={applyStatus === 'applied' ? "" : "btn-primary"}
                                style={{
                                    flex: 1.5,
                                    padding: '1.25rem',
                                    fontSize: '1.1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                    transition: 'all 0.3s ease',
                                    background: applyStatus === 'applied' ? 'rgba(34, 197, 94, 0.1)' : undefined,
                                    color: applyStatus === 'applied' ? '#22c55e' : undefined,
                                    border: applyStatus === 'applied' ? '1px solid rgba(34, 197, 94, 0.5)' : undefined,
                                    borderRadius: '12px',
                                    cursor: applyStatus === 'applied' ? 'default' : 'pointer',
                                    fontWeight: 800
                                }}
                                onClick={handleApply}
                                disabled={applyStatus !== 'idle'}
                            >
                                {applyStatus === 'idle' && <><Send size={24} /> ONE-CLICK APPLY</>}
                                {applyStatus === 'applying' && (
                                    <>
                                        <Loader2 size={24} className="animate-spin" /> SENDING...
                                    </>
                                )}
                                {applyStatus === 'applied' && (
                                    <>
                                        <CheckCircle2 size={24} /> APPLICATION SENT!
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ResumeOptimizationPage;
