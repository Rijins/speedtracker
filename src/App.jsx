import { useState } from 'react'
import './App.css'

function App() {

  const [speed, setSpeed] = useState('')
  const [distance, setDistance] = useState('')
  const [time, setTime] = useState('')
  const [result, setResult] = useState('')

      
  const calculate = () => {
    if (speed && time) {
      setResult(`Distance = ${speed* time}`)
      setSpeed('')
      setTime('')

    
    }


    else if (distance && time) {
      setResult(`Speed = ${distance / time}`)
      setDistance('')
      setTime('')
    }


    else if (speed && distance) {
      setResult(`Time = ${(distance / speed)*60}min`)
      setSpeed('')
      setDistance('')
    }


    else {
      setResult('Please enter a value')
    }

  }

  return (
    <>
    <div className="container">
      <h1 className='header'>Enter any of two</h1>
      <input className='inp' type="number"placeholder='Enter Speed' value={speed}  onChange={(e) => setSpeed(e.target.value)}/>

      <input
        className='inp' type="number"  placeholder='Enter Distancee' value={distance} onChange={(e) => setDistance(e.target.value)}  />

      <input
        className='inp' type="number" placeholder='Enter time' value={time}  onChange={(e) => setTime(e.target.value)}  />

      <button className='btn' onClick={calculate}>
        Calculate
      </button>
     
     <h3 className="result">{result}</h3>
    </div>
      

     
    </>
  )
}

export default App