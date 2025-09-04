import React from 'react'
import Header from './Header'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()
  const handleSubmit = () => {
    navigate(-1)
  }

  return (
    <>
    <h1>About</h1>
        <button onClick={handleSubmit} style={{color : "white"}}>Go to previous page</button>
    </>
  )
}

export default About