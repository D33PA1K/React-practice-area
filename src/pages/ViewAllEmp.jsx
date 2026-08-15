import { useEffect, useState } from "react"
import { Findallemp } from "./Api";

const ViewAllEmp = ()=> {
    let [emp, setemp]= useState([{}]);


    useEffect(()=> {
        loademp();
    },[]);

    const loademp = async()=> {
          let values = await Findallemp();
          setemp(values)
    }
    return (
        <>
        <h1>All Employees</h1>
        {
            emp.map((i)=> (
                <li key={i.id}>{i.name}</li>
            ))
        }
        </>
    )
}

export default ViewAllEmp  