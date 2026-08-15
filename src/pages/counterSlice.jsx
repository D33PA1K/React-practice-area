import { createSlice } from "@reduxjs/toolkit";

const initialvalue ={
    value:0
}
const counterSlice  = createSlice({

    name:"counterSample",
    initialState:initialvalue,

    reducers:{
        increment: (state)=>{
            state.value+=1;
        },
        decrement: (state)=>{
            state.value-=1
        },
        addbyvalue:(state, action) =>{
            state.value+=action.payload;
        }
    }
});

export const {increment , decrement , addbyvalue}= counterSlice.actions

export default counterSlice.reducer