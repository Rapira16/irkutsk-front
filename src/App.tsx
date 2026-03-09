import React from 'react';
import Header from './components/Header/Header';
import Information from './components/Information/Information';
import EntertainmentPlaces from './components/EntertainmentPlaces/EntertainmentPlaces';
import Monuments from './components/Monuments/Monuments';
import HistoryFact from './components/HistoryFact/HistoryFact';
import Footer from './components/Footer/Footer';
import { cityInfo, entertainmentPlaces, monuments, historyFacts } from './data/data';
import styles from './App.module.css';

const App: React.FC = () => {
    return (
        <div className={styles.app}>
            <Header
                cityName={cityInfo.name}
                founded={cityInfo.founded}
                river={cityInfo.river}
            />
            <main>
                <Information info={cityInfo} />
                <EntertainmentPlaces places={entertainmentPlaces} />
                <Monuments monuments={monuments} />
                <HistoryFact facts={historyFacts} />
            </main>
            <Footer cityName={cityInfo.name} region={cityInfo.region} />
        </div>
    );
};

export default App;App