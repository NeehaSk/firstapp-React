import React,{useState} from 'react'

export default function InputStoring() {
    const[email,setEmail]=useState("") //
    const[password,setPassword]=useState("") 
    const[phone,setPhone]=useState("")
    const[education,setEducation]=useState("Btech,Inter")
    const[course,setCourse]=useState("C,C++")
    function handleSubmit(){
        console.log(email,password) 
    }
    function handleEmail(e){
        setEmail(e.target.value)
    }
    function handlePassword(e){
        setPassword(e.target.value)
    }
    function handlePhone(){
        setPhone(e.target.value)
    }
    function handleEducation(){
      setEducation(e.target.value)
    }
    function handleCourse(){
      setCourse(e.target.value)
    }
  return (
    <div>
      <input type="email"
      placeholder='enter email'
      name='email'
      onChange={handleEmail} /><br/>
      <input type="password"
      placeholder='enter password'
      name='password'
      onChange={handlePassword} /><br/>
      <input type="number"
      placeholder='mobile'
      name="phone" onChange={handlePhone} /><br/>
      <input type="radio"  name="education" onChange={handleEducation}/>
      <label htmlFor="education">Inter</label>
      <input type="radio"  name="education" onChange={handleEducation}/>
      <label htmlFor="education">Btech</label><br/>
      <input type="checkbox" placeholder='C'  name="course" onChange={handleCourse}/>
      <label htmlFor="">C</label>
            <input type="checkbox" placeholder='c++'  name="course" onChange={handleCourse}/>
                  <label htmlFor="">C++</label><br/>



      <button onClick={handleSubmit}>Click</button>

    </div>
  )
}
