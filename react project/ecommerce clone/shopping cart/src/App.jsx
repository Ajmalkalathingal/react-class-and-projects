
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import Cart from './pages/cart'
import Home from './pages/home'
import Header from './components/header'

function App() {


  return (
    <>
    <Header/>
       <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/cart" element={ <Cart/> } />
      </Routes>
    </>
  )
}

export default App
