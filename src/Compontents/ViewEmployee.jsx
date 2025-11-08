import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const ViewEmployee = () => {
  let navigate = useNavigate()

  let {id} = useParams()
  let [employee,setEmployee]=useState(null)
  let fetchData = async () =>{
     let {data} = await axios.get(`http://localhost:3000/employee/${id}`)
     setEmployee(data)
  }
  useEffect(()=>{
    fetchData()
  },[])
  return (
    <>
    <div id='viewemployee'>
      {employee == null ? "Loading ....." :
      <article className="view">
        <img src={employee.photo} alt="employee.name" height="240px" width="240px" />
              <h3>{employee.name}</h3>
              <p>{employee.email}</p>
              <p>{employee.phone}</p>
              <h4>{employee.designation}</h4>
              <p>{employee.dob}</p>
              <p>{employee.gender}</p>
              
      </article> }
      <button className='viewbutton' onClick={()=>{
        navigate("/")
      }}>Go to home</button>
    </div>
    {/* <button>Go to Home</button> */}
    </>
  )
}

export default ViewEmployee