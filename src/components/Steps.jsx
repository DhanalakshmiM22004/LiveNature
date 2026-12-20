import { Search, Mail, Truck } from './Icons';

const STEPS = [
  { icon: Search, title: 'See the plant details', text: 'Browse our collections and open any plant to see its details and price range.' },
  { icon: Mail, title: 'Contact us', text: 'Send us a message about the plants you like. We talk with you and answer your questions.' },
  { icon: Truck, title: 'Delivery or store visit', text: 'Get your plants delivered, or visit our store to see them in person before you decide.' },
];

const Steps = () => (
  <div className="steps">
    {STEPS.map(({ icon: Icon, title, text }, i) => (
      <div className="step reveal" key={title} style={{ '--d': `${i * 100}ms` }}>
        <span className="step__num">{i + 1}</span>
        <span className="step__icon"><Icon /></span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    ))}
  </div>
);

export default Steps;
