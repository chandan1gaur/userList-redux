import { createSlice, nanoid } from "@reduxjs/toolkit";


const UserSlice = createSlice({
  name: "users",
  initialState: {
    list: []
   
  },
  reducers: {
    addUser:{
        reducer(state,action){
            state.list.push(action.payload);
        },
        prepare(user){
            return {payload:{id:nanoid(), ...user}}
        }

    },
    updateUser(state,action){
        const {id, changes} = action.payload;
        const idx = state.list.findIndex(user => user.id === id);
        if(idx !== -1){
            state.list[idx] = {...state.list[idx], ...changes};
        }
    },
    deleteUser(state,action){
       state.list = state.list.filter(user => user.id !== action.payload);
    },
  },
});

export const { addUser, updateUser, deleteUser } = UserSlice.actions;

export default UserSlice.reducer;