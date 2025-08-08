import React from 'react'
import Navbar from '../component/Navbar'
import { Outlet } from 'react-router'
import Footer from '../component/Footer'
import { Helmet } from 'react-helmet-async'

const DetailsLayout = () => {
  return (
    <div>
<Helmet>
  <title>Company details</title>
</Helmet>
        <header>
            <Navbar></Navbar>
        </header>
        <main>
            <Outlet></Outlet>
        </main>
        <Footer></Footer>
      
    </div>
  )
}

export default DetailsLayout
