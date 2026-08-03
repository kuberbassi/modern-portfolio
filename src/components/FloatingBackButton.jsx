import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './styles/FloatingBackButton.module.css';

const FloatingBackButton = () => {
    const navigate = useNavigate();

    const handleExit = (e) => {
        e.preventDefault();
        navigate('/');
    };

    return (
        <div className={styles.container}>
            <a href="/" onClick={handleExit} className={styles.bubble}>
                <span className={styles.icon}>✕</span>
                <span className={styles.tooltip}>EXIT</span>
            </a>
        </div>
    );
};

export default FloatingBackButton;
