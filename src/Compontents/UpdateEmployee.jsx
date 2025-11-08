import { useFormik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import { useEffect } from 'react'


const UpdateEmployee = () => {
     let navigate = useNavigate()
     let {id} =useParams()
     let formik = useFormik({
        initialValues:{
            name:"",
            designation:"",
            email:"",
            phone:"",
            photo:"",
            dob:"",
            gender:"",
        },
        onSubmit:(details,{resetForm})=>{
          axios.put(`http://localhost:3000/employee/${id}`,details)
          resetForm()
          toast.success("Update Employee Sucessfully")
          setTimeout(()=>{
            navigate("/")
          },4000)
        }
    })
    let{name,email,designation,phone,dob,gender}= formik.values
    let {handleChange,handleSubmit} = formik

    let handleImageChange=(e)=>{
    let file = e.target.files[0]
    if(file){
        let reader=new FileReader()
        reader.onload=()=>{
            formik.setFieldValue("photo",reader.result)
        }
        reader.readAsDataURL(file)
    }
}
  let fetchData = async()=>{
    let {data}=await axios.get(`http://localhost:3000/employee/${id}`)
    formik.setValues(data)
  }
  useEffect(()=>{
    fetchData()
  },[])
  return (
    <>
    <div id='update_form'>
          <h2><center>Update Employee</center></h2>
        <div id='form_two'>
          <form onSubmit={handleSubmit}>
      <fieldset>
        <label htmlFor="name">NAME:</label>
        <input type="text" name="name" id="name" placeholder='Enter you name' value={name} onChange={handleChange}/>
        <br /><br />
        <label htmlFor="designation">DESIGNATION:</label>
        <input type="text" name="designation" id="designation" placeholder='Enter you designation' value={designation} onChange={handleChange}/>
        <br /><br />
        <label htmlFor="phone">PHONE NO:</label>
        <input type="tel" name="phone" id="phone" placeholder='Enter you phone no' value={phone} onChange={handleChange}/>
        <br /><br />
        <label htmlFor="email">EMAIL:</label>
        <input type="email" name="email" id="email" placeholder='Enter you email' value={email} onChange={handleChange}/>
        <br /><br />
        <label htmlFor="photo">PHOTO ID:</label>
        <input type="file" name="photo" id="photo" onChange={handleImageChange} />
        <br /><br />
        <label htmlFor="dob">DATE OF BIRTH:</label>
        <input type="datetime" name="dob" id="dob" value={dob} onChange={handleChange} placeholder='Enter your DOB'/>
        <br /><br />
        <label>GENDER:</label>
        <input type="radio" name='gender' id='male' value="male" onChange={handleChange} checked={ gender === 'male' }/>
        <label htmlFor='male'>MALE:</label>
        <input type="radio" name='gender' id='female' value="female" onChange={handleChange} checked={ gender === 'female' }/>
        <label htmlFor='female'>FEMALE:</label>
        <br /><br />
        <input type="submit" value="UPDATE FORM" id='submit_button'/>
        </fieldset>
    </form>
    <ToastContainer />
        </div>
    <button id='update_button' onClick={()=>{
        navigate("/")
    }}>GO TO HOME PAGE</button>
    </div>
    </>
  )
}
export default UpdateEmployee