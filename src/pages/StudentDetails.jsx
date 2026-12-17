import {useParams,Link} from "react-router-dom";

function StudentDetails({students}){
    const {id}=useParams();

    const student=students.find((s)=>s.id===Number(id));

    if(!student){
        return(
            <div>
                <h2>Student Not Found</h2>
                <Link to="/students">Back to Students</Link>
            </div>
        )
    }

    return(
        <div className="student-details">
            <h1>Student Details</h1>
            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
            <p>Course: {student.course}</p>
            <p>Status: {student.status}</p>

            <Link to="/students">Back to Students</Link>
        </div>
    )
}
export default StudentDetails;