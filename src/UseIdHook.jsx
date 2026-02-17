import {useId} from "react"
function UseIdHook(){
    const user =useId();

    return(
        <div>
         <h1>useId Hook</h1>
         <form action ="">
            <label style={{     fontSize: "3.2em"}}htmlFor="name">Enter user name</label>
         <input id={user+"name"} type="text" placeholder="enter name"/>
         <br/>
           <label htmlFor="{password}">Enter user password</label>
         <input id={user+"password"} type="password" placeholder="enter password"/>
         <br/>
           <label htmlFor="skill">Enter user skill</label>
         <input id={user+"skill"} type="text" placeholder="enter skill"/>
         </form>

        </div>
    )
}
export default UseIdHook;