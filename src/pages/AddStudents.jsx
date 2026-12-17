import StudentForm from "../components/StudentForm";

function AddStudents({onAdd}){
    return(
        <div className="add-student">
            <h1>Add New Student</h1>
            <StudentForm onAdd={onAdd}/>
        </div>
    )
}
export default AddStudents;