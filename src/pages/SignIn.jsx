import React, { useState } from 'react'
import { AddEmp } from './Api'

const SignIn = () => {

    let[emp, setemp] = useState({
        name:"",
         email:"",
         password:""
    })

    const handlchg = (e)=> {
        setemp(
            {
               ...emp,[e.target.name]:e.target.value
            }
            
        )
        console.log(emp);
    }

    const sub= async(e)=> {
        e.preventDefault()
        await AddEmp(emp)
    }
  return (
    <>
    <h1>Add Emp</h1>
    <form onSubmit={sub}>
        <label >Enter Name:</label>
        <input name="name" value={emp.name} onChange={handlchg} />
        <button type="submit">Submit</button>
    </form>
    </>
  )
}

export default SignIn