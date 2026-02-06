import React from 'react'
import Navbar from '../Components/Navbar'
import Contactcom from '../Components/ContactPag'
import Footer from '../Components/Footer'
import ContHero from '../Components/ContHero'

const Contact = () => {
  return (
    <div className='mt-18'>
        <Navbar/>
        <ContHero/>
        <Contactcom/>
        <Footer/>
    </div>
  )
}

export default Contact