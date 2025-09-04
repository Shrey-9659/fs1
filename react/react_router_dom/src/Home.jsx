import React, { useEffect, useState } from 'react'
import Header from './Header'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  useEffect(() => {
    fetch("http://localhost:8080/api/users")
    .then(rawData => rawData.json())
    .then(res => {
      setLoading(false)
      setData(res)
  })
  }, [])
  const handleSubmit = () => {
    navigate("/about")
  }
  if(loading) return <h3>Loading Data...</h3>
  return (
    <>
    <h1>All Users Coming From Backend : </h1>
    {data.map((user, index) => (
      <p key={index}>{user.name}</p>
    ))}
    <button onClick={handleSubmit} style={{color : "white"}}>Go to about</button>
    </>
  )
}

export default Home

