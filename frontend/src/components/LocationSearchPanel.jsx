import React from 'react'

const LocationSearchPanel = (props) => {



  //sample array for locations
  const location=[
    "24B,Sector 63,Near Kapoor's cafe,Bhopal",
    "24B,Sector 63,Near Malhotra's cafe,Bhopal",
    "24B,Sector 63,Near Kapoor's cafe,Bhopal",
    "24B,Sector 63,Near Sharma's cafe,Bhopal",
    
  ]
  return (
    <div>
      {/* this is just a sampled data*/}
      {
        location.map(function(elem,idx){
          return <div key={idx}onClick={()=>{
            props.setVehiclePanel(true)
            props.setPanelOpen(false)


          }}
            className='flex gap-4 border-2 border-gray-50 active:border-black p-3 rounded-xl active:border-2 items-center my-2 justify-start'>
        <h2 className='bg-[#eee] h-6 w-8 flex items-center justify-center rounded-full'><i className="ri-map-pin-fill "></i></h2>
        <h4 className='font-medium'>{elem}</h4>
      </div>
        })
      }
    
    </div>
  )
}

export default LocationSearchPanel
