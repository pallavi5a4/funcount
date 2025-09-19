import React, { useState } from 'react'

function Funcount() {
 const[count,setount]=  useState(0)
 function inc(){
    setount(count+1)
 }
 const dec=()=>{
    if(count>0)
        setount(count-1)
 }
 const rst=()=>{
    setount(0)
 }
  return (
    <div>
      <h1>Funcount:{count}</h1>
      <button onClick={inc}>increment</button>
       <button onClick={dec}>decrement</button>
       <button onClick={dec}>reset</button>
    </div>
  )
}

export default Funcount
