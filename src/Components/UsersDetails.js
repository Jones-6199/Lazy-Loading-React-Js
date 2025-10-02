import React from 'react'
import { useParams } from 'react-router-dom'


export default function UsersDetails() {
    const {userId} = useParams()
    
  return (
    <div>
        <h1>Users Details {userId}</h1>

    </div>
  )
}
