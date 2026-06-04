import { useDispatch } from 'react-redux';
import { addTopRatedMovies } from '../utils/movieSlice';
import { API_CALL } from '../utils/constant';
import { useEffect } from 'react';

export const useTopRatedMovies = () => {
  const dispatch = useDispatch();
  const url = 'https://api.themoviedb.org/3/movie/top_rated?page=1';
  
  useEffect(() => {
    const getTopRated = async () => {
      try {
        const data = await fetch(url, API_CALL);
        const json = await data.json();
        if (json.results) {
          dispatch(addTopRatedMovies(json.results));
        } else {
          console.error('No results in API response:', json);
        }
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      }
    };
    
    getTopRated();
  }, [dispatch, url]);
};

export default useTopRatedMovies;
