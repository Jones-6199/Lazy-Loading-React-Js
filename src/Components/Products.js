import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

export default function Products() {
  const navigate = useNavigate()
  return (
    <div>
        

<div>
            <label for="search">Search</label>
            <input type='text' placeholder='Search...' id='search' />
</div>
<br/>
<br/>


    <Link to='features' >Features</Link>
    <Link to="news" >News</Link>
    <Outlet/>


<button  onClick={() => navigate('/home')}>Go Back?</button>
    </div>
  )
}
