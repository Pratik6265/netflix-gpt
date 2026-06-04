import React from 'react'
import { useSelector } from 'react-redux'
import GptSearchBar from './GptSearchBar'
import GptMovieSuggestion from './GptMovieSuggestion'
import Header from './Header'
import { MOVIES_POSTER, LANG } from '../utils/constant'

const GptSearch = () => {

  const langKey = useSelector(
    (store) => store.config.lang
  );

  return (
    <div>
      <div className="absolute -z-10 w-screen">
        <Header />
        <img
          src={MOVIES_POSTER}
          alt="logo"
        />
      </div>

      <h1 className='text-white text-center text-4xl pt-24'>
        {LANG[langKey].title}
      </h1>

      <GptSearchBar />
      <GptMovieSuggestion />
    </div>
  )
}

export default GptSearch