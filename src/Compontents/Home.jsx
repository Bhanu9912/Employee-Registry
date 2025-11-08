import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Home = () => {
  let [details,setDetails]=useState(null)
  let navigate=useNavigate()
  let fetchData = async ()=>{
    let { data } = await axios.get("http://localhost:3000/employee")
    setDetails(data)
  }
  useEffect(()=>{
    fetchData()
  },[])
  let handleDelete=(id)=>{
    axios.delete(`http://localhost:3000/employee/${id}`)
    location.reload()
  }
  
  return (
    <section id='home_page'>
        <nav>
            <h1>Employee Register</h1>
            <button onClick={()=>navigate("/create-employee")}>Create Employee</button>
        </nav>

        <main id='main'>
          {details == null ? "Loading..." : details.map((employee)=>{
            return <article key={employee.id} className='article'>
              <img src={employee.photo} alt="employee.name" height="200px" width="200px" />
              <h3>{employee.name}</h3>
              <p>{employee.email}</p>
              <p>{employee.phone}</p>
              <h4>{employee.designation}</h4>
              <p>{employee.dob}</p>
              <p>{employee.gender}</p>
            
              
              <div id='button'>
              <button className="button_one" onClick={()=>navigate(`/view-employee/${employee.id}`)}>View</button>
              <button className="button_two" onClick={()=>navigate(`/update-employee/${employee.id}`)}>Update</button>
              <button className="button_three" onClick={()=>handleDelete(employee.id)}>Delete</button>
              </div>
            </article>
          })}
        </main>
        
    </section>
  )
}

export default Home