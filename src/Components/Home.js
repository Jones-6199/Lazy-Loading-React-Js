import React from 'react'
import { useNavigate } from 'react-router-dom'


export default function Home() {
    const navigate = useNavigate()
  return (
    <>
    <h1>Home</h1>
 
    <button onClick={() => navigate('/ConfirmationOrder')}  >
        Orders Confirmed?
    </button>


    <button
    onClick={() => navigate('/OrdersNotConfirmed')}
    >Order Not Confirmed?</button>
    </>
  )
}
