import {useState,useEffect} from "react";

function LearnUseEffect(){
    const[data,setData]=useState(0);
    const [counter,setCounter]=useState(0);
    useEffect(()=>{
        //callOnce();
        counterFunction();

    },[counter])
    function counterFunction(){
     console.log("counterFunction",counter);
    }
   function callOnce(){
    console.log("callOnce function called");
    
   }
   
    return(
        <div>
         <h1>useEffect Hook</h1>
         <button onClick={()=>setCounter(counter+1)}>Counter{counter}</button>
        <button onClick={()=> setData(data+1)}>Data {data}</button>
        </div>

    )
}
export default LearnUseEffect;