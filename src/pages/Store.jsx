import { configureStore } from "@reduxjs/toolkit";
import myStoreReducer from './counterSlice'
const store = configureStore( {
    reducer:{ counterSample: myStoreReducer}
})

export default store