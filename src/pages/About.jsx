import { useNavigate } from "react-router-dom"

const About=()=>{

    let nav= useNavigate()
    function go()
    {
            nav('/dashboard')
    }
    return (

        <>
        <h1> about</h1>

        <button onClick={go}>go to dashboard</button>
        </>
    )
}

export default About