import './App.css'
import Navbar from './Components/Navbar';
import Hero from './Components/HeroSection';
import Service from './Components/Service';
import WorkExample  from './Components/WorkExample';
import  ClientReviews  from './Components/ClientReviews';
import  Technologies from './Components/Technologies';
import  OurTeam from './Components/Team';
import  Footer from './Components/Footer';

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <Service />   
      <WorkExample />
      <ClientReviews />
      <Technologies />
      <OurTeam />
      <Footer />
    </>
  )
}

export default App
