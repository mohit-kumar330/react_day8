import React,{useCallback,useState,useEffect} from "react";
import ReactDom from "react-dom/client"
import Header from "./component/header";
import Body from "./component/body";

function GithubProfile(){

    return(
        <>
          <Header/>
          <Body/>
        </>
    )
}




ReactDom.createRoot(document.getElementById('root')).render(<GithubProfile/>);

