import { useState } from "react";
function RadioCheckBox() {
  const [city, setCity] = useState('noida');
  const [gender,setGender]= useState('male')
  return (
    <div>
      <h1>Handle Radio Button</h1>
      <input type="radio" onChange={(event) =>setGender(event.target.value)} name="gender" value={"male"} checked={gender==='male'}id="male" />
      
      <label htmlFor="male">Male</label>
      <input type="radio" onChange={(event) =>setGender(event.target.value)} name="gender" value={"female"} checked={gender==='female'}id="female" />
      
      <label htmlFor="female">Female</label>
      <h2>selected Gender:{gender}</h2>
<br/><br/>
<h4>Select City</h4>
<select defaultValue="noida" onChange={(event)=>setCity(event.target.value)}>
  <option value="noida">Noida</option>
  <option value="kolkata">Kolkata</option>
  <option value="Gurgaon">Gurgaon</option>
</select>
<h2>Selected City : {city}</h2>
    </div>
  );
}
export default RadioCheckBox;
