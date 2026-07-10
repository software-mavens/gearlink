import Navbar from "../components/Navbar/Navbar.jsx";
import Hero from "../components/Hero/Hero.jsx";
import Waitlist from "../components/Waitlist/Waitlist.jsx";
import Footer from "../components/Footer/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Waitlist />
      <Footer />
    </>
  );
}

export default Home;