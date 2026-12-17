import {Link} from "react-router-dom";

function Home(){
    return(
        <div className="home">
            <h1>Student Management Dashboard</h1>

            <p>
                Manage student information, courses and academic
                records in one place.
            </p>

            <Link to="/dashboard">View Dashboard</Link>
            <Link to="/add-students">Add Student</Link>
        </div>
    )
}
export default Home;