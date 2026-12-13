import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// Simple lightweight cursor (enabled only for fine pointer devices)
const KineticCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
        const updateEnabled = () => setEnabled(mediaQuery.matches);
        updateEnabled();

        mediaQuery.addEventListener('change', updateEnabled);
        return () => mediaQuery.removeEventListener('change', updateEnabled);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const cursor = cursorRef.current;
        const follower = followerRef.current;
        if (!cursor || !follower) return;

        let hasMoved = false;

        const onMouseMove = (e) => {
            if (!hasMoved) {
                hasMoved = true;
                cursor.style.opacity = '1';
                follower.style.opacity = '1';
            }
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
            gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'expo.out' });
        };

        const onMouseLeave = () => {
            hasMoved = false;
            cursor.style.opacity = '0';
            follower.style.opacity = '0';
        };

        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseleave', onMouseLeave);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseleave', onMouseLeave);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
            {/* The Dot */}
            <div
                ref={cursorRef}
                className="kinetic-cursor-dot"
                style={{
                    position: 'fixed',
                    top: 0, left: 0,
                    width: '10px', height: '10px',
                    backgroundColor: '#fff',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 9999,
                    mixBlendMode: 'difference',
                    opacity: 0,
                    transition: 'opacity 0.2s ease'
                }}
            />
            {/* The Ring */}
            <div
                ref={followerRef}
                className="kinetic-cursor-ring"
                style={{
                    position: 'fixed',
                    top: 0, left: 0,
                    width: '40px', height: '40px',
                    border: '1px solid rgba(255, 255, 255, 0.5)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 9998,
                    mixBlendMode: 'difference',
                    opacity: 0,
                    transition: 'opacity 0.2s ease'
                }}
            />
        </>
    );
};

export default KineticCursor;
