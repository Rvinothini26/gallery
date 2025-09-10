import React from 'react'
import { useState } from 'react'
import img1 from "../image/img1.jpeg"
import img2 from "../image/img2.jpeg"
import img3 from "../image/img3.jpeg"
import img4 from "../image/img4.jpeg"
import img5 from "../image/img5.jpeg"
function ImageGallery() {
    const image=[img1,img2,img3,img4,img5];
    const[currentIndex,setCurrentIndex]=useState(0);
    const prevImage=()=>{
      
      if(currentIndex>0){
        setCurrentIndex(currentIndex-1)
      }
    };
    const nextImage=()=>{
        if(currentIndex<image.length-1){
            setCurrentIndex(currentIndex+1)
        }
       
    }
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'> 
      <div className='relative w-[600px] h-[400px]' >
<img src={image[currentIndex]} 
alt="Gallery"className='w-full h-full rounded-2xl shadow-lg object-cover '/> 

<button onClick={prevImage} className='absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full'> Prev</button> <br/>
<button onClick={nextImage} className='  absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full '>Next</button>
    </div> 
     <p className='mt-4 text-gray-700'>{currentIndex+1}/{image.length}</p>
     
    </div>
  )
}

export default ImageGallery
