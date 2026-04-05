//Question 1
/*import Users from "./components/Users";
export default function App() {
  return (
    <div>
      <Users/>
    </div>
  );
} */

//Question 2
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import User from "./pages/User";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter> 
    <Navbar/>
    
    <Routes>
      <Route path="/" element= {<Home/>} /> 
      <Route path="/about" element= {<About/>} />
      <Route path="/contact" element= {<Contact/>} />
      <Route path="/user/:id" element= {<User/>} />
       <Route path="*" element= {<NotFound/>} />

      </Routes>
      </BrowserRouter>
  );
} 

//Question 4
/*import Counter from "./components/Counter";
export default function App() {
  return (
    <div>
      <Counter/> 
    </div>
  );
} */



