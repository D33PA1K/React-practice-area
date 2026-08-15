import { useParams } from "react-router-dom";

const Users=()=>{

    let myurlData= useParams()
    return(

        <>
        <h1> users {myurlData.a}</h1>
        </>
    )
}

export default Users;