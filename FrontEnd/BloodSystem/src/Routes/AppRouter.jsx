import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import RegisterPage from '../Pages/RegisterPage'
import HomePage from '../Pages/HomePage'
import NotFoundPage from '../Pages/NotFoundPage'
import LoginPage from '../Pages/LoginPage'
import DonateBloodPage from '../Pages/DonateBloodPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<HomePage/>}/>
            <Route path='*' element={<NotFoundPage/>}/>
            <Route path='/register' element={<RegisterPage/>}/>
            <Route path='/login' element={<LoginPage/>}/>
            <Route path='/donateblood' element={<DonateBloodPage/>}/>
        </Routes>
    </BrowserRouter>
  )
}
