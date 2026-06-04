import React from 'react'
import { useSelector } from 'react-redux'
import { LANG } from '../utils/constant'

const GptMovieSuggestion = () => {

  const langKey = useSelector(
    (store) => store.config.lang
  );

  return (
    <div className='text-white text-center text-2xl mt-6'>
      {LANG[langKey].suggestions}
    </div>
  )
}

export default GptMovieSuggestion