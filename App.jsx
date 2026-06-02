import React, { useCallback, useMemo, useState } from "react";
import TicketBook from "./src/Components/TicketBook";
import "./App.css"
import ApiCallOne from "./src/Components/ApiCallOne";
import ApiTwoComp from "./src/Components/ApiTwoComp";
import Exampletwo from "./src/Components/Exampletwo";
import Form from "./src/Components/Form";
import Home from "./src/Components/Home";
import Product from "./src/Components/Product ";
import About from "./src/Components/About";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import MovieBook from "./src/Components/MovieBook";
import ProductDetails from "./src/Components/ProductDetails";

function App() {

  const [islog, setislog] = useState(true)

  const [names, setnames] = useState("")

  const handlelog = () => {
    setislog(false)
  }

  const handlemultiply = useCallback((no1, no2) => {
    let a = no1 * no2
    return a
  }, [])

  return (
    <BrowserRouter>
      <div>
        {/* <h1>Today</h1>
         <MovieBook /> */}

        {/* name="Fight Club" rating="9"  setnames={ setnames}/>
           <MovieBook name="Tokyo Revengers" rating="8.5"   setnames={ setnames}/>
          */}
        {/* Props is used to pass a data from parent comp to chid comp */}
        {/* <TicketBook/> */}

        {/* <ApiCallOne/> */}
        {/* { islog ? <ApiCallOne/> :null} */}
        {/* <button onClick={handlelog}>Logout</button> */}

        {/* <ApiTwoComp/> */}
        {/* <Form/> */}
        {/* <Exampletwo/> */}

        {/* <Link to="/">Home</Link>

      <Link to="/Product">Product</Link>

      <Link to="/About">About</Link>

      <Routes>

        <Route path="/" element={<Home />}/>
      
        <Route path="/Product" element={<Product />}/>
        
        <Route path="/About" element={<About/>}/>

      </Routes> */}

      <ProductDetails/>

      </div>
    </BrowserRouter>
  )
}

export default React.memo(App)