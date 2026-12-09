//component in react is a function that returns JSX. 
// JSX is a syntax extension for JavaScript 
// that allows you to write HTML-like code 
// in your JavaScript files. 
// React components can be either functional
//  or class-based, but functional components
//  are more commonly used in 
// modern React development. 

import React from 'react'

const Header = ({text ,bgColor, textColor}) => {
 
   
    const addstyle = {
    backgroundColor : bgColor,
    color : textColor,
   
   }
  return (
   <header style = {addstyle}>
     <div className='container'>
      
      <div style={{
        display:"flex",
        justifyContent:"space-between",
        alignItem:"center"
      }}>
        <h1>{text}</h1>
        <button style={{padding:"0px 10px"}}>Dark</button>
      </div>
   
    </div>
   </header>
  )
}

export default Header
