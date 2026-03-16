
import { useState } from 'react'
import {Link} from 'react-router-dom'

export default function LoginPage() {

    const [user,setUser] = useState({
        email : "",
        password : "",
    })

    const handleChnage = (e)=>{
        e.preventDefault();
        const {name,value} = e.target;
        setUser((prev)=>({...prev,[name]:value}));
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{

        const response = await fetch("http://127.0.0.1:8000/login/",{ 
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
    <div className="container my-5">
    <div className="row justify-content-center">
        <div className="col-md-6">
            <div className="card shadow">
                <div className="card-body">
                    <h3 className="text-center mb-4">Register to Blood Connect</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input type="email" name='email' value={user.email} className="form-control" placeholder="Enter email" onChange={handleChnage} required/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input type="password" name='password' value={user.password} className="form-control" placeholder="Enter password" onChange={handleChnage} required/>
                        </div>
                        <button type="submit" className="btn btn-danger w-100">
                            Login
                        </button>
                    </form>
                    <p className='my-3'>
                        <span className='text-primary'>New User <Link to='/register' className='text-success'>Register</Link></span>
                        <span className='text-primary mx-5'>Go to <Link to='/' className='text-success'>Home.</Link></span>
                    </p>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}
