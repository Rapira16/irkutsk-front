import React, { useState } from 'react';
import type {CityInfo} from '../../data/data';
import styles from './Information.module.css';

interface InformationProps {
    info: CityInfo;
}

const Information: React.FC<InformationProps> = ({ info }) => {
    const [showAchievements, setShowAchievements] = useState<boolean>(false);

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>О городе</h2>
                <p className={styles.description}>{info.description}</p>

                <div className={styles.stats}>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{info.population.toLocaleString('ru-RU')}</span>
                        <span className={styles.statLabel}>Население</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{info.founded}</span>
                        <span className={styles.statLabel}>Год основания</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>66 км</span>
                        <span className={styles.statLabel}>До Байкала</span>
                    </div>
                </div>

                <button
                    className={styles.toggleButton}
                    onClick={() => setShowAchievements(!showAchievements)}
                >
                    {showAchievements ? 'Скрыть достижения ▲' : 'Показать достижения ▼'}
                </button>

                {showAchievements && (
                    <ul className={styles.achievements}>
                        {info.achievements.map((item, index) => (
                            <li key={index} className={styles.achievementItem}>{item}</li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
};

export default Information;