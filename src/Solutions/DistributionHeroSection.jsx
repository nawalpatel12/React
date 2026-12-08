import React from 'react'

const DistributionHeroSection = () => {
    const handleLearnMore = () => {
        // Logic for handling "Learn More" button click
        console.log('Learn More button clicked');
    }

    const handleLearnLess = () => {
        // Logic for handling "Learn Less" button click
        console.log('Learn Less button clicked');
    }

  return (
    <div className='bg-white items-center p-12'>
      <h1 className="text-3xl font-bold mb-4">Distribution Hero Section</h1>
      <p>This is the hero section for the distribution solutions.</p>
      <button onClick={handleLearnMore} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 p-4">
        Learn More
      </button>
      <button onClick={handleLearnLess} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 p-4">
        Learn Less
      </button>
    </div>
  )
}
 
export default DistributionHeroSection
