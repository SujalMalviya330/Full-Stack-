//Add task function

function addTask(){
    const taskInput = document.getElementById("taskInput");
    const newTask = taskInput.ariaValueMax.trim();

    if(newTask == ""){
        alert("please enter a task.")
        return;
    }
    //create LI

    const LI = document.createElement("li");
    LI.classList.add(
        "p-3",
        "d-flex" ,
        "justify-content-between",
        "align-items-center",
        "border-bottom"
    );
    //create LI_DIV

    const LI_DIV = document.createElement("div");

    //create checkbox
    const PH = document.createElement("input");
    PH.type = "checkbox";

    //input Spam
    const SPAN = document.createElement("span");
    SPAN.textContent = newTask;

    //checkbox event
    PH.addEventListener("change", function () {

        SPAN.classList.toggle(
            "text-decoration-line-through",
            PH.checked
        );

        SPAN.classList.toggle(
            "text-secondary",
            PH.checked
        );

        saveTasks();
        updateCount();

    });

}