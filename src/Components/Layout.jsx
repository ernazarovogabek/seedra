import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Slider from './Slider'
import About from './About'
import Blog from './Blog'
import Banner from './Banner'
import Cards from './Cards'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    <Header/>

    <Outlet/>
    <Banner/>
    <Cards/>
    <Blog/>
    <Slider/>
    <About/>

    <Footer/>
    
    </>
  )
}

export default Layout