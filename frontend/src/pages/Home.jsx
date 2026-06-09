import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";
import Categories from "../components/Categories";
import FlashSale from "../components/FlashSales";
import WhyChooseUs from "../components/WhyChooseUs";
import Rate from "../components/Rate";
import Newsletter from "../components/Newsletter";




function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories/>
      
      <FeaturedProducts />
      <Footer />
      <FlashSale/>
      <WhyChooseUs/>
      <Rate/>
      <Newsletter/>
    </>
  );
}

export default Home;