import React from 'react'

export default function Catogori({finalcatogri,setcatname}) {
  
let cat = finalcatogri.map((v,i) => {
  return(
    <li
      key={i}
      className='font-serif text-[20px] text-red-900 font-bold cursor-pointer' onClick={()=> setcatname(v)}
    >
      {v}
    </li>
  )
})
  
  return (
    <div>
      <h1 className='text-[30px] mb-4'> Product Catogri</h1>
    <ul>
{cat}       
    </ul>

    </div>
  )
}
