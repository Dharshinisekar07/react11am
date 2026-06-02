import React, { useEffect } from 'react'

export default function Exampletwo() {
      

  useEffect(()=>{
    console.log("inside useeffect");
    
  },[])
  return (
    <div>
   {console.log("inside return")}
    
        {/* <h1>UseEffect</h1> */}
    </div>
  )
}
