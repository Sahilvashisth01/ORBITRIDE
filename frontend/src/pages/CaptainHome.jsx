import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import ConfirmRidePopup from "../components/ConfirmRidePopup";
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
const CaptainHome = () => {

const[ridePopupPanel,setRidePopupPanel]=useState(true);
const[ConfirmRidePopupPanel,setConfirmRidePopupPanel]=useState(false);
const ridePopupPanelRef=useRef(null);
const ConfirmRidePopupPanelRef=useRef(null);

useGSAP(() => { gsap.to(ridePopupPanelRef.current, { transform: ridePopupPanel ? "translateY(0)" : "translateY(100%)" }); }, [ridePopupPanel]);
useGSAP(() => { gsap.to(ConfirmRidePopupPanelRef.current, { transform: ConfirmRidePopupPanel ? "translateY(0)" : "translateY(100%)" }); }, [ConfirmRidePopupPanel]);

  return (
    <div className="h-screen">
      <div className="fixed p-6 top-0 flex items-center justify-between w-full">
        <img
          className="w-16"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
        ></img>
        <Link
          to="/home"
          className=" h-10 w-10 bg-white flex items-center justify-center rounded-full"
        >
          <i className=" text-lg font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>
      <div className="h-3/5">
        <img
          className="h-full w-full object-cover"
          src="https://cdn.dribbble.com/userupload/22910073/file/original-f308c35778d329518ef2b88f866111ec.gif"
        />
      </div>
      <div className="h-2/5 p-6">
        <CaptainDetails/>
      </div>
      <div ref={ridePopupPanelRef} className="fixed w-full z-10 bottom-0  translate-y-full bg-white px-3 py-10 pt-12"> 
        <RidePopUp setRidePopupPanel={setRidePopupPanel} setConfirmRidePopupPanel={setConfirmRidePopupPanel}/>
          
      </div>
      <div ref={ConfirmRidePopupPanelRef} className="fixed w-full h-screen z-10 bottom-0  translate-y-full bg-white px-3 py-10 pt-12"> 
        <ConfirmRidePopup setConfirmRidePopupPanel={setConfirmRidePopupPanel} setRidePopupPanel={setRidePopupPanel}/>
          
      </div>
    </div>
  );
};

export default CaptainHome;
