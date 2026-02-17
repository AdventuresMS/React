import { useContext } from "react";
import SubjectContext from "./ContextData";


function SubjectComponent(){
    const subject = useContext(SubjectContext);

    return (
        <div style={{backgroundColor:"lightgray"}}>
            <h1>Subject is : {subject}</h1>
        </div>
    )
}

export default SubjectComponent;
