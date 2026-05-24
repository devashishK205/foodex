import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userdata: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.userdata = action.payload;
    },
    logoutUser: (state) => {
      state.userdata = null;
    },
  },
});

export const { setUser, logoutUser } = userSlice.actions;

export default userSlice.reducer;
