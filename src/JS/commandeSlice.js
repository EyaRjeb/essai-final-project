import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { logout } from './userSlice/userSlice'
import axios from "axios";

// Récupérer les commandes
export const getcommande = createAsyncThunk("commande/get", async () => {
    try {
        let result = await axios.get("http://localhost:5000/commande/");
        return result;
    } catch (error) {
        console.log(error);
    }
});

// Ajouter une commande
export const addcommande = createAsyncThunk("commande/add", async (newcommande) => {
    try {
        let result = await axios.post("http://localhost:5000/commande/add", newcommande);
        return result;
    } catch (error) {
        console.log(error);
    }
});

// Supprimer une commande
export const deletecommande = createAsyncThunk("commande/delete", async (id) => {
    try {
        await axios.delete(`http://localhost:5000/commande/${id}`);
        return id; 
    } catch (error) {
        console.log(error);
    }
});

// Modifier une commande
export const editcommande = createAsyncThunk("commande/edit", async ({ id, edited }) => {
    try {
        let result = await axios.put(`http://localhost:5000/commande/${id}`, edited);
        return result;
    } catch (error) {
        console.log(error);
    }
});

const initialState = {
    commandelist: [],
    status: null,
};

export const commandeSlice = createSlice({
    name: 'commande',
    initialState,
    reducers: {
        // Vider le panier
        clearCart: (state) => {
            state.commandelist = [];
            state.status = null;
        }
    },
    extraReducers: (builder) => {
        builder
        // Get commande
        .addCase(getcommande.pending, (state) => { state.status = "pending"; })
        .addCase(getcommande.fulfilled, (state, action) => {
            state.status = "success";
            state.commandelist = action.payload.data.commandes;
        })
        .addCase(getcommande.rejected, (state) => { state.status = "fail"; })

        // Add commande
        .addCase(addcommande.pending, (state) => { state.status = "pending"; })
        .addCase(addcommande.fulfilled, (state, action) => {
            state.status = "success";
            if (action.payload?.data?.commande) {
                state.commandelist.push(action.payload.data.commande);
            }
        })
        .addCase(addcommande.rejected, (state) => { state.status = "fail"; })

        // Delete commande
        .addCase(deletecommande.pending, (state) => { state.status = "pending"; })
        .addCase(deletecommande.fulfilled, (state, action) => {
            state.status = "success";
            state.commandelist = state.commandelist.filter(c => c._id !== action.payload);
        })
        .addCase(deletecommande.rejected, (state) => { state.status = "fail"; })

        // Edit commande
        .addCase(editcommande.pending, (state) => { state.status = "pending"; })
        .addCase(editcommande.fulfilled, (state, action) => {
            state.status = "success";
            // Mettre à jour la commande dans l'état local
            if (action.payload?.data?.commande) {
                const updatedCommande = action.payload.data.commande;
                const index = state.commandelist.findIndex(c => c._id === updatedCommande._id);
                if (index !== -1) {
                    state.commandelist[index] = updatedCommande;
                }
            }
        })
        .addCase(editcommande.rejected, (state) => { state.status = "fail"; })

        // Réagir à la déconnexion de l'utilisateur
        .addCase(logout, (state) => {
            state.commandelist = [];
            state.status = null;
        })
    },
});

export const { clearCart } = commandeSlice.actions;
export default commandeSlice.reducer;
