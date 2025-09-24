import React, { useState,useRef } from 'react'
import {Link} from 'react-router-dom'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import FinishRide from "../components/FinishRide"
const CaptainRiding = () => {


  const[finishRidePanel,setFinishRidePanel]=useState(null)
  const finishRidePanelRef=useRef(null);

  useGSAP(() => { gsap.to(finishRidePanelRef.current, { transform: finishRidePanel ? "translateY(0)" : "translateY(100%)" }); }, [finishRidePanel]);

  return (
   <div className="h-screen relative ">
    
      <div className="fixed p-6 top-0 flex items-center justify-between w-full">
        <img
          className="w-16"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"/>
        <Link to="/home" className=" h-10 w-10 bg-white flex items-center justify-center rounded-full">
          <i className=" text-lg font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>
      <div className="h-4/5">
        <img
          className="h-full w-full object-cover"
          src="https://cdn.dribbble.com/userupload/22910073/file/original-f308c35778d329518ef2b88f866111ec.gif"
        />
      </div >
      <div className='h-1/5 p-6 pt-10 flex items-center justify-between bg-yellow-400 relative'
      onClick={()=>{
        setFinishRidePanel(true);

      }}>
        
      <h5
        className="p-1 text-center w-[95%] absolute top-0 "
        onClick={() => {
         
        }}
      >
        <i className=" text-3xl text-black-200 ri-arrow-up-wide-line"></i>
      </h5>
      <h4 className='text-xl font-semibold'>4 KM away</h4>
      <button className='bg-green-600 px-10 text-white font-semibold p-3 rounded-lg'>Complete Ride</button>
       </div>

       <div ref={finishRidePanelRef} className="fixed w-full z-10 bottom-0  translate-y-full bg-white px-3 py-10 pt-12"> 
        <FinishRide setFinishRidePanel={setFinishRidePanel}/>
          
      </div>
      
      
    </div>
  )
}

export default CaptainRiding
