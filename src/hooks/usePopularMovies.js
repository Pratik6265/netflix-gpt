import { useDispatch } from 'react-redux';
import { addPopularMovies } from '../utils/movieSlice';
import { API_CALL } from '../utils/constant';
import { useEffect } from 'react';

export const usePopularMovies = () => {
  const dispatch = useDispatch();
  const url = 'https://api.themoviedb.org/3/movie/popular?page=1';
  
  useEffect(() => {
    const getPopular = async () => {
      try {
        const data = await fetch(url, API_CALL);
        const json = await data.json();
        if (json.results) {
          dispatch(addPopularMovies(json.results));
        } else {
          console.error('No results in API response:', json);
        }
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      }
    };
    
    getPopular();
  }, [dispatch, url]);
};

export default usePopularMovies;
