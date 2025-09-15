import { useState } from 'react'

import './App.css'
import Signin from './components/signin';
import Signup from './components/signup';
import { Routes, Route } from 'react-router-dom';
import DetailPage from './components/details';



function App() {


  return (
    <>

      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path='/details/:name/:email' element={<DetailPage />} />
      </Routes>


    </>
  )
}

export default App;
