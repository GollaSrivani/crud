import React, { useEffect, useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";
const App=()=>{
  let[search,setSearch]=useState([])
  let [key,setKey]=useState([])
  useEffect(()=>
  {
   let a= axios.get("http://localhost:2020/users")
   a.then(res=>{
    setKey(res.data )
    setSearch(Object.keys(res.data[0]).slice(0,4))
   })
 
 
  })
  let navigate=useNavigate();
  function app() {

       navigate("/")
   }
   
   function Form() {

        navigate("/Form")
    }
    function deletes(id){
      axios.delete(`http://localhost:2020/users/${id}`)
      .then(res=>navigate("/"))
    }
      function update(e) {
            e.preventDefault();
            axios.put("http://localhost:2020/users",+id,values)
            .then(res=>navigate("/"))
        }
   
  return( 
    
    <div>
      <button onClick={Form}>add++</button>
      <table border={1}>

        <caption>
          welcome to crud operations
        </caption>
        
                <thead>
                    
             {search.map((head,index)=><th key={index}>{head}</th>)}
          
             <th>operations</th>
             </thead>
                <tbody>
                    {key.map((res,index) => ( 
                        <tr> 
                            <td key={index}>{res.id}</td>
                            <td>{res.name}</td>
                            <td>{res.username}</td>
                            <td>{res.email}</td>
                            <td>
                               <button onClick={update}>  Edit</button> &nbsp;
                             <button onClick={()=>deletes(res.id)}> Delete</button></td>
                        </tr>
                    ))}
                    
                    
                </tbody>
            </table>
</div>
   )
}
export default App;