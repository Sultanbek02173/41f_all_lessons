import './App.css';
import Banner from './components/Banner';
import Header from './components/Header';
import OurStories from './components/ourStories/OurStories';
import Services from './components/service/Services';
import { Anchor } from 'antd';

function App() {
  return (
    <div style={{position: 'relative'}}>
      <div style={{position: 'absolute', top: '0', zIndex: '2'}}>
        <Anchor
          direction="horizontal"
          items={[
            {
              key: 'part-1',
              href: '#banner',
              title: 'Home',
            },
            {
              key: 'part-2',
              href: '#stories',
              title: 'Stories',
            },
            {
              key: 'part-3',
              href: '#service',
              title: 'Service',
            },
          ]}
        />

      </div>
      <Banner />
      <Header />
      <OurStories />
      <Services />
    </div>
  );
}

export default App;
