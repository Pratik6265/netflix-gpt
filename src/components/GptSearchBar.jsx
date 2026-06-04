import React from 'react'
import { useSelector } from 'react-redux'
import { LANG } from '../utils/constant'

const GptSearchBar = () => {

  const langKey = useSelector(
    (store) => store.config.lang
  );

  return (
    <div className='flex pt-[10%] items-center justify-center p-3 gap-4 py-8'>
      <form className='flex items-center gap-4 bg-black bg-opacity-90 px-6 py-4'>

        <input
          type="text"
          className='border border-gray-300 rounded-lg py-2 px-4 w-10/12 focus:outline-none focus:ring-2 focus:ring-blue-500'
          placeholder={LANG[langKey].searchPlaceholder}
        />

        <button
          type='submit'
          className='py-2 px-4 bg-red-600 text-white rounded-lg'
        >
          {LANG[langKey].search}
        </button>

      </form>
    </div>
  )
}

export default GptSearchBar