
import Header from './components/Header/Header'
import HeroBlock from './components/HeroBlock/HeroBlock'
import InfoBlock from './components/InfoBlock/InfoBlock'
import Footer from './components/Footer/Footer'
import styles from './App.module.css'

function App() {
    const links = [
        { name: 'Главная', href: '#home' },
        { name: 'Океан', href: '#info' },
        { name: 'Контакты', href: '#footer' }
    ]

    const cards = [
        {
            icon: '🐬',
            title: 'Дельфины',
            description: 'Умные и дружелюбные морские животные, которые общаются с помощью звуков.'
        },
        {
            icon: '🐢',
            title: 'Морские черепахи',
            description: 'Удивительные обитатели океана, которые путешествуют на огромные расстояния.'
        },
        {
            icon: '🐠',
            title: 'Тропические рыбы',
            description: 'Красочные морские жители, которые обитают среди коралловых рифов.'
        }
    ]

    return (
        <div className={styles.app} id="home">
            <Header
                logo="Aqua World"
                links={links}
            />

            <HeroBlock
                title="Открой для себя океан"
                description="Погрузись в удивительный подводный мир, познакомься с его обитателями и узнай больше о красоте нашей планеты."
                buttonText="Исследовать"
            />

            <InfoBlock
                title="Обитатели океана"
                description="Познакомься с удивительными созданиями подводного мира."
                cards={cards}
            />

            <div id="footer">
                <Footer
                    logo="Aqua World"
                    text="Исследуй. Узнавай. Береги океан."
                    year={2026}
                />
            </div>
        </div>
    )
}

export default App
