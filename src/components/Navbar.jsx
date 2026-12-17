import {Link} from "react-router-dom";

function Navbar(){
    return(
        <nav>
            <h2>Student Management Dashboard</h2>
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/students">Students</Link>
            <Link to="/add-students">Add Student</Link>
            <Link to="/about">About</Link>
        </nav>
    )
}
export default Navbar;