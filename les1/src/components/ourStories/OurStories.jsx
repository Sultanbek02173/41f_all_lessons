import img1 from '../../img/story1.png';
import img2 from '../../img/story2.png';
import img3 from '../../img/story3.png';
import './ourStories.css';

const STORY_STEPS = [
  { img: img1, label: 'WE PLAN' },
  { img: img2, label: 'WE MANAGE' },
  { img: img3, label: 'WE BUILD' }
];

export default function OurStories() {
  return (
    <section id='stories' className="container story">
        <h2>OUR STORY</h2>
        <div className="our-stories-content">
            <div className="description">
                <h3>Founded in 2011 by John Mathew Smith, Konstruct has become the number one construction management firm</h3>
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat. Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.</p>
            </div>
            <div className="picture">
                {STORY_STEPS.map((step, idx) => (
                    <div className="item" key={idx}>
                        <img src={step.img} alt={step.label} />
                        <h2>{step.label}</h2>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}
