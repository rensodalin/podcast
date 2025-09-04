import React from 'react'

const PodcastDetail = ({params} : {params : {podcastId :string}}) => {
  return (
    <div>
      <p className='text-white-1'>Podcastdetail for {params.podcastId}</p>
    </div>
  )
}

export default PodcastDetail
