import React from 'react'

const VideoTitle = ({ title, description }) => {
  return (
    <div className=" w-screen aspect-video pt-[25%] px-24 absolute top-0 left-0 text-white bg-gradient-to-r from-black">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-lg w-1/4">{description}</p>
      <div>
        <button className="bg-gray-400 text-white px-4 py-2 text-xl m-2 w-30 rounded hover:bg-opacity-80">▶ Play</button>
        <button className="bg-gray-500 text-white px-4 py-2 text-xl rounded">ⓘ More Info</button>
      </div>
    </div>
  )
}

export default VideoTitle