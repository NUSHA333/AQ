import styles from './InfoBlock.module.css'
import Button from '../Button/Button'

function InfoBlock({ title, description, cards }) {
    return (
        <section className={styles.info} id="info">
            <h2>{title}</h2>
            <p className={styles.infoDescription}>{description}</p>

            <div className={styles.infoCards}>
                {cards.map((card, index) => (
                    <div className={styles.infoCard} key={index}>
                        <div className={styles.cardIcon}>{card.icon}</div>
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>

                        <Button
                            text="Подробнее"
                            color="green"
                            onClick={() => alert(card.description)}
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default InfoBlock