
// import { Formik } from "formik"
// import { useNavigate } from "react-router-dom"

// const CreateEmployee = () => {
//   let navigate = useNavigate()
//   let formik=Formik({
//     initialValues:{
//       name:"",
//       email:"",
//       phone:"",
//       dob:"",
//       designation:"",
//       photo:""
//     },
//     onSubmit:(details)=>{
//       console.log(details)
//     }
//   })
//   let handleImageChange=(e)=>{
//     let file=e.target.files[0]
//     if(file){
//       let reader = new FileReader()
//       reader.onload=()=>{
//         formik.setFieldValue("photo",reader.result)
//       }
//       reader.readAsDataURL(file)
//     }
//   }
//   let {name,email,phone,dob,designation,photo}=formik.values
//   let {handleChange,handleSubmit}=formik
//      return (
//     <>
//     <form onSubmit={handleSubmit}>
//       <label htmlFor="name">Name:</label>
//       <input type="text" name="name" id='name' placeholder='Enter your name' value={ name } onChange={handleChange} />
//       <br /><br />
//       <label htmlFor="email">Email:</label>
//       <input type="email" name='email' id='email' placeholder='Enter your email' value={email} onChange={handleChange}/>
//       <br /><br />
//       <label htmlFor="phone">Mobile:</label>
//       <input type="tel" name='phone' id='phone' placeholder='Enter your phone'value={phone} onChange={handleChange}/>
//       <br /><br />
//       <label htmlFor="dob">Dob:</label>
//       <input type="date" name='dob' id='dob' value={dob}vonChange={handleChange}/>
//       <br /><br />
//       <label htmlFor="designation">Desidnation:</label>
//       <input type="text" name='designation' id='designation' placeholder='Enter your designation' value={designation} onChange={handleChange} />
//       <br /><br />
//       <label htmlFor="photo">Photo:</label>
//       <input type="file" name='photo' id='photo' value={photo} onChange={handleImageChange}/>
//       <br /><br />
//       <input type="sumbit" />
//     </form>
//     <button onClick={()=>navigate("/")}>Go to home page</button>
//     </>
//   )
// }

// export default CreateEmployee

import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'

const CreateEmployee = () => {
     let navigate = useNavigate()
     let formik = useFormik({
        initialValues:{
            name:"",
            designation:"",
            email:"",
            phone:"",
            photo:"",
            dob:"",
            gender:""
        },
        onSubmit:(details,{resetForm})=>{
            axios.post("http://localhost:3000/employee",details)
            resetForm()
            toast.success("Employee created Sucessfully😎😎")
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
    
  return (
    <>
    <div id='form'>
        <h1><center>CREATE EMPLOYEE</center></h1>
        <div id='form_one'>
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
        <label htmlFor='male'>MALE</label>
        <input type="radio" name='gender' id='female' value="female" onChange={handleChange} checked={ gender === 'female' }/>
        <label htmlFor='female'>FEMALE</label>
        <br /><br />
        <input type="submit" id='submit'/>
        {/* <input type="" /> */}
        </fieldset>
    </form>
    <ToastContainer />
        </div>
      
    <button id='home_button' onClick={()=>{
        navigate("/")
    }}>GO TO HOME PAGE</button>
    </div>
    
    </>
  )
}

export default CreateEmployee