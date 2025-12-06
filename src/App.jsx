import { useState } from 'react'
import './App.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ShowcaseFeatureSection from './components/ShowcaseFeatureSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className=''>
         <Nav/>
         <Hero/>
         <ShowcaseFeatureSection />
      </div>
    </>
  )
}

export default App
