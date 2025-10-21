import React,{useState} from 'react'

export default function Array() {
    const[studentmarks,setstudentMarks]=useState([{name:"ramesh",class:10,marks:"50"},{name:"suresh",class:9,marks:60}])
    const [marks,setMarks]=useState([11, 33, 17.9])
  return (
    <div>
    {
         marks.map((i)=>(
          <div>
            
          <p>  {i}</p>
          </div>
        ))

    }
    <div>
      {
        studentmarks.map((i)=>(
          <div>
            <h1>{i.name}:calss:{i.class}-marks:{i.marks}</h1>
            </div>
        ))
      }
    </div>
    </div>

  )
}
