import React, {useState} from "react";
import axios from "axios";
import { createroot } from "react-dom/client";



 function from(){


    const [data, setdata] = useState({id:'', nm:''});

       const handle =(e) =>{

        setdata ({...data,[e.target.nm]:[e.target.value]});
        };


            const submit =async(e)=>{

                 e.preventDefault();
                  try{

                   await
                   axios.post('http://localhost:3000/insert',data);

                   alert('data inserted');
                  }
                  catch(error){
                    alert('insert falied');
                  }
                  


    };

    return(

            
       <from onsubmit={submit}>
        
        
        
        <input name="id" onChange={handle}></input>
        <input name="nm" onChange={handle}></input>
        <button type="submit">save</button> 


           
          </from>  
        );




}

const c =
document.getElementById('root');
const root =createroot(c);
root.render(<from/>);