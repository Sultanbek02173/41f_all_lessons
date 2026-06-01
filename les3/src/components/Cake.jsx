import CakeItem from "../ui/CakeItem";
import style from './cake.module.css';
import cake1 from '../img/cake1.jpg'
import cake2 from '../img/cake2.jpg'

export default function Cake() {
    const cakes = [
        {
            id: 1,
            img: cake1,
            title: 'Кремовый замок1',
            description: 'Нежный крем любого цвета на выбор, вафельная основа',
            price: 150
        },
        {
            id: 2,
            img: cake2,
            title: 'Малиновый рай',
            description: 'Воздушный крем, темная основа и ягода малины',
            price: 140
        },
        {
            id: 3,
            img: cake1,
            title: 'Кремовый замок1',
            description: 'Нежный крем любого цвета на выбор, вафельная основа1',
            price: 190
        },
        {
            id: 4,
            img: cake2,
            title: 'Кремовый замок2',
            description: 'Нежный крем любого цвета на выбор, вафельная основа2',
            price: 250
        },
    ]
  return (
    <section className={style.cakes}>
        <h2>Для любых событий и дорогих вам людей </h2>
        <div className={style.cakes_item}>
            {
                cakes?.map((cake) => (
                    <CakeItem key={cake.id} item={cake} />
                ))
            }
        </div>
    </section>
  )
}
