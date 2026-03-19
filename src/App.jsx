import React from 'react'
import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import About from './sections/About'
import Projects from './sections/Projects'
import Contacts from './sections/Contacts'

const App = () => {
  return (
    <div className='container mx-auto max-w-7xl'>
      <Navbar/>
      <Hero/>
      <About/>
      <Contacts/>
      <div className='min-h-screen'></div>
    </div>
  )
}

export default App