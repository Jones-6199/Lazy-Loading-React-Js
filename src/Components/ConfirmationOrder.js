import React from 'react'
import { useNavigate } from 'react-router-dom'


export default function ConfirmationOrder() {


    const navigate = useNavigate()

  return (
    <div>
        <h1
        style={{
            color:'green',
            display:'flex',
            justifyContent:"center",
            alignItems:'center'
        }}
        >Confirmation Order</h1> 


        <button
        onClick={() => navigate(-1)}
        >Back Home?</button>
    </div>
  )
}
