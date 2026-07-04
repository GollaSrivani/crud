import React,{useState} from "react"; 
import axios from "axios";
import { useNavigate } from "react-router-dom";
let Form=()=>
{

    let[values,setvalues]=useState({"username":"","email":""})
    let change =(e) =>{
        setvalues({...values,[e.target.name]:[e.target.value]})
    }
    let navigate=useNavigate()
    function senduser(e) {
        e.preventDefault();
        axios.post("http://localhost:2020/users",values)
        .then(res=>navigate("/"))

        
    }
  
    
    
    return(
        <form action="">
            <input type="text" 
            placeholder="enter your username" 
            name="username"
            value={values.username}
            onChange={change}
            />
            
            <br />
            <input type="text"
            placeholder="enter your email id"
            name="email"
            value={values.email}
            onChange={change} 
            />
          
            <br />
            <button onClick={senduser}>Add your name</button>
            
        </form>
    )
}



export default  Form;