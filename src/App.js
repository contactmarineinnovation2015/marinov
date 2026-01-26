import logo from './logo.svg';
import './App.css';
import ContactUs from './components/contact-us';
import Navbar from './components/navigation';
import Products from './components/products';
import Component2 from './components/header2';
import Component3 from './components/header3';
import Footer from './components/footer';
import LayoutSection from './components/util/layout';
import ContactForm from './components/util/form';
import Services from './components/services';
import Promotions from './components/promotion';
import { useRef } from "react";
import { Box } from '@mui/material';


function App() {

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);
  const promotionsRef = useRef(null);
    const header2Ref = useRef(null);
        const header3Ref = useRef(null);


  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollTo = (ref) => {
    if (!ref.current) return;

    const yOffset = -75; // AppBar height
    const y =
      ref.current.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="App" style={{maxWidth: '100%', backgroundColor: '#F9F5EB'}}>
      <Navbar onNavigate={scrollTo} refs={{
        contactRef,
        aboutRef,
        servicesRef,
        contactRef,
        promotionsRef,
        header2Ref,
        header3Ref
      }} />
      <LayoutSection ref={aboutRef} />
      <Products ref={servicesRef} />
      <Services />
      <Promotions ref={promotionsRef} />
      <Component2 ref={header2Ref} />
      <Component3 ref={header3Ref}  />
      <ContactUs ref={contactRef} /> 
      <Footer />
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    </div>
  );
}

export default App;
