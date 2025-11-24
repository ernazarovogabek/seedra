import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Allproducts from './page/Allproducts'
import Aboutseedra from './page/Aboutseedra'
import Contact from './page/Contact'
import Ourblog from './page/Ourblog'

import Layout from './Components/Layout'
import Banner from './Components/Banner'
import Cards from './Components/Cards'
import CardsPage from './page/CardsPage'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route index element={<Cards />} />
          <Route path="/allproducts" element={<Allproducts />} />
          <Route path="/aboutseedra" element={<Aboutseedra />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ourblog" element={<Ourblog />} />

         <Route path='/banner' element={<Banner/>} />
          <Route path="cardspage" element={<CardsPage />} />

        </Route>
      </Routes>
    </>
  );
}

export default App;
