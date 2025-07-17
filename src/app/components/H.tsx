import React from 'react'

type Props = {
  h2?: string
  h3?: string
  h4?: string
  cn?: string
}

export default function H({h2, h3, h4, cn}: Props) {
  return (
    <div>
  <h2 className= {`text-white font-bold font-[Inter] text-[25px]  ${cn}`  }     >{h2}</h2>
  <h3 className={`text-lime-300   font-bold  font-[Inter] text-[14px] ${cn}`}>{h3}</h3>
 
  </div>
  
)
}
//  return <></>