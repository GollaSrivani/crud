import React, { useEffect, useState } from "react";
let Home =()=>{
    // let [cout,setcount]=useState(0);
    let [add,setadd]=useState(10);
    let [sub,setsub]=useState(100);
    useEffect(()=>{
        // document.title=`count is ${count}`
        console.log("hello");
        return ()=>{

        }
        
        
    },[])
    return(
        <>
        {/* <h1>
            {count}
        </h1> */}
        {/* <button onClick={()=>setcount(count+1)}>Incement</button> */}
        <h1> {add}<button onClick={()=>setadd(add+10)}>incre</button></h1>
        <h1>{sub}<button onClick={()=>setsub(sub-1)}>dec</button></h1>
        </>
    )
}
export default Home;