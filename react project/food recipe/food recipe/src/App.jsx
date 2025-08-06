import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Nav from './components/nav'
import Home from './components/pages/home';
import Favorites from './components/pages/favorites';
import { Route, Routes } from 'react-router-dom';
import Details from './components/pages/details';
import { useState } from 'react';

function App() {
  
  const [selectedTab, setSelelctedTab] = useState('Home')
  return (
    <>
    <Nav  selectedTab={selectedTab} setSelelctedTab={setSelelctedTab}/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/favorites' element={<Favorites/>}></Route>
        <Route path='recipe-item/:id' element={<Details/>}></Route>
      </Routes>
     
    </>
  )
}

export default App
