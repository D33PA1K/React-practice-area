import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Fetchempid = () => {

    let [emp, setemp] = useState({})
    let pardata = useParams()

    useEffect(()=> {
        getbyid();
    },[]);
    const getbyid = async ()=> {
           let e=await fetchbyid(pardata.id);
           setemp(e);
    }
  return (
    <div>

        <h1>{emp.name}</h1>
    </div>

  )
}

export default Fetchempid