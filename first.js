import React from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter,Routes,Route, Link } from "react-router";
import Home from "./src/Home";
import Contact from "./src/Contact";
import Dashboard from "./src/Dashboard";
import Detail from "./src/Detail";
import Zero from "./src/Zero";
import Hello from "./src/Hello";
import Hi from "./src/Hi";


function App(){

    return(
      <BrowserRouter> 
      {/* // means ki yaha se routing start kar raha hun */}

      {/* yaha header section daal do ye change nahi hoga change bas routes wala hota hai */}

        {/* button ki help se navigate karna hai toh aise karo */}
      <nav>
          <Link to="/">Home</Link>
          <Link to="/Contact">Contact</Link>
          <Link to="/Dashboard">Dashboard</Link>
          <Link to="/Detail">Detail</Link>
      </nav>
      {/* Routes ke bahar wala har page mein dekhega */}

       <Routes>
        {/* routes ke andar jo hai inme se ek hi chalega */}
        {/* / means ki ye default hai Home page hi dekhaye ga */}
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/Contact" element={<Contact></Contact>}></Route>
         <Route path="/Dashboard" element={<Dashboard></Dashboard>}></Route>

         <Route path="/Detail" element={<Detail></Detail>}>
         {/* mujhe chahiye ki jab mein detail wala page open karu toh zero wala page automatically open ho by default */}
          <Route index element={<Zero></Zero>}></Route>
         <Route path="Hello" element={<Hello></Hello>}></Route>
         <Route path="Hi" element={<Hi></Hi>}></Route>
         </Route>
         {/* NESTED ROUTING KE LIYE ANDAR LIKHO Detial wale Route mein */}

         {/* <Route path="/Detail" element={Detail()}></Route> */}
         {/* aise bhi likh sakte hai */}
       </Routes>

        {/* footer section */}
       {/* yaha footer section daal do ye bhi change naho hoga */}
      </BrowserRouter>
    )
}
 

ReactDom.createRoot(document.getElementById('root')).render(<App></App>); 