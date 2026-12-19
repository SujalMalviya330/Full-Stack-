const StudentDetails = (StudentData)=>{
    return (
        <>
        <div className="border p-5 rounded">
            <div className="text-2xl">Student Details--</div>
            <p>
                <div>First Student</div>
                <span className="font-bold">Name:</span>
                <span>{StudentData.Name}</span>
                
            </p>
            <p>
                
               <span className="font-bold">Age : </span>
                <span>{StudentData.Age}</span> 
            </p>
            <p>
                <span className="font-bold">Roll : </span>
                <span>{StudentData.Roll}</span> 
            </p>
        </div>
        </>
    );
};

export default StudentDetails;