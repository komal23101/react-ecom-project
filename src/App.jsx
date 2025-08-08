
import {Routes, Route } from 'react-router-dom'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './component/Navbar'
import ProductDetail from './pages/ProductDetail'

function App() {

  return (
    <>

    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/product/:id" element={<ProductDetail/>}/>
    </Routes>
      
     
    </>
  )
}

export default App
