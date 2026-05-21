import { useDispatch } from 'react-redux';
import { addNowPlayingMovies } from '../utils/movieSlice';
import { API_CALL } from '../utils/constant';
import { useEffect } from 'react';

export const useNowPlayingMovies = () => {
  const dispatch = useDispatch();
  const url = 'https://api.themoviedb.org/3/movie/now_playing?page=1';
  const getNowPlaying = async () => {
    const data = await fetch(url, API_CALL);
    const json = await data.json();
    dispatch(addNowPlayingMovies(json));
  };

  useEffect(() => {
    getNowPlaying();
  }, []);
};

export default useNowPlayingMovies;
