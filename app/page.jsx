import Navbar from "../component/navbar";
import Herosection from "../component/herosection";
import Book from "../component/book";
import About from "../component/about";
import Contact from "../component/contact";
import Footer from "../component/footer";

export default function Landingpage() {
  return (
    <>
      <Navbar />
      <Herosection />
      <Book />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
