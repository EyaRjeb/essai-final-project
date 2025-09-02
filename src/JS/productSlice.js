import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from "axios";

export const getproduct= createAsyncThunk("product/get",async()=>{
    try{
      let result=axios.get("http://localhost:5000/product/");
      return result 
    } catch(error){
console.log(error)
    }
} )


export const addproduct= createAsyncThunk("product/add",async(newproduct)=>{
    try{
      let result=axios.post("http://localhost:5000/product/add" , newproduct);
      return result 
    } catch(error){
console.log(error)
    }
} )



const initialState = {
  productlist: [],
  status:null,

}


export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  },

  extraReducers: (builder) => {
    builder

    // Get product
    .addCase(getproduct.pending, (state) => {
        state.status= "pending";
    })
    .addCase(getproduct.fulfilled, (state, action) => {
        state.status= "success";
        state.productlist = action.payload.data.product;
    })
    .addCase(getproduct.rejected, (state) => {
        state.status= "fail";
    })

    // Add product
    .addCase(addproduct.pending, (state) => {
        state.status= "pending";
    })
    .addCase(addproduct.fulfilled, (state, action) => {
        state.status= "success";
    })
    .addCase(addproduct.rejected, (state) => {
        state.status= "fail";
    })

  },
})

// Action creators are generated for each case reducer function
export const { } = productSlice.actions

export default productSlice.reducer