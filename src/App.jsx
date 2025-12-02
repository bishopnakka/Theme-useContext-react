import React, { useState } from "react";
import './App.css';
import Themecontext from "./createContext/Themecontext";
import Component from "./components/Component";

const App = () => {
  const [theme,settheme]=useState("light");
  const togle= () =>{
    settheme(theme === "light"? "dark":"light")
  }
  return (
    <div className={`app ${theme}`}>
      <Themecontext.Provider value={{theme,togle}}>
       <Component />
      </Themecontext.Provider>
    </div>
  )
}
export default App

