import { useDispatch } from 'react-redux';
import { addNowPlayingMovies } from '../utils/movieSlice';
import { API_CALL } from '../utils/constant';
import { useEffect } from 'react';

export const useNowPlayingMovies = () => {
  const dispatch = useDispatch();
  const url = 'https://api.themoviedb.org/3/movie/now_playing?page=1';
  
  useEffect(() => {
    const getNowPlaying = async () => {
      try {
        const data = await fetch(url, API_CALL);
        const json = await data.json();
        if (json.results) {
          dispatch(addNowPlayingMovies(json.results));
        } else {
          console.error('No results in API response:', json);
        }
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      }
    };
    
    getNowPlaying();
  }, [dispatch, url]);
};

export default useNowPlayingMovies;
