import React from 'react'
import './Hero.css'
import Card from '../Card/Card'
import car1 from '../../assets/car1.jpg'
import car2 from '../../assets/car2.jpg'
import car3 from '../../assets/car3.jpg'
function Hero() {
  return (
    <div className='hero'>
      <Card name="Lamborghini" price="Rs 3.9Cr" imageUrl={car3} />
      <Card name="Range Rover" price="Rs 2.9Cr" imageUrl={car2}/>
      <Card name="BMW" price="Rs 1.9Cr" imageUrl={car1}/>
    </div>
  )
}

export default Hero
