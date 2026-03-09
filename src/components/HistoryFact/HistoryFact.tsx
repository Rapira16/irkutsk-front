import React, { useState } from 'react';
import type {HistoryFactItem} from '../../data/data';
import styles from './HistoryFact.module.css';

interface HistoryFactProps {
    facts: HistoryFactItem[];
}

const HistoryFact: React.FC<HistoryFactProps> = ({ facts }) => {
    const [visibleCount, setVisibleCount] = useState<number>(3);

    const showAll = visibleCount >= facts.length;

    const handleToggle = (): void => {
        setVisibleCount(showAll ? 3 : facts.length);
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Исторические факты</h2>

                <div className={styles.timeline}>
                    {facts.slice(0, visibleCount).map((fact) => (
                        <div key={fact.id} className={styles.item}>
                            <div className={styles.year}>{fact.year}</div>
                            <div className={styles.content}>
                                <h3 className={styles.factTitle}>{fact.title}</h3>
                                <p className={styles.factDescription}>{fact.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button className={styles.toggleButton} onClick={handleToggle}>
                    {showAll ? 'Свернуть ▲' : `Показать все (${facts.length}) ▼`}
                </button>
            </div>
        </section>
    );
};

export default HistoryFact;