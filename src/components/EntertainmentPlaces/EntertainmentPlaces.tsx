import React, { useState } from 'react';
import type {Place} from '../../data/data';
import styles from './EntertainmentPlaces.module.css';

type SortOrder = 'default' | 'az' | 'za';

interface EntertainmentPlacesProps {
    places: Place[];
}

const EntertainmentPlaces: React.FC<EntertainmentPlacesProps> = ({ places }) => {
    const [sortOrder, setSortOrder] = useState<SortOrder>('default');

    const sortedPlaces = [...places].sort((a, b) => {
        if (sortOrder === 'az') return a.name.localeCompare(b.name, 'ru');
        if (sortOrder === 'za') return b.name.localeCompare(a.name, 'ru');
        return a.id - b.id;
    });

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Места досуга</h2>

                <div className={styles.controls}>
                    <span className={styles.controlLabel}>Сортировка:</span>
                    <button className={`${styles.sortBtn} ${sortOrder === 'default' ? styles.active : ''}`} onClick={() => setSortOrder('default')}>По умолчанию</button>
                    <button className={`${styles.sortBtn} ${sortOrder === 'az' ? styles.active : ''}`} onClick={() => setSortOrder('az')}>А → Я</button>
                    <button className={`${styles.sortBtn} ${sortOrder === 'za' ? styles.active : ''}`} onClick={() => setSortOrder('za')}>Я → А</button>
                </div>

                <div className={styles.grid}>
                    {sortedPlaces.map((place) => (
                        <div key={place.id} className={styles.card}>
                            <h3 className={styles.cardTitle}>{place.name}</h3>
                            <p className={styles.cardDescription}>{place.description}</p>
                            <span className={styles.cardAddress}>📍 {place.address}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EntertainmentPlaces;