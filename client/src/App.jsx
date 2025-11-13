import './App.css'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import AirForce from './assets/air.png'
import Air2 from './assets/air2.png';
import Jordan from './assets/jordan.png'
import Jordan2 from './assets/jordan2.png'
import Blazer from './assets/blazer.png'
import Blazer2 from './assets/blazer2.png'
import Crater from './assets/crater.png'
import Crater2 from './assets/crater2.png'
import Hippie from './assets/hippie.png'
import Hippie2 from './assets/hippie2.png'
import { useState } from 'react'
import Feature from './components/Feature/Feature'
import Product from './components/Product/Product'
import Gallery from './components/Gallery/Gallery';
import Season from './components/Season/Season';
import Footer from './components/Footer/Footer';

const home = [
        {
            img: AirForce,
            title: 'air force new season',
            price: 119,
            product: 'Buy Now!',
            bgColor: '#369e62',
            priceColor: '#369e62',
        },
        {
            img: Jordan,
            title: 'air jordan new season',
            price: 142,
            product: 'Buy Now!',
            bgColor: '#663399',
            priceColor: '#ffffff',
        },
        {
            img: Blazer,
            title: 'blazer new season',
            price: 109,
            product: 'Buy Now!',
            bgColor: '#008080',
            priceColor: '#008080',
        },
        {
            img: Crater,
            title: 'crater new season',
            price: 129,
            product: 'Buy Now!',
            bgColor: '#6495ed',
            priceColor: '#6495ed',
        },
        {
            img: Hippie,
            title: 'hippie new season',
            price: 99,
            product: 'Buy Now!',
            bgColor: '#7c7350',
            priceColor: '#fff8dc',
        },
    ];

const products = [
  { 
    img: AirForce, 
    title: 'air force', 
    price: 119,
    priceId: "price_1RYwf707Ma4q3FW34rhxE6yR",
    description: 'A classic sneaker originally designed for basketball in 1982, known for its clean design and durable sole. The Air Force 1 has become a streetwear icon globally.',
    colors: [
      {
        code: 'black',
        img: AirForce
      },
      {
        code: 'blue',
        img: Air2,
      },
    ],
    sizes: [ 42, 43, 44],
    product: 'buy now!',
  },
  {
    img: Jordan,
    title: 'air jordan',
    price: 149,
    priceId: "price_1RYwg607Ma4q3FW3gq2Itsys",
    description: 'Launched for Michael Jordan in 1984, the Air Jordan line blends performance with bold style. It’s one of the most influential sneaker franchises ever.',
    colors: [
      {
        code: 'lightgray',
        img: Jordan,
      },
      {
        code: 'green',
        img: Jordan2,
      },
    ],
    sizes: [ 42, 43, 44],
    product: 'buy now!'
  },
  {
    img: Blazer,
    title: 'blazer',
    price: 109,
    priceId: "price_1RYwh007Ma4q3FW38IMMmijM",
    description: 'First released in 1973 as a Basketball shoe, the Blazer features a high-top silhouette and vintage style. It’s since evolved into a fashion-forward street staple.',
    colors: [
      {
        code: 'lightgray',
        img: Blazer,
      },
      {
        code: 'green',
        img: Blazer2,
      },
    ],
    sizes: [ 42, 43, 44],
    product: 'buy now!',
  },
  {
    img: Crater,
    title: 'crater',
    price: 129,
    priceId: "price_1RYwhr07Ma4q3FW3gUCTBK7M",
    description: 'Made with recycled materials, the Crater series reflects Nike’s move toward sustainability. Its futuristic design features speckled midsoles and eco-conscious construction.',
    colors: [
      {
        code: 'black',
        img: Crater,
      },
      {
        code: 'lightgray',
        img: Crater2
      },
    ],
    sizes: [ 42, 43, 44],
    product: 'buy now!',
  },
  {
    img: Hippie,
    title: 'hippie',
    price: 99,
    priceId: "price_1RYwjV07Ma4q3FW3BMhHXl9L",
    description: 'Built from space junk–inspired waste materials, Space Hippie is Nike’s boldest step toward zero carbon. It’s part sneaker, part statement on circular design',
    colors: [
      {
        code: 'gray',
        img: Hippie,
      },
      {
        code: 'black',
        img: Hippie2,
      },
    ],
    sizes: [ 42, 43, 44],
    product: 'buy now!',
  },
];

function App() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const handleNavClick = (shoeNames) => {
      let index = -1;
      if (Array.isArray(shoeNames)) {
        index = home.findIndex(item => shoeNames.includes(item.title));
      } else {
        index = home.findIndex(item => item.title === shoeNames);
      }
      if (index !== -1) setCurrentSlide(index);
    }

  return (
    <>
      <div className='App'>
        <Navbar onNavClick={handleNavClick}/>
        <Hero home={home} currentSlide={currentSlide} />
        <Feature />
        <Product products={products} currentSlide={currentSlide}/>
        <Gallery />
        <Season />
        <Footer />
      </div>
    </>
  )
}

export default App
