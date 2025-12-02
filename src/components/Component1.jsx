import React,{useContext} from 'react'
import Themecontext from '../createContext/Themecontext'


const Component1 = () => {
    const {theme,togle}=useContext(Themecontext)
    return(
        <>
       
        <div style={{backgroundColor:"orangered",height:"40px"}}>
            <ul>
                <li>home</li>
                <li>about</li>
                <li>product</li>
                <li>support</li>
                  <button onClick={togle} className='themebtn'
              style={{border:theme === "light"?"2px solid blue":"none",background:theme === "light"?"white":"black",
                      color:theme === "light"?"black":"white"
              }}>theme</button>
            </ul>

        </div> </> 
    )
}
export default Component1