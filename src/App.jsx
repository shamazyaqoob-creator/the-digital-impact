import { useEffect, useState } from 'react';
//  import react from './assets/12.png';

import Navbar from './component/navbar/navbar'
import Home from './component/home/home';
import Footer from './component/footer/footer';
import { Route, Routes, ServerRouter } from 'react-router-dom';
import About from './component/about/about';
import Services from './component/services/services';
import Portfolio from './component/portfolio/portfolio';









 function App() {
   const [count, setCount] = useState(0)
  
//   let std_name = ["shamaz", "ali", "raza","jaffer"]
//   const updatevalue =()=>{
//     setCount(count + 1)


    
//   }

//    const lessvalue =()=>{
//     setCount(count - 1)}
    


  return (
    <>
        <Navbar />





      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<Services />} />

        <Route path='/about' element={<About />} />
        <Route path='/portfolio' element={<Portfolio/>} />

      </Routes> 
      <Footer /> 
      {/* <p> welcome come back {std_name}</p>
      <ul>
        {
          std_name.map((name) => <li>{name}</li>)
        }
      </ul>
      {/* <button>Click to show students list</button> */}
      {/* <span>{count}</span>
      <button onClick={updatevalue}>click me </button>
      <button onClick={lessvalue}>click me </button> */} 
      
      




    </>
  )
}
export default App;





