import './servicesCard.css';

export default function ServicesCard(props) {
  const {img, title, description} = props; 
  return (
     <div className='service-item'>
        <img src={img} alt="" />
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
  )
}
