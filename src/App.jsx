import { useState, useEffect, useRef } from "react";
// import useToggle from "./UseToggle";
import DarkModeToggle from "./DarkModeToggle"
// import styled from "styled-components"
// import {Button} from "react-bootstrap"
// import {Alert} from "react-bootstrap"
// import UncontrolledComponents from "./UncontrolledComponents";
// import UseFormStatus from "./useFormStatus";
// import UseTransitionHook from "./useTransitionHook";
// import LiftingStateUp from "./LiftingStateUp";
// import DisplayLiftUp from "./DisplayLiftUp";
//..... learning usingActionHook......//
// import ActionHook from "./ActionHook";
//...Learning UseId Hook...////
// import UseIdHook from "./UseIdHook"

// import Clock from "./Clock";
// import CollegePo from "./CollegePo";
//  import Skill from "./Skill";

// import RadioCheckBox from "./RadioCheckBox";
// import Loop from "./Loop";
// import ReuseComponentInLoop from "./ReuseComponentInLoop";
// import NestedLoop from "./NestedLoop";
// import NestedCollege from "./NestedCollege";
// import LearnUseEffect from "./LearnUseEffect";
// import Counter from "./Counter";
// import DynamicCard from "./DynamicCard";
// import College from "./College";
// import ContextData from "./ContextData";
// import ClassComponent from "./ClassComponent";
// import  SubjectContext  from "./ContextData";
// import UserProfile from "./UserProfile";
//   const Heading = styled.h4`color:red;
//   border:1px solid green;
//   border-radius:5px;
//   margin:20px;
//   padding:20px`;

function App() {
  // const [user, setUser] = useState("");
  // const [value,toggleValue]=useToggle(true)
  // const inputRef = useRef(null);
  //   const inputHandler = () => {
  //     console.log(inputRef);
  //     inputRef.current.focus();
  //     inputRef.current.style.color='red'
  //     inputRef.current.placeholder="enter password"
  //     inputRef.current.value="123";
  //   };
  //   const toggleHandler=()=>{
  //     if(inputRef.current.style.display!='none'){
  //       inputRef.current.style.display='none'
  //     }else{
  //       inputRef.current.style.display='inline'
  //     }

  //   }
  //    const [name, setName] = useState('');
  //    const [password, setPassword] = useState('');
  //    const [email, setEmail] = useState('');
  //  const[count,setCount]=useState(0);
  //  const[data,setData] = useState(0);
  return (
    <div>
      {/* <h1>Controller Component</h1>

      <form>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Name"
        />
        <br /><br />

        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Password"
        />
        <br /><br />

        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />
        <br /><br />

        <button type="submit">Submit</button>
        <button
          type="button"
          onClick={() => {
            setEmail('');
            setName('');
            setPassword('');
          }}
        >
          Clear
        </button>
      </form>
       */}
      {/* <RadioCheckBox />
      <Loop/>
     <Clock/>
      <ReuseComponentInLoop/>
      <NestedLoop/> 
       <LearnUseEffect/> 
       <Counter count={count} data={data}/>
      <button onClick={()=>setCount(count+1)}>Counter{count}</button>
      <button onClick={()=>setData(data+1)}>Data{data}</button> 
      <DynamicCard/> */}
      {/* <h1>Styles Components with React js</h1>
      <Heading>Hello Heading</Heading>
      <Heading>Hello Heading</Heading>
      <Heading>Hello Heading</Heading>
      <UserProfile/>
      <Alert>Hello</Alert>
      <Alert variant="danger">Hello</Alert>
      <Button variant="success">Hello</Button>
      <Button style={{padding:"5px"}} onClick={()=>alert("this is happening because of bootstrap")} variant="success">click for surprise</Button>
      <Button>Ok</Button> */}
      {/* <h1>useRef</h1>
      <button onClick={toggleHandler}>Toggle</button>
      <input ref={inputRef}type="text" placeholder="Enter user name"></input>
      <button onClick={inputHandler}>Focus on Input field</button> */}
      {/* <UncontrolledComponents/> */}
      {/* <UseTransitionHook/> */}
      {/* <UseFormStatus/> */}
      {/* <LiftingStateUp setUser={setUser}/>
    <DisplayLiftUp user={user}/> */}
      {/* <ActionHook/> */}
      {/* ...........learning Context API.....*/}
      {/* <div
        style={{
          backgroundColor: "yellow",
          padding: 80,
          margin: 100,
          width: "250%",
        }}
      >
        <SubjectContext.Provider value="Information Technology">
          {" "}
          <h1>
            <b>Context API</b>
          </h1>
          <College />
        </SubjectContext.Provider>
      </div> */}

      {/* <UseIdHook/> */}
      <DarkModeToggle/>
      {/* <div>
        <button onClick={toggleValue}>Toggle Heading</button>
        <button onClick={()=>toggleValue(false)}>Hide Heading</button>
        <button onClick={()=>toggleValue(true)}>Show Heading</button>
        {
          value? 
        
        <h1>Custom Hooks in React js</h1>:null
}
      </div> */}
    </div>
  );
}

export default App;
