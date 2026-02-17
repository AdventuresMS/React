import{useState} from "react";

function DynamicCard(){
    const [cardStyle,setCardStyle] = useState(
        {
            border: "1px solid #2887b03b",
        width:"200px",
        boxShandow:"1px 2px 3px 0px #499fef57",
        borderRadius:"20px",
        margin:"10px"

        }
    )
    const[grid,setGrid]=useState(true)
    const[textColor,setTextColor] = useState('black')
    const updateTheme=(bgColor,textColor)=>{
       setCardStyle({...cardStyle,backgroundColor:bgColor})
       setTextColor(textColor)

    }
 
    return(
        <>
         <h1 style={{color:'skyBlue'}}>Dynamic and Conditional Inline Style</h1>
         <button onClick={()=>updateTheme('gray','green')}>Gray Theme</button>
         <button onClick={()=>updateTheme('pink','black')}>Default Theme</button>
         <button onClick={()=>setGrid(!grid)}>Toggle grid</button>
         <div style={{display:grid?'flex':"block",flexWrap:'wrap'}}>
            <div style={cardStyle}>
                <img style={{width:'200px',height:"200px",borderRadius:'20px',boxShadow: "-5px 5px 10px 0px rgba 0, 0, 0, 0.5"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOezZRALKaAE1VHmqRtVOBb9FMBn6fwbcbQ&s"></img>
                <div style={{padding: '5px',color:textColor}}>
                    <h4>Monika Kumari</h4>
                    <p>Soon to crack 7lpa</p>
                </div>
            </div>
             <div style={cardStyle}>
                <img style={{width:'200px',height:"200px",borderRadius:'20px',boxShadow: "-5px 5px 10px 0px rgba 0, 0, 0, 0.5"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOezZRALKaAE1VHmqRtVOBb9FMBn6fwbcbQ&s"></img>
                <div style={{padding: '5px',color:textColor}}>
                    <h4>Monika Kumari</h4>
                    <p>Soon to crack 7lpa</p>
                </div>
            </div>
             <div style={cardStyle}>
                <img style={{width:'200px',height:"200px",borderRadius:'20px',boxShadow: "-5px 5px 10px 0px rgba 0, 0, 0, 0.5"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOezZRALKaAE1VHmqRtVOBb9FMBn6fwbcbQ&s"></img>
                <div style={{padding: '5px',color:textColor}}>
                    <h4>Monika Kumari</h4>
                    <p>Soon to crack 7lpa</p>
                </div>
            </div>
             <div style={cardStyle}>
                <img style={{width:'200px',height:"200px",borderRadius:'20px',boxShadow: "-5px 5px 10px 0px rgba 0, 0, 0, 0.5"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOezZRALKaAE1VHmqRtVOBb9FMBn6fwbcbQ&s"></img>
                <div style={{padding: '5px',color:textColor}}>
                    <h4>Monika Kumari</h4>
                    <p>Soon to crack 7lpa</p>
                </div>
            </div>
         </div>
         
        </>
        
    )
}
export default DynamicCard;