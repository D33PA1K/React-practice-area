import { useDispatch, useSelector } from "react-redux";
import { addbyvalue, increment , decrement } from "./counterSlice";
function Counter () {
const count = useSelector ((state)=> {
    state.counterSample.value
})
const dispatch = useDispatch();
return (
    <>
    <h1>The Count is {count}</h1>
    <button onClick={()=>dispatch(increment())}>increment</button>
    <button onClick={()=>dispatch(decrement())}>Decrement</button>
    <button onClick={()=>dispatch(addbyvalue(100))}>ADD BY VALUE 100</button>
    </>
)
}

export default Counter