import { Link } from "react-router-dom"
import Datas from "./Datas"
const ShowUsers = ()=>{
    let mydata = Datas();
    return (
        <>
        <h1>I am the Show User</h1>
        {
            mydata.map((i)=>(
                <li key={i.id}><Link to={`/showusers/${i.id}`}>{i.name}</Link></li>
            ))
        }
        </>
    )
}
export default ShowUsers