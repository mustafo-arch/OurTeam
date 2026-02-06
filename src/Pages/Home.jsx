import About from '../Components/About'
import Card from '../Components/Card'
import ContactUs from '../Components/Contact'
import Footer from '../Components/Footer'
import Hero from '../Components/Hero'
import Navbar from '../Components/Navbar'
import Number from '../Components/Number'
import img from '../assets/circle-scatter-haikei.svg'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Number/>
        <About/>
        <Card/>
        <ContactUs/>
        <img src={img} alt="" />
        <Footer/>
    </div>
  )
}

export default Home