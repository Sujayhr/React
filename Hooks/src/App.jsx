import React, { useState, useEffect } from 'react'
import Greeting from './Greeting'

export default function 
() {
  //let name = "Sujay"
  const[name, setName]= useState("Sujay");
  const[color, setColor]= useState("Blue");
  const[count, setCount] = useState(0);

  
//useEffect(() => {
  //  setTimeout(() => {
    //  setCount((count) => count + 1);
    //}, 1000);
  //});


  return (
    <div>
      <Greeting n={name}/>
      <button onClick={() =>setName("SUJAY HR")} > ClICK HERE </button>
      
      <h2>My fav color is {color}</h2>
      <button onClick={()=> setColor("Black")}> Reavel color</button>

      <h2>The count is {count}</h2>
      <button onClick={()=> setCount(count + 1)}> count </button>

      <h2>Time starts now {count}</h2>

    </div>
  )
}

