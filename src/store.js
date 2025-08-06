import { configureStore } from "@reduxjs/toolkit";
import itemReducer from "./Features/itemSlice";
import priceReducer from "./Features/priceSlice";
import './index.css';
import './App.css';

export const store= configureStore({
    reducer:{
        itemReducer,
        priceReducer
    }
});
