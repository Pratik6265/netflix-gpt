import { useDispatch } from 'react-redux';
import { addUpcomingMovies } from '../utils/movieSlice';
import { API_CALL } from '../utils/constant';
import { useEffect } from 'react';

export const useUpcomingMovies = () => {
  const dispatch = useDispatch();
  const url = 'https://api.themoviedb.org/3/movie/upcoming?page=1';
  
  useEffect(() => {
    const getUpcoming = async () => {
      try {
        const data = await fetch(url, API_CALL);
        const json = await data.json();
        if (json.results) {
          dispatch(addUpcomingMovies(json.results));
        } else {
          console.error('No results in API response:', json);
        }
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      }
    };
    
    getUpcoming();
  }, [dispatch, url]);
};

export default useUpcomingMovies;
