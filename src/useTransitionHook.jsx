import {useState} from "react";
function UseTransitionHook(){
    const[pending,setPending]=useState(false);
    const handleButton=async()=>{
        setPending(true)
       await new Promise(res=>setTimeout(res,2000))
       setPending(false)
    }
    return(
        <div>
            <h1>useTransition Hook in React js 19</h1>
            {
                pending?
                <img style={{width:"100px",borderRadius:"20px"}}src="https://cdn.dribbble.com/userupload/21951303/file/original-b7b602c5eb468d6b3c4b2e783edf8cf2.gif"/>:null
            }
            <button disabled={pending} onClick={handleButton}>Click</button>

        </div>
    )
}
export default UseTransitionHook;
