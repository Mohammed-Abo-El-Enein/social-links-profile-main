import React from "react";
import H from "./components/H";
import P from "./components/p";
import Button from "./components/button";
import Img from "./components/img";


export default function Home() {
  return (
    
     <>
     <div className="min-h-screen flex justify-center items-center bg-neutral-900">
      <div className="w-[400px] h-[500px] flex flex-col justify-around items-center rounded-[10px] m-[10px_20px] bg-neutral-800">
        <Img src="/avatar-jessica.jpeg" alt="" cn="rounded-full w-[90px] h-[90px] mt-[19px] "/>
        <div className=" flex items-center justify-center flex-col">
          <H h2="Jessica Randall" cn="" />
          <H h3="London, United Kingdom" cn=""/>
          <P txt="Front-end developer and avid reader." cn=" "/>
        </div>
        <div className="flex flex-col justify-center items-center">
        <Button but="GitHub" />
        <Button but="Frontend Mentor"/>
        <Button but="LinkedIn"/>
        <Button but="Twitter"/>
        <Button but="Instagram"/>

        </div>




      </div>











     </div>
     </>
    
  );
}
