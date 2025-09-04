import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    <Header />
    {/* outlet change hota hai dusre components se */}
    <Outlet /> 
    </>
  )
}

export default Layout
