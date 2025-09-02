import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

// Récupérer toutes les réservations
export const getReservation = createAsyncThunk(
  'reservation/get',
  async () => {
    try {
      let result = await axios.get('http://localhost:5000/reservation/');
      return result;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

// Récupérer les réservations d'un utilisateur spécifique
export const getUserReservations = createAsyncThunk(
  'reservation/getUser',
  async (userId) => {
    try {
      let result = await axios.get(`http://localhost:5000/reservation/user/${userId}`);
      return result;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

// Ajouter une réservation
export const addReservation = createAsyncThunk(
  'reservation/add',
  async (newReservation) => {
    try {
      let result = await axios.post('http://localhost:5000/reservation/add', newReservation);
      return result;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

// Supprimer une réservation
export const deleteReservation = createAsyncThunk(
  'reservation/delete',
  async (id) => {
    try {
      await axios.delete(`http://localhost:5000/reservation/${id}`);
      return id; 
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

// Modifier une réservation
export const editReservation = createAsyncThunk(
  'reservation/edit',
  async ({ id, edited }) => {
    try {
      let result = await axios.put(`http://localhost:5000/reservation/${id}`, edited);
      return result;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
);

const initialState = {
  list: [],
  status: null,
};

export const reservationSlice = createSlice({
  name: 'reservation',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get all reservations
      .addCase(getReservation.pending, (state) => { state.status = 'pending'; })
      .addCase(getReservation.fulfilled, (state, action) => {
        state.status = 'success';
        state.list = action.payload?.data?.reservations || [];
      })
      .addCase(getReservation.rejected, (state) => { state.status = 'fail'; })

      // Get user reservations
      .addCase(getUserReservations.pending, (state) => { state.status = 'pending'; })
      .addCase(getUserReservations.fulfilled, (state, action) => {
        state.status = 'success';
        state.list = action.payload?.data?.reservations || [];
      })
      .addCase(getUserReservations.rejected, (state) => { state.status = 'fail'; })

      // Add reservation
      .addCase(addReservation.pending, (state) => { state.status = 'pending'; })
      .addCase(addReservation.fulfilled, (state, action) => {
        state.status = 'success';
        if (action.payload?.data?.reservation) {
          state.list.push(action.payload.data.reservation);
        }
      })
      .addCase(addReservation.rejected, (state) => { state.status = 'fail'; })

      // Delete reservation
      .addCase(deleteReservation.pending, (state) => { state.status = 'pending'; })
      .addCase(deleteReservation.fulfilled, (state, action) => {
        state.status = 'success';
        state.list = state.list.filter(r => r._id !== action.payload);
      })
      .addCase(deleteReservation.rejected, (state) => { state.status = 'fail'; })

      // Edit reservation
      .addCase(editReservation.pending, (state) => { state.status = 'pending'; })
      .addCase(editReservation.fulfilled, (state, action) => { 
        state.status = 'success';
        // Mettre à jour la réservation dans la liste
        if (action.payload?.data?.reservation) {
          const index = state.list.findIndex(r => r._id === action.payload.data.reservation._id);
          if (index !== -1) {
            state.list[index] = action.payload.data.reservation;
          }
        }
      })
      .addCase(editReservation.rejected, (state) => { state.status = 'fail'; });
  },
});

export default reservationSlice.reducer;
