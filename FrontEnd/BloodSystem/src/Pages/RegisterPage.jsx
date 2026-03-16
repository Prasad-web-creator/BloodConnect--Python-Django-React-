
import { useState } from 'react'
import {Link} from 'react-router-dom'

export default function RegisterPage() {

    const [user,setUser] = useState({
        userName : "",
        email : "",
        otp : "",
        password : "",
        mobile : "",
        location : "",
        bloodGroup : "",
        userType : ""
    })

    const handleChnage = (e)=>{
        e.preventDefault();
        const {name,value} = e.target;
        setUser((prev)=>({...prev,[name]:value}));
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{

        const response = await fetch("http://127.0.0.1:8000/register/",{ 
            method:'POST',
            headers : {"Content-Type":"application/json"},
            body : JSON.stringify(user) });

        if(!response.ok){ 
            alert("Server Connection Failed");
            return;
        }

        const data = await response.json();

        alert(data.message || data.error || "Something went wrong");

        }catch (error){
            alert("Server Could Not Reached");
        }
    }



  return (
    <div className="container mt-4">
    <div className="row justify-content-center">
        <div className="col-md-6">
            <div className="card shadow">
                <div className="card-body">
                    <h3 className="text-center mb-4">Register to Blood Connect</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input type="text" name='userName' value={user.userName} className="form-control" placeholder="Enter your name" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input type="email" name='email' value={user.email} className="form-control" placeholder="Enter email" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">OTP</label>
                            <input type="number" name='otp' value={user.otp} className="form-control" placeholder="Enter otp" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input type="password" name='password' value={user.password} className="form-control" placeholder="Enter password" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Mobile Number</label>
                            <input type="tel" name='mobile' value={user.mobile} pattern="[6-9]{1}[0-9]{9}" className="form-control" placeholder="Enter conatact number" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Location</label>
                            <input type="text" name='location' value={user.location} className="form-control" placeholder="Enter Location" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Blood Group</label>
                            <select className="form-select" name='bloodGroup' value={user.bloodGroup} onChange={handleChnage} required>
                                <option value="">Select</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Register As</label>
                            <select className="form-select" name='userType' value={user.userType} onChange={handleChnage} required>
                                <option value="">Select</option>
                                <option value="donor">Donor</option>
                                <option value="recipient">Recipient</option>
                                <option value="hospital">Hospital</option>
                                <option value="bloodbank">BloodBank</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-danger w-100">
                            Register
                        </button>
                    </form>
                    <p className='my-3'>
                        <span className='text-primary'>Already have an account <Link to='/login' className='text-success'>Login.</Link></span>
                        <span className='text-primary mx-5'>Go to <Link to='/' className='text-success'>Home.</Link></span>
                    </p>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}
