//create new btn
const btn = document.querySelector("#btn")
const formdiv = document.querySelector(".form")
const closeBtn = document.querySelector("#close")
const form = document.querySelector("form")
const taskCreation = document.querySelector(".task-creation")
const inp= document.querySelector("input")
const createbtn = document.querySelector("#create-btn")
const body = document.querySelector("body")
const sun = document.querySelector("#sun")
const navbar = document.querySelector("#navbar")
const clearAll = document.querySelector("#clearAll");

let edittask = null;

let taskarr = []
btn.addEventListener("click", ()=>{
    formdiv.style.display = "flex";
})
closeBtn.addEventListener("click", ()=>{
    formdiv.style.display = "none";
})



form.addEventListener("submit", (event)=>{
    event.preventDefault();
    let taskname = event.target[0].value
    let category = event.target[1].value
    console.log(taskname)
    console.log(category)

    if(taskname.trim()==="" || category.trim()===""){
        alert("Please fill a value")
        return;
    }

    if(edittask !== null){
        //now edit task
        //that means we have clicked on edited
        edittask.querySelector("h2").textContent = taskname;
        edittask.querySelector("h6").textContent = category;
        edittask.dataset.category = category;
        edittask = null;
        localStorage.setItem("tasks", "")
    }
    
    else{

        let task = document.createElement("div");
        let text = document.createElement("div");

        let h2 = document.createElement("h2");
        let h6 = document.createElement("h6");

        let tasktext = document.createTextNode(taskname)
        let categorytext = document.createTextNode(category)

        h2.append(tasktext);
        h6.append(categorytext);
        text.append(h2, h6);

        let functions = document.createElement("div")
        let edit = document.createElement("button")
        let deletebtn = document.createElement("button")
        let complete = document.createElement("button")

        edit.textContent = "Edit"
        deletebtn.textContent = "Delete"
        complete.textContent = "Complete"

        functions.append(deletebtn);
        //deletebtn ke phele edit hon chaiye
        deletebtn.before(edit)
        //deletebtn ke baad complete hona chiaye
        deletebtn.after(complete)

        task.append(text, functions);
        //prepend will make sure latest task will appear first
        taskCreation.prepend(task);

        //now after this we will add classes
        task.classList.add("task");
        text.classList.add("text");
        functions.classList.add("functions");
        edit.setAttribute("id", "edit");
        deletebtn.setAttribute("id", "delete");
        complete.setAttribute("id", "complete");

        //2
        // //making custom attributes
        task.dataset.id = Date.now();
        task.dataset.status = "pending";
        task.dataset.category= category;

        //get-attributes
        console.log(task.getAttribute("data-id"))
        //setAttribute
        task.setAttribute("data-status", "complete")
        console.log(task.getAttribute("data-status"))
        //remove attributes
        task.removeAttribute("data-category")
        console.log(task.getAttribute("data-category")) //null
        //has attributes
        console.log(task.hasAttribute("data-status"));//true
        console.log(task.hasAttribute("data-category"))//false
    }

    form.reset();
    formdiv.style.display = "none";
})

//differnce between input.value and input.getAttribute
//input.value()
createbtn.addEventListener("click", function(){
    console.log("live value enterd:" ,inp.value); //It will give the live value enterd in the input //dynamic value
    console.log("already value mentioned:" ,inp.getAttribute("value")); // It will give the value already enterd in the HTML //static value
});

sun.addEventListener("click", () => {
    if (body.style.backgroundColor === "black") {
        body.style.backgroundColor = "#fff8fa";
        body.dataset.theme = "light"
        sun.classList.remove("ri-sun-line");
        sun.classList.add("ri-moon-line");

    } else {
        body.style.backgroundColor = "black";
        body.dataset.theme = "dark"
        sun.classList.remove("ri-moon-line");
        sun.classList.add("ri-sun-line");
    }

    navbar.classList.toggle("black");
    taskCreation.classList.toggle("pink")
    console.log(body.getAttribute("data-theme"))
});

taskCreation.addEventListener('click', (e)=>{
    if(e.target.id === "delete"){
        e.target.closest(".task").remove();
    }

    if(e.target.id ==="complete"){
        let completeTask = e.target.closest(".task")
        completeTask.dataset.status = "complete"
        completeTask.classList.add("completed");

    }

    if(e.target.id ==="edit"){
        let Updatedtask = e.target.closest(".task")
        edittask = Updatedtask
        form[0].value = edittask.querySelector("h2").textContent
        form[1].value = edittask.querySelector("h6").textContent
        formdiv.style.display = "flex";
    }
})



//clearAll function
clearAll.addEventListener("click", ()=>{
    taskCreation.innerHTML = "";
})



//differnce between event bublling and capturing
let grandparent = document.querySelector("#grandparent");
let parent = document.querySelector("#parent");
let child = document.querySelector("#child");

grandparent.addEventListener("click", () => {
    console.log("Grandparent");
});

parent.addEventListener("click", () => {
    console.log("Parent");
});

child.addEventListener("click", () => {
    console.log("Child");
});
//Bubbling is by default in nature
//in bubbling the event moves upward from child to grandparent




let grandparentC = document.querySelector("#grandparentC");
let parentC = document.querySelector("#parentC");
let childC = document.querySelector("#childC");
grandparentC.addEventListener("click", () => {
    console.log("Grandparent");
}, true);

parentC.addEventListener("click", () => {
    console.log("Parent");
},true);

childC.addEventListener("click", () => {
    console.log("Child");
},ture);
//in capturing the event moves downward from grandparent to child