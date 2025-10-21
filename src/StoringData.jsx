import React, { useState} from 'react'

export default function StoringData() {
    const [name,setName]=useState("React")
    const [year,setYear]=useState(2025)
    const [mySelf,setMyself]=useState({name:"neeha",age:23,gender:"female"})
    const [marks,setMarks]=useState([10, 30, 7.9,])
  return (
    <div>
      <h1>from storing data</h1>
      <p>{name} {year}</p>
      <p>Name:{mySelf.gender}Age:{mySelf.age}</p> 
      {/* <p>{marks[0]} {marks[1]} {marks[2]}</p> */}
      {
        marks.map((i)=>(
          <div>
            <p>bye</p>
          <p> hi {i}</p>
          </div> // for same line use span tag
        ))
      }
    </div>
  )
}

export  function SecondComponent() {
  return (
    <div>
      2nd component okok okok
    </div>
  )
}


