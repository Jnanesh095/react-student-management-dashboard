import {useState} from "react";
import StudentCard from "../components/StudentCard";

function Students({students}){
    const [search,setSearch]=useState("");

    const filtered=students.filter((s)=>
        s.name.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <div className="students-page">
            <h1>Student List</h1>

            <input
                type="text"
                placeholder="Search by name"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />

            <div className="student-container">
                {filtered.map((s)=>(
                    <StudentCard key={s.id} student={s}/>
                ))}
            </div>

            {filtered.length===0 && <p>No students found</p>}
        </div>
    )
}
export default Students;