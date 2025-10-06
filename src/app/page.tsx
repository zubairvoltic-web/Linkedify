
import Hero from "../../components/home/Hero";
import TopUzerDetails from "../../components/home/TopUzerDetails";
import Footer from '../../components/Footer'
import Services from '../../components/home/Services'
import LinkedInToolsSection from "../../components/home/Tools";
import Prices from "../../components/home/Prices";
export default function Home() {
  return (
    <div className="bg-black">
      <Hero/>
      <TopUzerDetails/>
      <Prices/>
        <LinkedInToolsSection />
      <Services/>
    
      <Footer/>
      
      
      
      
    </div>
  );
}
