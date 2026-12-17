import {Link} from "react-router-dom";

function StudentCard({student}){
    return(
        <div className="student-card">
            <h2>{student.name}</h2>
            <p>Email: {student.email}</p>
            <p>Course: {student.course}</p>
            <p>Status: {student.status}</p>
            <Link to={`/students/${student.id}`}>
                View Details
            </Link>
        </div>
    )
}
export default StudentCard;