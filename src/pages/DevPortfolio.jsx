import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger, Observer } from 'gsap/all';
import '../styles/DevPortfolioV4.css'; // Global CSS (No Modules)
import KineticCursor from '../components/KineticCursor';
import SEO from '../components/SEO';
import { fetchProjects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger, Observer);

// --- SUB-COMPONENTS ---

const TiltCard = ({ children, className }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Tilt Math
        const rotateX = ((y - centerY) / centerY) * -5; // Subtle 5deg
        const rotateY = ((x - centerX) / centerX) * 5;

        gsap.to(cardRef.current, {
            rotateX: rotateX,
            rotateY: rotateY,
            scale: 1.01,
            duration: 0.4,
            ease: "power2.out"
        });
    };

    const handleMouseLeave = () => {
        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1, 0.5)"
        });
    };

    return (
        <div
            ref={cardRef}
            className={`v4-glassCard ${className || ''}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </div>
    );
};

const TechMarquee = () => {
    const tech = [
        "PYTHON", "REACT", "GSAP", "NODE.JS", "DOCKER", "AWS", "POSTGRES",
        "SYSTEM DESIGN", "NEXT.JS", "THREE.JS", "FIREBASE", "GIT"
    ];

    return (
        <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
            <div className="v4-marqueeTrack">
                {[...tech, ...tech, ...tech].map((item, i) => (
                    <span key={i} style={{ fontSize: '1.2rem', fontFamily: 'Anton', letterSpacing: '2px', color: 'rgba(255,255,255,0.4)' }}>
                        {item} •
                    </span>
                ))}
            </div>
        </div>
    );
};

// --- HYPER TEXT (DECODER EFFECT) ---
const HyperText = ({ text, className, style }) => {
    const [display, setDisplay] = useState(text);
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_@#&";

    const scramble = () => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplay(
                text
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return letters[Math.floor(Math.random() * 26)];
                    })
                    .join("")
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }
            iteration += 1 / 3;
        }, 30);
    };

    return (
        <span className={className} style={style} onMouseOver={scramble} onLoad={scramble}>
            {display}
        </span>
    );
};

const CyberOverlay = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [latency, setLatency] = useState(12);
    const [uptime, setUptime] = useState(0);
    const [scrollPct, setScrollPct] = useState(0);
    const [fps, setFps] = useState(60);

    useEffect(() => {
        const start = Date.now();

        // Clock + Uptime + Latency
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
            setUptime(Math.floor((Date.now() - start) / 1000));
            setLatency(Math.max(4, Math.min(28, 12 + Math.round((Math.random() - 0.5) * 8))));
        }, 1000);

        // Scroll depth
        const onScroll = () => {
            const doc = document.documentElement;
            const pct = Math.round((doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100) || 0;
            setScrollPct(pct);
        };
        window.addEventListener('scroll', onScroll, { passive: true });

        // FPS counter
        let frames = 0;
        let lastFps = performance.now();
        let raf;
        const countFps = () => {
            frames++;
            const now = performance.now();
            if (now - lastFps >= 1000) {
                setFps(frames);
                frames = 0;
                lastFps = now;
            }
            raf = requestAnimationFrame(countFps);
        };
        raf = requestAnimationFrame(countFps);

        return () => {
            clearInterval(timer);
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(raf);
        };
    }, []);

    const fmtUptime = `${String(Math.floor(uptime / 60)).padStart(2, '0')}:${String(uptime % 60).padStart(2, '0')}`;
    const mono = { fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem' };

    return (
        <div className="v4-cyberOverlay">
            <div className="v4-scanline"></div>

            {/* TOP LEFT — Identity */}
            <div className="v4-hudCorner top-left" style={{ padding: '10px 0 0 10px', display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'Anton', fontSize: '1.2rem', lineHeight: 1 }}>KUBER BASSI</span>
                <span style={{ ...mono, opacity: 0.7 }}>SYSTEM ARCHITECT</span>
            </div>

            {/* TOP RIGHT — Status */}
            <div className="v4-hudCorner top-right" style={{ padding: '20px 40px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' }}>
                <span style={{ ...mono, whiteSpace: 'nowrap' }}>CMD: //ROOT_ACCESS</span>
                <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 10px #22c55e', animation: 'pulse 2s infinite' }}></div>
            </div>

            {/* BOTTOM LEFT — Telemetry */}
            <div className="v4-hudCorner bottom-left" style={{ padding: '0 0 10px 10px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '2px' }}>
                <span style={mono}>LOC: 28.61° N, 77.20° E</span>
                <span style={{ ...mono, opacity: 0.7 }}>LATENCY: {latency}ms &nbsp;|&nbsp; {fps} FPS</span>
                <span style={{ ...mono, opacity: 0.5 }}>DEPTH: {scrollPct}% &nbsp;|&nbsp; UP {fmtUptime}</span>
            </div>

            {/* BOTTOM RIGHT — Clock */}
            <div className="v4-hudCorner bottom-right" style={{ padding: '0 10px 10px 0', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '1.5rem', fontWeight: 'bold' }}>{time}</span>
                <span style={mono}>SECURE CONNECTION</span>
            </div>
        </div>
    );
}

const InteractiveParticles = () => {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]); // Use ref for particles
    const mouseRef = useRef({ x: 0, y: 0, radius: 100 }); // Mouse interaction

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;
        let animationFrameId; // Track animation frame for cleanup

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        };

        const initParticles = () => {
            particlesRef.current = [];
            const maxParticles = width <= 768 ? 28 : 60;
            const count = Math.min(Math.floor(width * height / 35000), maxParticles); // Optimized Density & Hard Cap
            for (let i = 0; i < count; i++) {
                particlesRef.current.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    size: Math.random() * 2
                });
            }
        };

        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        const onMouseMove = (e) => {
            if (!finePointer.matches) return;
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
        };

        const updatePhysics = () => {
            const mouse = mouseRef.current;

            particlesRef.current.forEach((p) => {
                // Move particles
                p.x += p.vx;
                p.y += p.vy;

                // Bounce off walls
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Mouse repulsion
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouse.radius) {
                    const angle = Math.atan2(dy, dx);
                    const force = (mouse.radius - dist) / mouse.radius;
                    p.vx += Math.cos(angle) * force * 0.5;
                    p.vy += Math.sin(angle) * force * 0.5;
                }

                // Dampen velocity
                p.vx *= 0.99;
                p.vy *= 0.99;
            });
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(0, 255, 136, 0.4)';
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.05)';

            updatePhysics(); // Update physics before drawing

            particlesRef.current.forEach((p, i) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                // Connections
                particlesRef.current.forEach((p2, j) => {
                    if (j > i) {
                        const dx = p.x - p2.x;
                        const dy = p.y - p2.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 120) {
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.stroke();
                        }
                    }
                });
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMouseMove);
        resize();
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="v4-particleCanvas" />;
};

const EnhancedFooter = () => {
    const navigate = useNavigate();

    return (
        <footer className="v4-footer">
            {/* BACKGROUND GLOW */}
            <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(0, 255, 136, 0.05) 0%, transparent 70%)',
                pointerEvents: 'none'
            }}></div>

            {/* MARQUEE */}
            <div className="v4-marqueeTrack" style={{ opacity: 0.3, marginBottom: '2rem' }}>
                <span style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontFamily: 'Anton', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
                    SYSTEM READY // INITIATE COLLABORATION // SYSTEM READY // INITIATE COLLABORATION //
                </span>
            </div>

            <div className="v4-footerInner">
                <div style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative', zIndex: 10 }}>
                    <p style={{ fontFamily: 'JetBrains Mono', color: '#00ff88', marginBottom: '0.5rem', fontSize: 'clamp(0.75rem, 2vw, 0.95rem)' }}>&lt; TRANSMISSION_OPEN /&gt;</p>
                    <a href="mailto:me@kuberbassi.com" className="v4-megaLink">
                        LET'S BUILD THE FUTURE
                    </a>
                </div>

                <div className="v4-footerGrid">
                    <div>
                        <strong style={{ color: '#fff', display: 'block', marginBottom: '1rem' }}>SOCIAL_UPLINK</strong>
                        <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://github.com/kuberbassi" target="_blank" rel="noopener noreferrer" className="v4-footerIcon" aria-label="GitHub"><i className="fab fa-github"></i></a>
                            <a href="https://www.linkedin.com/in/kuberbassi/" target="_blank" rel="noopener noreferrer" className="v4-footerIcon" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                            <a href="https://www.instagram.com/kuber.bassi/" target="_blank" rel="noopener noreferrer" className="v4-footerIcon" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="mailto:me@kuberbassi.com" className="v4-footerIcon" aria-label="Email"><i className="fas fa-envelope"></i></a>
                        </div>
                    </div>
                    <div>
                        <strong style={{ color: '#fff', display: 'block', marginBottom: '1rem' }}>SYSTEM_STATUS</strong>
                        <p><span style={{ color: '#22c55e' }}>●</span> ALL SYSTEMS OPERATIONAL</p>
                        <p style={{ marginTop: '1rem', fontStyle: 'italic', color: '#888' }}>
                            Constructing digital reality through clean code and scalable design.
                        </p>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontSize: '0.7rem', opacity: 0.5 }}>
                    © {new Date().getFullYear() <= 2025 ? '2025' : `2025-${String(new Date().getFullYear()).slice(-2)}`} <a href="https://kuberbassi.com" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>Kuber Bassi</a>
                </div>
            </div>

            {/* BACK TO HUB BUBBLE */}
            <a href="/"
                onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                }}
                className="v4-homeBubble"
                aria-label="Back to hub"
            >
                <i className="fas fa-home"></i>
            </a>
        </footer>
    );
};


const TerminalWidget = () => {
    return (
        <div className="v4-terminalWidget" style={{ animation: 'fadeIn 2s ease forwards 1s' }}>
            <div className="v4-termHeader">
                <div className="v4-termDot red"></div>
                <div className="v4-termDot yellow"></div>
                <div className="v4-termDot green"></div>
            </div>
            <div className="v4-termLine">
                <span className="v4-termPrompt">kuber@system:~$</span>
                <span>init_protocol --no-legacy --ai-native</span>
            </div>
            <div className="v4-termLine">
                <span className="v4-termPrompt">system:</span>
                <span>Optimizing Neural Networks... [OK]</span>
            </div>
            <div className="v4-termLine">
                <span className="v4-termPrompt">info:</span>
                <span>Contact: me@kuberbassi.com</span>
            </div>
            <div className="v4-termLine">
                <span className="v4-termPrompt">system:</span>
                <span>Accessing Portfolio... <span className="v4-termCursor"></span></span>
            </div>
        </div>
    );
};

const TerminalNavigator = () => {
    const [activeSection, setActiveSection] = useState('hero');
    const [hoveredSection, setHoveredSection] = useState(null);

    const sections = useMemo(() => [
        { id: 'hero', label: 'INIT', icon: '>', color: '#00ff88' },
        { id: 'arsenal', label: 'STACK', icon: '$', color: '#8b5cf6' },
        { id: 'about', label: 'CORE', icon: '#', color: '#06b6d4' },
        { id: 'projects', label: 'DEPLOY', icon: '*', color: '#f59e0b' },
        { id: 'contact', label: 'LINK', icon: '@', color: '#22c55e' }
    ], []);

    useEffect(() => {
        // Use Intersection Observer for accurate section detection
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        sections.forEach(section => {
            const element = document.getElementById(section.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [sections]);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <nav className="v4-terminalNav" style={{
            position: 'fixed',
            right: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '0',
            fontFamily: 'JetBrains Mono',
            fontSize: '0.7rem'
        }}>
            {sections.map((section, index) => {
                const isActive = activeSection === section.id;
                const isHovered = hoveredSection === section.id;
                const nextSection = sections[index + 1];
                const showLine = index < sections.length - 1;
                const lineActive = isActive || activeSection === nextSection?.id;

                return (
                    <div key={section.id} style={{ position: 'relative' }}>
                        {/* CIRCUIT LINE */}
                        {showLine && (
                            <div style={{
                                position: 'absolute',
                                left: '6px',
                                top: '100%',
                                width: '2px',
                                height: '20px',
                                background: lineActive ? section.color : 'rgba(255,255,255,0.15)',
                                boxShadow: lineActive ? `0 0 8px ${section.color}` : 'none',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}></div>
                        )}

                        <button
                            onClick={() => scrollToSection(section.id)}
                            onMouseEnter={() => setHoveredSection(section.id)}
                            onMouseLeave={() => setHoveredSection(null)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                background: isActive ? `${section.color}10` : 'transparent',
                                border: 'none',
                                color: isActive ? section.color : (isHovered ? '#fff' : '#666'),
                                cursor: 'pointer',
                                padding: '0.5rem',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                position: 'relative',
                                textAlign: 'left',
                                borderRadius: '4px',
                                backdropFilter: isActive ? 'blur(10px)' : 'none'
                            }}
                        >
                            {/* NODE DOT - Diamond shape when active */}
                            <div style={{
                                width: isActive ? '14px' : '12px',
                                height: isActive ? '14px' : '12px',
                                borderRadius: '2px',
                                border: `2px solid ${isActive ? section.color : (isHovered ? '#fff' : '#666')}`,
                                background: isActive ? section.color : 'transparent',
                                boxShadow: isActive ? `0 0 15px ${section.color}, inset 0 0 5px ${section.color}` : 'none',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                transform: isActive ? 'rotate(45deg) scale(1.1)' : 'rotate(0deg) scale(1)',
                                position: 'relative'
                            }}>
                                {/* Pulse effect when active */}
                                {isActive && (
                                    <div style={{
                                        position: 'absolute',
                                        inset: '-4px',
                                        border: `1px solid ${section.color}`,
                                        borderRadius: '2px',
                                        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                                        opacity: 0.5
                                    }}></div>
                                )}
                            </div>

                            {/* LABEL - Expandable */}
                            <span style={{
                                opacity: isActive || isHovered ? 1 : 0,
                                maxWidth: isActive || isHovered ? '100px' : '0',
                                overflow: 'hidden',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                whiteSpace: 'nowrap',
                                textShadow: isActive ? `0 0 10px ${section.color}` : 'none',
                                fontWeight: isActive ? 'bold' : 'normal',
                                letterSpacing: '0.05em'
                            }}>
                                {section.icon} {section.label}
                            </span>
                        </button>
                    </div>
                );
            })}
        </nav>
    );
};

const ScrollProgress = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = (window.scrollY / documentHeight) * 100;
            setProgress(scrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return <div className="v4-scrollProgress" style={{ width: `${progress}%` }}></div>;
};

const keyboardLayout = [
    ['Esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'PrtSc', 'Del'],
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
    ['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['Caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'Enter'],
    ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'Shift'],
    ['Ctrl', 'Fn', 'Win', 'Alt', 'Space', 'Alt', 'Fn', 'Ctrl', '◁', '↕', '▷']
];

const getFlexBasis = (key) => {
    if (key === 'Space') return 6;
    if (key === 'Shift') return 2.2;
    if (key === 'Enter') return 1.8;
    if (key === 'Caps') return 1.5;
    if (key === 'Tab') return 1.3;
    if (key === 'Backspace') return 1.5;
    if (key === '\\') return 1.2;
    return 1;
};

const BiosLoader = ({ onComplete }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // CRITICAL FIX: GSAP must own all transforms from frame 1.
            gsap.set('.v4-laptop', { rotationX: 60, transformOrigin: 'center center' });

            const tl = gsap.timeline({ onComplete });

            // 1. Laptop Enters
            tl.from('.v4-laptop', { y: -200, opacity: 0, duration: 1.0, ease: 'power3.out' })
              // 2. Lid opens
              .to('.v4-laptop-lid', { rotationX: 115, duration: 1.2, ease: 'power3.inOut' }, '+=0.0')
              
              // 3. Power Button Click
              .to('.v4-power-btn-container', { z: -2, scale: 0.95, duration: 0.1, yoyo: true, repeat: 1, ease: 'power1.inOut' }, '+=0.1')
              // 4. Power Button Lights up
              .to('.v4-power-btn-icon', { color: '#00ff88', textShadow: '0 0 10px #00ff88', duration: 0.2 }, '-=0.1')
              .to('.v4-power-btn-ring', { borderColor: '#00ff88', boxShadow: '0 0 10px #00ff88, inset 0 0 5px #00ff88', duration: 0.2 }, '<')
              
              // 5. Screen & Gear turn on
              .addLabel('boot')
              .to('.v4-laptop-screen', { opacity: 1, duration: 0.3 }, 'boot+=0.1')
              
              // 6. Screen flashes Full Green + emits glow
              .to('.v4-screen-flash', { opacity: 1, duration: 0.4 }, 'boot+=1.7')
              .to('.v4-laptop-screen', { boxShadow: '0 0 200px 80px rgba(0, 255, 136, 0.8)', duration: 0.4 }, '<')
              
              // Add volumetric ray-traced screen spill over keyboard
              .to('.v4-screen-glow-spill', { opacity: 1, duration: 0.4 }, '<')
              
              // 7. Sleek Exit
              .to('.v4-laptop', { scale: 0.9, y: 50, duration: 0.8, ease: 'power3.inOut' }, 'boot+=1.9')
              .to('.v4-fade-overlay', { opacity: 1, duration: 0.6, ease: 'power2.inOut' }, '<0.1');

        }, containerRef);
        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="v4-laptop-container">
            {/* Dedicated fade overlay to prevent 3D flattening glitch */}
            <div className="v4-fade-overlay" style={{ position: 'absolute', inset: 0, backgroundColor: '#050505', opacity: 0, zIndex: 50, pointerEvents: 'none' }}></div>
            
            {/* Responsive scaler wrapper so GSAP transform on .v4-laptop never clobbers CSS scaling */}
            <div className="v4-laptop-scaler">
            {/* 3D Laptop */}
            <div className="v4-laptop">
                {/* Base & Keyboard */}
                <div className="v4-laptop-base">
                    <div className="v4-laptop-keyboard">
                        {keyboardLayout.map((row, rIdx) => (
                            <div key={rIdx} className="v4-keyboard-row">
                                {row.map((keyLabel, cIdx) => (
                                    <div 
                                        key={cIdx} 
                                        className="v4-laptop-key" 
                                        style={{ flex: getFlexBasis(keyLabel) }}
                                    >
                                        {keyLabel}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="v4-laptop-trackpad"></div>
                    
                    {/* Sleek Power Button */}
                    <div className="v4-power-btn-container">
                        <div className="v4-power-btn-ring"></div>
                        <div className="v4-power-btn-icon">⏻</div>
                    </div>
                    
                    {/* Volumetric Godray Spill */}
                    <div className="v4-screen-glow-spill"></div>
                </div>

                {/* Lid & Screen */}
                <div className="v4-laptop-lid">
                    <div className="v4-laptop-lid-cover"></div>
                    
                    <div className="v4-laptop-screen-container">
                        <div className="v4-laptop-screen">
                            {/* Loading Gear */}
                            <div className="v4-loading-gear"></div>
                            {/* Flash Overlay */}
                            <div className="v4-screen-flash"></div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
};


const DevPortfolio = () => {
    const [loading, setLoading] = useState(() => {
        // Show intro only if this is a new session (new tab or browser refresh)
        return !sessionStorage.getItem('portfolioVisited');
    });
    const [flippedIndex, setFlippedIndex] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [projectData, setProjectData] = useState([]);
    const [projectStatus, setProjectStatus] = useState('Loading projects from GitHub...');
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const mainRef = useRef(null);
    const heroTextRef = useRef(null);
    const artifactRef = useRef(null);
    const carouselRef = useRef(null);
    const wrapperRef = useRef(null);

    // --- GitHub Metadata Automation ---
    useEffect(() => {
        const fetchGitHubData = async () => {
            const cacheKey = 'v4_github_repositories_v2';
            let cachedData = null;
            try {
                const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
                if (cached && Array.isArray(cached.data)) cachedData = cached.data;
                if (cachedData) setProjectData(cachedData);
            } catch { /* Storage is optional. */ }
            try {
                const data = await fetchProjects();
                setProjectData(data);
                setProjectStatus(data.length ? '' : 'No public projects found.');
                try { localStorage.setItem(cacheKey, JSON.stringify({ data, timestamp: Date.now() })); } catch { /* Storage is optional. */ }
            } catch {
                setProjectStatus(cachedData?.length ? 'Showing saved projects. GitHub is unavailable.' : 'Projects are temporarily unavailable. Visit GitHub to explore them.');
            }
        };

        if (!loading) fetchGitHubData();

        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [loading]);

    useEffect(() => {
        if (loading) return;

        const ctx = gsap.context(() => {
            gsap.config({ force3D: true });

            const tl = gsap.timeline({
                onComplete: () => ScrollTrigger.refresh()
            });

            // 1. FLUID PAGE ENTRANCE (Music Site Style)
            gsap.set('.v4-container', { opacity: 0, scale: 1.05, filter: 'blur(10px)', willChange: 'transform, opacity, filter' });
            
            tl.to('.v4-container', { 
                opacity: 1, 
                scale: 1, 
                filter: 'blur(0px)', 
                duration: 1.2, 
                ease: "power2.out",
                onComplete: () => gsap.set('.v4-container', { clearProps: 'willChange' })
            })
            // 2. HERO ENTRANCE
            .from('.v4-monolithText', { y: 150, opacity: 0, duration: 2.0, ease: "elastic.out(1, 0.4)", stagger: 0.12 }, "-=0.8")
            .from('.v4-cube', { scale: 0, rotation: 720, opacity: 0, duration: 2.5, ease: "back.out(1.4)" }, "-=1.5");

            // 2. MAGNETIC TEXT EFFECT (desktop fine pointers only)
            const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
            const handleMouseMove = (e) => {
                if (!finePointer.matches) return;
                const { clientX, clientY } = e;
                const { innerWidth, innerHeight } = window;
                const x = (clientX / innerWidth - 0.5) * 2;
                const y = (clientY / innerHeight - 0.5) * 2;
                if (heroTextRef.current) {
                    gsap.to(heroTextRef.current, { x: x * 30, y: y * 30, duration: 1.2, ease: "power2.out" });
                }
                if (artifactRef.current) {
                    gsap.to(artifactRef.current, { x: -x * 20, y: -y * 20, rotationY: x * 15, rotationX: -y * 15, duration: 1.8, ease: "power2.out" });
                }
            };
            window.addEventListener('mousemove', handleMouseMove);

            // 3. GENERIC REVEAL (REVEAL-FADE-UP)
            gsap.utils.toArray('.reveal-fade-up').forEach((el) => {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power2.out'
                });
            });

            // 4. STACK PILLS REVEAL (no reveal-fade-up on rows — direct per-pill animation)
            gsap.utils.toArray('.v4-stackPill, .v4-stackTag').forEach((pill, i) => {
                gsap.fromTo(pill,
                    { opacity: 0, y: 20, scale: 0.92 },
                    {
                        scrollTrigger: {
                            trigger: pill,
                            start: 'top 95%',
                            toggleActions: 'play none none none'
                        },
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.6,
                        delay: (i % 8) * 0.04,
                        ease: 'back.out(1.4)'
                    }
                );
            });

        }, mainRef);

        return () => ctx.revert();
    }, [loading]);

    // Step-based carousel navigation
    const activeIndexRef = useRef(0);
    useLayoutEffect(() => {
        activeIndexRef.current = activeIndex;
    }, [activeIndex]);

    const goToCard = useCallback((idx, instant = false) => {
        if (!wrapperRef.current || !carouselRef.current || projectData.length === 0) return;
        const clamped = Math.max(0, Math.min(idx, projectData.length - 1));
        setActiveIndex(clamped);
        if (!instant) setFlippedIndex(null); // unflip when navigating

        const cards = wrapperRef.current.querySelectorAll('.v4-projectCardNew');
        if (!cards[clamped]) return;

        const containerW = carouselRef.current.offsetWidth;
        const card = cards[clamped];
        const cardOffset = card.offsetLeft + card.offsetWidth / 2;
        const targetX = -(cardOffset - containerW / 2);

        gsap.to(wrapperRef.current, {
            x: targetX,
            duration: instant ? 0 : 0.7,
            ease: 'power3.out'
        });
    }, [projectData.length]);

    // Touch swipe support for mobile/tablet carousel
    const touchStartRef = useRef({ x: 0, y: 0, active: false });
    const handleCarouselTouchStart = (e) => {
        if (e.touches.length !== 1) return;
        touchStartRef.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
            active: true
        };
    };

    const handleCarouselTouchEnd = (e) => {
        if (!touchStartRef.current.active || e.changedTouches.length === 0) return;
        const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
        const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
        touchStartRef.current.active = false;

        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) goToCard(activeIndexRef.current + 1);
            else goToCard(activeIndexRef.current - 1);
        }
    };

    // Keyboard navigation (uses ref to avoid re-registering on every activeIndex change)
    useEffect(() => {
        if (loading || projectData.length === 0) return;

        const handleKey = (e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); goToCard(activeIndexRef.current + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); goToCard(activeIndexRef.current - 1); }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [loading, projectData.length, goToCard]);

    // Center active card on initial load and keep centered on viewport resize/orientation change
    useEffect(() => {
        if (!loading && projectData.length > 0) {
            requestAnimationFrame(() => goToCard(activeIndexRef.current, true));
            const handleResize = () => {
                requestAnimationFrame(() => goToCard(activeIndexRef.current, true));
            };
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, [loading, projectData.length, goToCard]);

    const handleIntroComplete = () => {
        sessionStorage.setItem('portfolioVisited', 'true');
        setLoading(false);
    };



    return (
        <>
            {loading && <BiosLoader onComplete={handleIntroComplete} />}
            <div className="v4-container" ref={mainRef} style={{ visibility: loading ? 'hidden' : 'visible', height: loading ? '100vh' : 'auto', overflow: 'hidden' }}>
                <SEO
                    title="KUBER BASSI | System Architect & Developer"
                    description="Full-stack developer specializing in React, Node.js, and modern web technologies. Explore my projects showcasing cutting-edge development and system design."
                    keywords="Kuber Bassi, developer, software engineer, full-stack, React, Node.js, Python, web development, system architect"
                    ogType="website"
                    url="https://dev.kuberbassi.com"
                />
                {/* SCROLL PROGRESS BAR */}
                <ScrollProgress />

                {/* TERMINAL SIDE NAVIGATOR */}
                {!isMobile && <TerminalNavigator />}

                <KineticCursor />
                <InteractiveParticles />
                <CyberOverlay />
                <div className="v4-noise"></div>
                <div className="v4-bgGrid"></div>

                {/* HERO */}
                <section id="hero" className="v4-heroSection">
                    {!isMobile && (
                        <div className="v4-artifactWrapper" ref={artifactRef}>
                            <div className="v4-cube">
                                <div className="v4-face v4-faceFront"></div>
                                <div className="v4-face v4-faceBack"></div>
                                <div className="v4-face v4-faceRight"></div>
                                <div className="v4-face v4-faceLeft"></div>
                                <div className="v4-face v4-faceTop"></div>
                                <div className="v4-face v4-faceBottom"></div>
                            </div>
                        </div>
                    )}
                    <div className="v4-heroContent" ref={heroTextRef}>
                        <h1 className="v4-monolithText"><HyperText text="SYSTEM" /></h1>
                        <h1 className="v4-monolithText" style={{ color: '#00ff88' }}><HyperText text="ARCHITECT" /></h1>
                        <span className="v4-monolithSub">AI-Native // Python // System Design</span>
                    </div>
                    {!isMobile && <TerminalWidget />}
                </section>

                {/* ARSENAL (STACK) SECTION */}
                <section id="arsenal" className="v4-stackSection">
                    <div className="v4-stackInner">
                        <h2 className="v4-sectionHeading reveal-fade-up" style={{ textAlign: 'left', margin: '0 0 1rem 0' }}><HyperText text="THE ARSENAL" /></h2>
                        <p className="v4-stackSubtitle reveal-fade-up">A full-spectrum developer — from systems to strategy.</p>

                        {/* ROW 1: Languages */}
                        <div className="v4-stackRow">
                            <span className="v4-stackRowLabel">Languages</span>
                            <div className="v4-stackPills">
                                {[
                                    { name: "JavaScript", icon: "javascript/javascript-original.svg" },
                                    { name: "TypeScript", icon: "typescript/typescript-original.svg" },
                                    { name: "Python", icon: "python/python-original.svg" },
                                    { name: "C", icon: "c/c-original.svg" },
                                    { name: "HTML5", icon: "html5/html5-original.svg" },
                                    { name: "CSS3", icon: "css3/css3-original.svg" },
                                    { name: "SQL", icon: "postgresql/postgresql-original.svg" }
                                ].map(tech => (
                                    <div className="v4-stackPill" key={tech.name}>
                                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}`} alt={tech.name} />
                                        <span>{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ROW 2: Frameworks & Data */}
                        <div className="v4-stackRow">
                            <span className="v4-stackRowLabel">Frameworks &amp; Data</span>
                            <div className="v4-stackPills">
                                {[
                                    { name: "React", icon: "react/react-original.svg" },
                                    { name: "React Native", icon: "react/react-original.svg", style: { filter: "hue-rotate(180deg)" } },
                                    { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
                                    { name: "Express", icon: "express/express-original.svg", style: { filter: "invert(1)" } },
                                    { name: "Flask", icon: "flask/flask-original.svg", style: { filter: "invert(1)" } },
                                    { name: "MongoDB", icon: "mongodb/mongodb-original.svg" },
                                    { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
                                    { name: "Firebase", icon: "firebase/firebase-plain.svg" }
                                ].map(tech => (
                                    <div className="v4-stackPill" key={tech.name}>
                                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}`} alt={tech.name} style={tech.style} />
                                        <span>{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ROW 3: Infrastructure */}
                        <div className="v4-stackRow">
                            <span className="v4-stackRowLabel">Infrastructure</span>
                            <div className="v4-stackPills">
                                {[
                                    { name: "Docker", icon: "docker/docker-original.svg" },
                                    { name: "AWS", icon: "amazonwebservices/amazonwebservices-original-wordmark.svg", style: { filter: "invert(1)" } },
                                    { name: "Vercel", icon: "vercel/vercel-original.svg", style: { filter: "invert(1)" } },
                                    { name: "Git", icon: "git/git-original.svg" },
                                    { name: "GitHub", icon: "github/github-original.svg", style: { filter: "invert(1)" } },
                                    { name: "Cloudflare", icon: "cloudflare/cloudflare-original.svg" }
                                ].map(tech => (
                                    <div className="v4-stackPill" key={tech.name}>
                                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}`} alt={tech.name} style={tech.style} />
                                        <span>{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ROW 4: Mindset & Craft */}
                        <div className="v4-stackRow">
                            <span className="v4-stackRowLabel">Expertise</span>
                            <div className="v4-stackPills">
                                {["System Architecture", "AI Prompt Engineering", "Cybersecurity", "Zero Trust", "Legacy Optimization", "Scalable UI/UX"].map(tag => (
                                    <span key={tag} className="v4-stackTag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- SYSTEM CORE (PRINCIPLES) --- */}
                <section className="v4-coreSection" id="about">
                    <h2 className="v4-sectionHeading reveal-fade-up"><HyperText text="SYSTEM CORE" /></h2>
                    <div className="v4-coreGrid">
                        {[
                            {
                                icon: "⚡",
                                title: "FULL-STACK DEVELOPMENT",
                                desc: "Focused on building responsive applications using modern frameworks. Currently mastering JavaScript and Backend Logic to create seamless user experiences and efficient data handling."
                            },
                            {
                                icon: "🛡️",
                                title: "SYSTEMS & AUTOMATION",
                                desc: "Developing custom scripts to automate repetitive tasks and optimize PC workflows. Interested in System-level efficiency and creating tools that bridge the gap between hardware and software."
                            },
                            {
                                icon: "💎",
                                title: "ALGORITHMIC THINKING",
                                desc: "Applying data-driven logic to solve complex problems in hackathons and technical challenges. Specialized in Rapid Prototyping and leading technical teams to deliver functional solutions under pressure."
                            }
                        ].map((core, i) => (
                            <div
                                className="v4-holoCard"
                                key={i}
                                onMouseMove={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                                    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
                                    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
                                }}
                            >
                                <div className="v4-holoIcon">{core.icon}</div>
                                <h3 className="v4-holoTitle">{core.title}</h3>
                                <p className="v4-holoDesc">{core.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* PROJECT DECK (HORIZONTAL CAROUSEL) */}
                <section className="v4-carouselSection" id="projects">
                    <h2 className="v4-sectionHeading reveal-fade-up">
                        <HyperText text="DEPLOYMENTS" />
                    </h2>

                    {projectStatus && <p className="v4-projectStatus" role="status">{projectStatus} <a href="https://github.com/kuberbassi" target="_blank" rel="noopener noreferrer">GitHub</a></p>}
                    <div
                        className="v4-carouselContainer"
                        ref={carouselRef}
                        onTouchStart={handleCarouselTouchStart}
                        onTouchEnd={handleCarouselTouchEnd}
                    >
                        <div className="v4-carouselTrack" ref={wrapperRef}>
                            {projectData.map((proj, i) => (
                                <div
                                    className={`v4-projectCardNew ${flippedIndex === i ? 'is-flipped' : ''} ${activeIndex === i ? 'is-active' : ''}`}
                                    key={`${proj.projectId}-${i}`}
                                    onClick={() => {
                                        if (activeIndex !== i) { goToCard(i); }
                                        else { setFlippedIndex(flippedIndex === i ? null : i); }
                                    }}
                                >
                                    <div className="v4-cardInner">
                                        {/* FRONT SIDE - Premium Credit Card */}
                                        <div className={`v4-cardFront ${proj.cardClass}`}>
                                            <div className="v4-cardHeader">
                                                <div className="v4-cardProvider"><span>KUBER BASSI</span><small>PROJECT COLLECTION</small></div>
                                                <div className="v4-cardNetwork" aria-hidden="true"><span></span><span></span></div>
                                            </div>

                                            <div className="v4-cardChip" aria-hidden="true"></div>
                                            <div className="v4-cardNumber">
                                                {proj.title}
                                            </div>

                                            <div className="v4-cardFooter">
                                                <div className="v4-cardHolder">
                                                    <span className="v4-expiryLabel">LANGUAGE</span>
                                                    {proj.stat}
                                                </div>
                                                <div className="v4-cardExpiry">
                                                    <span className="v4-expiryLabel">GITHUB</span>
                                                    <span className="v4-expiryValue">{proj.version}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* BACK SIDE */}
                                        <div className={`v4-cardBack ${proj.cardClass}`}>
                                            <div className="v4-cardBackHeader">
                                                <span className="v4-cardBackTitle">{proj.title}</span>
                                                <span className="v4-cardBackBadge">{proj.language || proj.stat}</span>
                                            </div>
                                            <div className="v4-cardDesc">
                                                <p>{proj.desc}</p>
                                                <div className="v4-cardActions">
                                                    {proj.link && <a className="v4-cardBtn v4-cardBtn--primary" href={proj.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>WEBSITE ↗</a>}
                                                    <a className="v4-cardBtn v4-cardBtn--ghost" href={proj.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>SOURCE</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Nav Arrows + Dots */}
                    <div className="v4-carouselNav">
                        <button className="v4-navArrow" onClick={() => goToCard(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous project">
                            ←
                        </button>
                        <div className="v4-carouselDots">
                            {projectData.map((_, i) => Math.abs(i - activeIndex) <= 3 && (
                                <button
                                    key={i}
                                    className={`v4-carouselDot ${activeIndex === i ? 'active' : ''}`}
                                    onClick={() => goToCard(i)}
                                    aria-label={`Go to project ${i + 1}`}
                                />
                            ))}
                        </div>
                        <button className="v4-navArrow" onClick={() => goToCard(activeIndex + 1)} disabled={activeIndex === projectData.length - 1} aria-label="Next project">
                            →
                        </button>
                    </div>
                    <p className="v4-carouselHint">
                        {isMobile
                            ? 'Swipe or tap arrows to navigate · Tap active card to flip'
                            : 'Use ← → arrow keys or click to navigate · Click active card to flip'}
                    </p>

                </section>

                {/* Footer */}
                <section id="contact">
                    <EnhancedFooter />
                </section>

            </div >
        </>
    );
};

export default DevPortfolio;
