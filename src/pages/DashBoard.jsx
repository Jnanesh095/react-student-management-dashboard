import SummaryCard from "../components/SummaryCard";

function DashBoard({students}){
    const total=students.length;
    const active=students.filter((s)=>s.status==="Active").length;
    const courses=new Set(students.map((s)=>s.course)).size;

    return(
        <div className="dashboard">
            <h1>Dashboard</h1>

            <div className="summary-container">
                <SummaryCard title="Total Students" value={total}/>
                <SummaryCard title="Active Students" value={active}/>
                <SummaryCard title="Total Courses" value={courses}/>
            </div>

            <h2>Recent Students</h2>

            {students.slice(-3).reverse().map((s)=>(
                <div key={s.id}>
                    <p>{s.name} - {s.course}</p>
                </div>
            ))}
        </div>
    )
}
export default DashBoard;