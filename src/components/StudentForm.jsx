import {useState} from "react";
import {useNavigate} from "react-router-dom";

function StudentForm({onAdd}){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [phone,setPhone]=useState("");
    const [course,setCourse]=useState("");
    const [error,setError]=useState("");

    const navigate=useNavigate();

    function handleSubmit(e){
        e.preventDefault();

        if(!name.trim() || !email.trim() || !phone.trim() || !course){
            setError("All fields are required");
            return;
        }

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
            setError("Enter a valid email");
            return;
        }

        if(!/^\d{10}$/.test(phone)){
            setError("Enter a valid 10-digit phone number");
            return;
        }

        const student={
            id:Date.now(),
            name:name,
            email:email,
            phone:phone,
            course:course,
            status:"Active"
        };

        onAdd(student);

        setName("");
        setEmail("");
        setPhone("");
        setCourse("");
        setError("");

        alert("Student added successfully");
        navigate("/students");
    }

    return(
        <form onSubmit={handleSubmit} className="student-form">

            <label>Name</label>
            <input
                type="text"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                placeholder="Enter name"
            />

            <label>Email</label>
            <input
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Enter email"
            />

            <label>Phone</label>
            <input
                type="tel"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
                placeholder="Enter phone number"
            />

            <label>Course</label>
            <select
                value={course}
                onChange={(e)=>setCourse(e.target.value)}
            >
                <option value="">Select Course</option>
                <option value="React">React</option>
                <option value="Node.js">Node.js</option>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
            </select>

            {error && <p style={{color:"red"}}>{error}</p>}

            <button type="submit">Add Student</button>
        </form>
    )
}
export default StudentForm;