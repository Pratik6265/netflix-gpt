import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

const MainContainer = () => {
  const movies = useSelector(state => state.movies?.nowPlayingMovies);
  if (!movies) return null;
  const mainMovie = movies[0];
  const {original_title, overview} = mainMovie;

  return (
    <div>
      <VideoBackground movieId={mainMovie.id} />
      <VideoTitle title={original_title} description={overview} />
    </div>
  )
}
export default MainContainer