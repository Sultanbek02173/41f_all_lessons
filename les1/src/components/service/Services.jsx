import './services.css';
import services1 from '../../img/service1.svg';
import services2 from '../../img/service2.svg';
import services3 from '../../img/service3.svg';
import ServicesCard from '../../ui/servicesCard/ServicesCard';

const SERVICES_DATA = [
  {
    img: services1,
    title: 'PROJECT AND CONSTRUCTION MANAGEMENT',
    description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.'
  },
  {
    img: services2,
    title: 'STRUCTURE AUDIT AND MAINTENANCE',
    description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.'
  },
  {
    img: services3,
    title: 'FACTORY CONSTRUCTION AND MODELING',
    description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.'
  }
];

export default function Services() {
  return (
    <section id='service' className='container services'>
        <div className='service-header'>
            <h2>OUR CAPABILITIES</h2>
            <div className='header-description'>
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.</p>
                <button className="services-btn">ALL SERVICES</button>
            </div>
        </div>
        <div className='services-items'>
            {SERVICES_DATA.map((service, idx) => (
                <ServicesCard 
                    key={idx}
                    img={service.img} 
                    title={service.title} 
                    description={service.description}
                />
            ))}
        </div>
    </section>
  );
}
