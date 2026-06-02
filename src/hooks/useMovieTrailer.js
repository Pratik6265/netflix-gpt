import { useDispatch } from 'react-redux';
import { API_CALL } from '../utils/constant';
import { getTrailerVideo } from '../utils/movieSlice';
import { useEffect } from 'react';

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();
  const getMovieVideos = async () => {
    try {
      const url = `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`;
      const response = await fetch(url, API_CALL);
      const json = await response.json();
      const filterData = json.results?.filter(
        (video) => video.type === 'Trailer' && video.site === 'YouTube'
      );
      const trailer =
        filterData?.length > 0 ? filterData[0] : json.results?.[0];
      dispatch(getTrailerVideo(trailer));
    } catch (error) {
      console.error('Error fetching trailer:', error);
    }
  };

  useEffect(() => {
    if (movieId) {
      getMovieVideos();
    }
  }, [movieId]);
};

export default useMovieTrailer;
