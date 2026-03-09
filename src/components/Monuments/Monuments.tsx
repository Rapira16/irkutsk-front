import React, { useState } from 'react';
import type {Monument} from '../../data/data';
import styles from './Monuments.module.css';

interface MonumentsProps {
    monuments: Monument[];
}

const Monuments: React.FC<MonumentsProps> = ({ monuments }) => {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const handleToggle = (id: number): void => {
        setSelectedId(selectedId === id ? null : id);
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Памятники и достопримечательности</h2>
                <p className={styles.hint}>Нажмите на карточку, чтобы узнать подробнее</p>

                <div className={styles.list}>
                    {monuments.map((monument) => {
                        const isOpen = selectedId === monument.id;
                        return (
                            <div
                                key={monument.id}
                                className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
                                onClick={() => handleToggle(monument.id)}
                            >
                                <div className={styles.itemHeader}>
                                    <div>
                                        <h3 className={styles.itemName}>{monument.name}</h3>
                                        <span className={styles.itemYear}>{monument.year} г.</span>
                                    </div>
                                    <span className={styles.arrow}>{isOpen ? '▲' : '▼'}</span>
                                </div>
                                {isOpen && (
                                    <div className={styles.itemBody}>
                                        <p className={styles.itemDescription}>{monument.description}</p>
                                        <span className={styles.itemLocation}>📍 {monument.location}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Monuments;