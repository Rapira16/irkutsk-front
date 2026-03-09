import React from 'react';
import styles from './Header.module.css';

interface HeaderProps {
    cityName: string;
    founded: number;
    river: string;
}

const Header: React.FC<HeaderProps> = ({ cityName, founded, river }) => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <h1 className={styles.title}>{cityName}</h1>
                <p className={styles.subtitle}>Город у Байкала</p>
                <div className={styles.meta}>
                    <span className={styles.metaItem}>Основан в {founded} году</span>
                    <span className={styles.metaDivider}>•</span>
                    <span className={styles.metaItem}>Река {river}</span>
                    <span className={styles.metaDivider}>•</span>
                    <span className={styles.metaItem}>Восточная Сибирь</span>
                </div>
            </div>
        </header>
    );
};

export default Header;