// Hamne render karwaya hi nahi isliye toh nested page nahi khul raha hai
import { Outlet,Link } from "react-router";

export default function Detail(){
    return(
        <>
        {/* nav link for the nested routing */}
        <nav>
            <Link to="/Detail">Detail</Link>
            <Link to="Hello">Hello</Link>
            <Link to="Hi">Hi</Link>
        </nav>
{/*  ye nav wala browserrouter ke andar hi hai because detail wal first.js mein browser router mein hai therefore ye automatically browser router mein hai */}

        {/* <Outlet></Outlet>  Welcome to the Hello/Hi page upar aayega Detail ke */}
        <h1> Welcome to the Detail PAGE.</h1>
         {/* mein chahta hun Zero.js wala file bhi iske sath khul jaye  */}
            <Outlet></Outlet>  
            {/* ye render karne mein help karta hai ya catch karta hai kon sa display karna hai*/}
        </>
        
    )
}