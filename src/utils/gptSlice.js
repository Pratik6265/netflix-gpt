import { createSlice } from '@reduxjs/toolkit';
import reducer from './userSlice';

const gptSlice = createSlice({
  name: 'GPTSearch',
  initialState: {
    ShowGptSearch: false,
  },
  reducers: {
    toggleGptSearchView: (state, action) => {
      state.ShowGptSearch = !state.ShowGptSearch;
    },
  },
});

export const { toggleGptSearchView } = gptSlice.actions;
export default gptSlice.reducer;
