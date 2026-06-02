import { configureStore } from '@reduxjs/toolkit';
import useReducer from './userSlice';
import moviesSlice from './movieSlice';

const appStore = configureStore({
  reducer: {
    user: useReducer,
    movies: moviesSlice.reducer,
  },
});
export default appStore;
