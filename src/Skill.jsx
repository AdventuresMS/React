import {useState} from "react";

function Skill(){
    const[skills,setSkills] = useState([]);
    const handleSkills=(event) =>{
        console.log(event.target.value,event.target.checked);
    if(event.target.checked){
        setSkills([...skills,event.target.value])
    }else{
        setSkills([...skills.filter((item)=>item!=event.target.value)])
    }
    }
    return(
<div>
<h3>Select Your Skills</h3>
<input onChange={handleSkills}type="checkbox" id="php" value="php"/>
<label htmlFor="php">PHP</label>
<br/>
<input onChange={handleSkills} type="checkbox" id="js" value="js"/>
<label htmlFor="php">js</label>
<br/>
<input onChange={handleSkills} type="checkbox" id="java" value="java"/>
<label htmlFor="php">java</label>
<h1>{skills.toString()}</h1>
</div>

    )
}
export default Skill;