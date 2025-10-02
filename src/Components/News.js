import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function News() {
    const navigate = useNavigate()
  return (
    <div>
        <h1>News of products</h1>
    <button onClick={() => navigate('/Products')} >Go Back?</button>
    </div>
  )
}
