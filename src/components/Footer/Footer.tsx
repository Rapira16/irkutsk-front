import React from 'react';
import styles from './Footer.module.css';

interface FooterProps {
    cityName: string;
    region: string;
}

const Footer: React.FC<FooterProps> = ({ cityName, region }) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p className={styles.city}>{cityName}</p>
                <p className={styles.region}>{region}, Россия</p>
                <p className={styles.copy}>© {currentYear} Учебный проект</p>
            </div>
        </footer>
    );
};

export default Footer;