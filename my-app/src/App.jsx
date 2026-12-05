import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import SecondPage from "./Components/SecondPage";


//functional component is a function that returns a jsx element
function App() {
  return (
    <div>
      <Navbar /> 
      <Hero />
      <SecondPage />
    </div>
 
  );
}

export default App; 