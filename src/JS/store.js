import { configureStore } from '@reduxjs/toolkit'
import userSlice from './userSlice/userSlice'
import productSlice from './productSlice'
import commandeSlice from './commandeSlice'
import reservationSlice from './reservationSlice'


export const store = configureStore({
  reducer: {
    user:userSlice,
    product:productSlice,
    commande:commandeSlice,
    reservation:reservationSlice
  },
})