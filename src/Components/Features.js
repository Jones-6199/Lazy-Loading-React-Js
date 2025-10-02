import React, { use } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Features() {
    const navigate = useNavigate()
  return (
    <div>
        <h1>Features Of Products </h1>


        <button onClick={() => navigate('/Products')}> 
            Go Back?
        </button>
    </div>
  )
}
