import React from 'react'
import { Outlet , useSearchParams} from 'react-router-dom'




export default function Users() {

    const [userSearchParams, setParams] = useSearchParams()

    const showActiveUsers = userSearchParams.get("filter") === "active" ;
  return (
    <div>



        <h1>User 1</h1>
        <h1>User 2</h1>
        <h1>User 3</h1>
        <Outlet />



<button onClick={() => setParams({filter: "active" })}>Active Users</button>



<button onClick={() => setParams({})}>Reset Filter</button>
{
    showActiveUsers ? <h1>Active Users here: </h1> : <h1>Showing all users</h1>
}


    </div>
  )
}
