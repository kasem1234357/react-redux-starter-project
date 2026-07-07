import React from 'react'

type Props = {
  count?: number
}

function CardSkeleton({ count = 1 }: Props) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-white rounded-lg shadow-md p-2 border border-gray-200"
        >
          {/* Image skeleton */}
          <div className="bg-gray-300 rounded-lg h-[90px] w-full "></div>
          
         
          
         
         
        </div>
      ))}
    </>
  )
}

export default CardSkeleton