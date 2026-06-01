import './cakeItem.css';

export default function CakeItem({ item }) {
  return (
    <div className='cakeItem'>
        <img src={item.img} alt="cake" />
        <div className='cakeItem-description'>
            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <p className='cakePrice'>{item.price} ₽/шт.</p>
            <button className='cakeBtn'>Заказать</button>
        </div>
    </div>
  )
}
