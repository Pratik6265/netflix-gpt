import React from 'react'
import MoviesCard from './MoviesCard'

const MoviesList = ({ title, movies = [] }) => {
    if (!movies || movies.length === 0) return null;

    return (
        <div className='px-6'>
            <h1 className='text-2xl font-bold py-4 text-white'>{title}</h1>
            <div className='flex overflow-x-scroll scrollbar-hide'>
                <div className='flex'>
                    {movies.map(movie => <MoviesCard key={movie.id} poster_path={movie.poster_path} />)}
                </div>
            </div>
        </div>
    );
};

export default MoviesList
