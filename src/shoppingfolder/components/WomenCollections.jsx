import React from 'react'

const WomenCollections = (props) => {
    const {title, image1, image2, image3, image4, image5, image6} = props.LadiesFashion
  return (
    <div>
      <h1>{title}</h1>
      <div className='bannerBox'>
        <img src="assets\GentsBanner.gif"  alt='banner'/>
      
      </div>
      <div className="menImages">

    <img src={image1} alt={title} />
    <img src={image2} alt={title} />
    <img src={image3} alt={title} />
    <img src={image4} alt={title} />
    <img src={image5} alt={title} />
    <img src={image6} alt={title} />
</div>
    </div>
  )
}

export default WomenCollections
