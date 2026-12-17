import {useState,useEffect} from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import StudentDetails from "./pages/StudentDetails";
import Students from "./pages/Students";
import AddStudents from "./pages/AddStudents";
import DashBoard from "./pages/DashBoard";
import initialStudents from "./data/students";

function App(){
    const [students,setStudents]=useState(()=>{
        const data=localStorage.getItem("students");
        return data?JSON.parse(data):initialStudents;
    });

    useEffect(()=>{
        localStorage.setItem("students",JSON.stringify(students));
    },[students]);

    function addStudent(student){
        setStudents(prev=>[...prev,student]);
    }

    return(
        <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/dashboard" element={<DashBoard students={students}/>}/>
                <Route path="/students" element={<Students students={students}/>}/>
                <Route path="/add-students" element={<AddStudents onAdd={addStudent}/>}/>
                <Route path="/students/:id" element={<StudentDetails students={students}/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="*" element={<NotFound/>}/>
            </Routes>
        </BrowserRouter>
    )
}
export default App;