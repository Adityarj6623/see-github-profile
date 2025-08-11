// 10 github ko fetch krna hai or
// apni screen me display krna h


import React, {useCallback, useEffect,useState} from "react";
import ReactDOM from "react-dom/client"
import Header from "./component/header";
import Body from "./component/body";



function Githubprofile(){
     //header
     //body:10 card show krege

     return(
        <>
            <Header></Header>
            <Body></Body>



        </>
     )
      
       
}



ReactDOM.createRoot(document.getElementById('root')).render(<Githubprofile/>);