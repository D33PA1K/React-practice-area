const URL = "http://loalhost:8080/emp";

export const Findallemp = async()=> {
       let datas = await fetch(`${URL}/allemp`);

       if(!datas.ok){
        alert("No values Not");
       }

       return datas.json()
}

export const fetchbyid = async(empno) => {
    let data = await fetch(`${URL}/allemp/{id}`)

    if(!data.ok){
        alert("No user not")
    }
    return data.json()
}

export const insertEmp=async (emplpoyee)=>{
           let datas=  await   fetch(`${BASEURL}/newemp`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(emplpoyee)
           })
 
           if(!datas.ok)
           {
            alert("not stored")
           }
 
           return await datas.json()
}


export const  deleteempid = async ()=> {
    let datas = await fetch(`${URL}/empdel/{id}`,{
        method:"DELETE"
    })
    if(!datas.ok)
    {
        alert("No user Found")
    }

    return  datas.text
}
