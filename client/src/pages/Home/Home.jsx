import Hero from "../../components/home/Hero";
import Categories from "../../components/home/Categories";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import CTA from "../../components/home/CTA";


function Home(){

  return (

    <div className="bg-slate-950 text-white min-h-screen">

      <Hero />

      <Categories />

      <FeaturedProducts />

      <WhyChooseUs />

      <CTA />

    </div>

  );

}


export default Home;