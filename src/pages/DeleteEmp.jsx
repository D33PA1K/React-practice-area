import { useState } from "react"
import { deleteempid } from "./Api"


const DeleteEmp = ()=> {
    let[emp, setemp]= useState("")

    const upemp = (e)=> {
        setemp(e.target.value)
    }

    const removeemp =  async()=>{
        if(emp===""){
            console.log("enter empid")
        }
        else {
            let data = await deleteempid(emp)
            alert(data)
        }
    }
    function handlesub(e){
        e.preventDefault()
        removeemp()
    }
    return (
        <>
        <form onSubmit={handlesub}>
            <label>Enter emp id</label>
            <input type="number" value={emp} onChange={upemp} />
            <button type="submit">Submit</button>
        </form>
        </>
    )
}

export default DeleteEmp