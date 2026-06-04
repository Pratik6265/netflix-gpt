import React from 'react'
import { IMAGE_BASE_URL } from '../utils/constant'

const MoviesCard = ({poster_path}) => {
  return (
    <div className='w-36 px-0.5'>
        <img src={IMAGE_BASE_URL + poster_path} alt="image_path" />
    </div>
  )
}

export default MoviesCard