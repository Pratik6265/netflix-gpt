import { configureStore } from '@reduxjs/toolkit';
import useReducer from './userSlice';
import moviesSlice from './movieSlice';
import gptSlice from './gptSlice';
import configSlice from './configSlice';

const appStore = configureStore({
  reducer: {
    user: useReducer,
    movies: moviesSlice.reducer,
    gpt: gptSlice,
    config: configSlice
  },
});
export default appStore;
