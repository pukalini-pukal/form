import React,{useState} from "react";

function SignIn(){
    const[formData,setFormData] = useState({
        username:'',
        email:'',
        age:'',
        city:'',
        bio:'',
        role:'delveloper',
    });

    const handleChange = (e) => {
        const{name,value} = e.target;
        setFormData((prev) =>({...prev,[name]:value}));
    };

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(formData);
    };

    return(
        <form onSubmit={handleSubmit}>
            <input name="username"value={formData.username} onChange={handleChange}/>
            <input name="email"value={formData.email} onChange={handleChange}/>
        </form>
    )
}

export default SignIn;