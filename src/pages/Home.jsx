import React from 'react'
import Hero from '../components/Hero'
import WhyChoose from '../components/WhyChoose'
import Programmes from '../components/Programmes'
import About from '../components/About'
import Admissions from '../components/Admissions'
import Reviews from '../components/Reviews'
import Gallery from '../components/Gallery'
import Location from '../components/Location'

const Home = () => {
  return (
    <main>
      <Hero />
      <WhyChoose />
      <Programmes />
      <About />
      <Admissions />
      <Reviews />
      <Gallery />
      <Location />
    </main>
  )
}

export default Home
