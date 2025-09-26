import React, { useState } from 'react'

export default function MyUseState() {

         const   [quantity , setquantity]= useState(0)

  


         const    lessQuantity=()=>{

            if(quantity>0){
                setquantity(quantity-1)

            }
            }

  return (
    <div>


       

        <h1>Quantity : {quantity} </h1>


        <button onClick={changeCity} >CHANGE city</button>
        <button onClick={()=>{setquantity(quantity+1)}} >+</button>
        <button onClick={lessQuantity} >-</button>

    </div>
  )
}
