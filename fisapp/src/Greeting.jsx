import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <h3>Hello Gandu Alias {props.n} age is {props.a} </h3>
      <h3>My fav color is {props.favcol}</h3>
    </div>
  )
}
