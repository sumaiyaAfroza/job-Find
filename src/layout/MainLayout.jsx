
import React from 'react'
import Navbar from '../component/Navbar'

import Footer from '../component/Footer'
import Banner from '../component/Banner'
import Companies from '../pages/Companies'
import ExtraSection from '../component/ExtraSection'
import { Helmet } from 'react-helmet-async'



const MainLayout = () => {
  return (

    <div  className="min-h-screen bg-gradient-to-b from-sky-100 via-indigo-100 to-white">
    <Helmet>
<title>Home</title>
    </Helmet>
       
        <header >
            <Navbar></Navbar>
           <Banner></Banner>
        </header>

        <main>
         
            <Companies></Companies>
        </main>
        <section>
          <ExtraSection></ExtraSection>
        </section>

        <footer>
            <Footer></Footer>
        </footer>
      
    </div>
  )
}

export default MainLayout
