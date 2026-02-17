let currentUser = null;
// Users Initialization
if(!localStorage.getItem("users")){
    localStorage.setItem("users", JSON.stringify([]));
}

// ✅ REPLACE COURSES BLOCK WITH THIS
let courses = JSON.parse(localStorage.getItem("courses"));

if (!courses || courses.length < 40) {
    let defaultCourses = [

        // IT Section
        {name:"Web Development", section:"IT", duration:"3 Months", fee:"5000", desc:"HTML, CSS, JS"},
        {name:"Java Programming", section:"IT", duration:"4 Months", fee:"6000", desc:"Core & Advanced Java"},
        {name:"Python Programming", section:"IT", duration:"4 Months", fee:"5500", desc:"Python Basics"},
        {name:"Data Science", section:"IT", duration:"6 Months", fee:"8000", desc:"ML & AI"},
        {name:"Cyber Security", section:"IT", duration:"5 Months", fee:"7500", desc:"Ethical Hacking"},
        {name:"Cloud Computing", section:"IT", duration:"4 Months", fee:"7000", desc:"AWS & Azure"},
        {name:"Android Development", section:"IT", duration:"4 Months", fee:"6500", desc:"Mobile Apps"},
        {name:"Artificial Intelligence", section:"IT", duration:"6 Months", fee:"9000", desc:"AI Concepts"},
        {name:"Machine Learning", section:"IT", duration:"5 Months", fee:"8500", desc:"ML Models"},
        {name:"Full Stack Development", section:"IT", duration:"6 Months", fee:"9500", desc:"Frontend + Backend"},

        // Management Section
        {name:"Business Management", section:"Management", duration:"6 Months", fee:"7000", desc:"Business Basics"},
        {name:"Digital Marketing", section:"Management", duration:"3 Months", fee:"5000", desc:"SEO & Ads"},
        {name:"Human Resource", section:"Management", duration:"4 Months", fee:"5500", desc:"HR Skills"},
        {name:"Finance Management", section:"Management", duration:"6 Months", fee:"7500", desc:"Finance Skills"},
        {name:"Entrepreneurship", section:"Management", duration:"4 Months", fee:"6000", desc:"Startup Guide"},

        // Science Section
        {name:"Physics", section:"Science", duration:"1 Year", fee:"4000", desc:"Fundamentals"},
        {name:"Chemistry", section:"Science", duration:"1 Year", fee:"4000", desc:"Lab + Theory"},
        {name:"Biology", section:"Science", duration:"1 Year", fee:"4000", desc:"Life Science"},
        {name:"Mathematics", section:"Science", duration:"1 Year", fee:"4000", desc:"Advanced Maths"},
        {name:"Environmental Science", section:"Science", duration:"6 Months", fee:"3500", desc:"Eco Study"},

        // Design Section
        {name:"Graphic Design", section:"Design", duration:"4 Months", fee:"6000", desc:"Photoshop"},
        {name:"UI/UX Design", section:"Design", duration:"4 Months", fee:"6500", desc:"Figma"},
        {name:"Animation", section:"Design", duration:"5 Months", fee:"7000", desc:"2D & 3D"},
        {name:"Video Editing", section:"Design", duration:"3 Months", fee:"5000", desc:"Premiere Pro"},
        {name:"Interior Design", section:"Design", duration:"6 Months", fee:"8000", desc:"Architecture Basics"},

        // Commerce Section
        {name:"Accounting", section:"Commerce", duration:"6 Months", fee:"5000", desc:"Tally"},
        {name:"Banking", section:"Commerce", duration:"6 Months", fee:"6000", desc:"Bank Exams"},
        {name:"Taxation", section:"Commerce", duration:"4 Months", fee:"5500", desc:"GST & Income Tax"},
        {name:"Investment Planning", section:"Commerce", duration:"4 Months", fee:"6000", desc:"Stock Market"},
        {name:"Economics", section:"Commerce", duration:"1 Year", fee:"4500", desc:"Micro & Macro"},

        // Additional Courses
        {name:"Spoken English", section:"Language", duration:"3 Months", fee:"3000", desc:"Communication"},
        {name:"German Language", section:"Language", duration:"6 Months", fee:"6000", desc:"A1 to B1"},
        {name:"French Language", section:"Language", duration:"6 Months", fee:"6000", desc:"Basic French"},
        {name:"Personality Development", section:"Skill", duration:"3 Months", fee:"3500", desc:"Soft Skills"},
        {name:"Public Speaking", section:"Skill", duration:"2 Months", fee:"2500", desc:"Confidence"},
        {name:"Photography", section:"Creative", duration:"3 Months", fee:"4000", desc:"Camera Basics"},
        {name:"Music Production", section:"Creative", duration:"6 Months", fee:"7500", desc:"Audio Editing"},
        {name:"Yoga Training", section:"Health", duration:"3 Months", fee:"3000", desc:"Fitness"},
        {name:"Nutrition Course", section:"Health", duration:"4 Months", fee:"4500", desc:"Diet Planning"},
        {name:"Robotics", section:"IT", duration:"6 Months", fee:"9000", desc:"Robotics Engineering"}
    ];

    localStorage.setItem("courses", JSON.stringify(defaultCourses));
}

if(!localStorage.getItem("enrollments")){
    localStorage.setItem("enrollments", JSON.stringify({}));
}

// Register
function register(){
    let u = regUser.value;
    let p = regPass.value;
    let users = JSON.parse(localStorage.getItem("users"));
    users.push({username:u,password:p});
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered Successfully");
}

// Login
function login(){
    let u = loginUser.value;
    let p = loginPass.value;
    let users = JSON.parse(localStorage.getItem("users"));

    if(u==="admin" && p==="admin"){
        adminPanel.classList.remove("hidden");
        loadAdmin();
        return;
    }

    let found = users.find(user=>user.username===u && user.password===p);
    if(found){
        currentUser=u;
        studentPanel.classList.remove("hidden");
        loadCourses();
    } else {
        alert("Invalid Login");
    }
}

// Load Courses
function loadCourses(){
    let courses = JSON.parse(localStorage.getItem("courses"));
    let list = document.getElementById("courseList");
    list.innerHTML="";

    courses.forEach((course,index)=>{
        let li=document.createElement("li");
        li.innerHTML=`
            ${course.name} 
            <button onclick="viewDetails(${index})">Details</button>
            <button onclick="enroll('${course.name}')">Enroll</button>
        `;
        list.appendChild(li);
    });
    loadMyCourses();
}

// View Details Page
function viewDetails(index){
    localStorage.setItem("selectedCourse", index);
    window.location.href="details.html";
}

// Show Details
if(window.location.pathname.includes("details.html")){
    let courses = JSON.parse(localStorage.getItem("courses"));
    let index = localStorage.getItem("selectedCourse");
    let course = courses[index];

    document.getElementById("dName").innerText = course.name;
    document.getElementById("dDuration").innerText = course.duration;
    document.getElementById("dFee").innerText = course.fee;
    document.getElementById("dDesc").innerText = course.desc;
}

// Back button
function goBack(){
    window.location.href="index.html";
}

// Enroll
function enroll(course){
    let enrollments = JSON.parse(localStorage.getItem("enrollments"));
    if(!enrollments[currentUser]) enrollments[currentUser]=[];
    enrollments[currentUser].push(course);
    localStorage.setItem("enrollments", JSON.stringify(enrollments));
    loadMyCourses();
}

// Load My Courses
function loadMyCourses(){
    let enrollments = JSON.parse(localStorage.getItem("enrollments"));
    let list = document.getElementById("myCourses");
    list.innerHTML="";

    if(enrollments[currentUser]){
        enrollments[currentUser].forEach(course=>{
            let li=document.createElement("li");
            li.textContent=course;
            list.appendChild(li);
        });
    }
}

// Admin Add Course
function addCourse(){
    let name = courseName.value;
    let duration = courseDuration.value;
    let fee = courseFee.value;

    let courses = JSON.parse(localStorage.getItem("courses"));
    courses.push({name,duration,fee,desc:"New Course Added"});
    localStorage.setItem("courses", JSON.stringify(courses));
    loadAdmin();
}

// Load Admin
function loadAdmin(){
    let courses = JSON.parse(localStorage.getItem("courses"));
    let list = document.getElementById("adminCourses");
    list.innerHTML="";

    courses.forEach((course,index)=>{
        let li=document.createElement("li");
        li.innerHTML=`
            ${course.name}
            <button onclick="deleteCourse(${index})">Delete</button>
        `;
        list.appendChild(li);
    });
}

// Delete Course
function deleteCourse(index){
    let courses = JSON.parse(localStorage.getItem("courses"));
    courses.splice(index,1);
    localStorage.setItem("courses", JSON.stringify(courses));
    loadAdmin();
}
