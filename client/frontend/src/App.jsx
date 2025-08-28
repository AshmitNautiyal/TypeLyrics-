import { useState } from 'react'
import React from 'react'
import { BrowserRouter, Route , Routes } from 'react-router-dom'
import HomePage from './Components/HomePage'
import TypingPage from './Components/TypingPage'
import ResultPage from './Components/ResultPage'


function App() {
 return(
   <BrowserRouter>
      <Routes>
        <Route path='/' exact element = {<HomePage />}/>
        <Route path='/type' element = {<TypingPage />}/>
        <Route path='/results' element = {<ResultPage />}/>
        </Routes>  
   
   </BrowserRouter>
)}

export default App
