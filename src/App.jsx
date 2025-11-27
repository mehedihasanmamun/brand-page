import "./App.css";
import Footer from "./components/Footer";
import HeroSection from "./components/Hero";
import Navigation from "./components/Navigation";
import Products from "./components/Products";
const App = () => {
  return (
    <div>
      <Navigation />
      <HeroSection />
      <Products/>
      <Footer/>
    </div>
  );
};

export default App;