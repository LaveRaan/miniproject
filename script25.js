// ARRAY
let employees=[];

// ADD EMPLOYEE
document.getElementById("empForm").addEventListener("submit", function(e){
    e.preventDefault();
    // INPUT
    let name=document.getElementById("name").value.trim();
    let salary=Number(document.getElementById("salary").value);
    let department=document.getElementById("department").value.trim();

    // VALIDATION
    if(name==="" || salary==="" || department===""){
        alert("Fill all fields");
        return;
    }

    // OBJECT
    let emp={
        name:name.toUpperCase(), // STRING METHOD
        salary:salary,
        department:department
    };

    // PUSH
    employees.push(emp);

    alert("Employee Added");

    // JSON
    let json=JSON.stringify(employees);
    console.log("JSON:",json);

    // JSON PARSE
    let parsed=JSON.parse(json);
    console.log("Parsed:",parsed);
});


// ARROW FUNCTION DISPLAY
const showEmployees=()=>{
    let output="";
    // FOR LOOP
    for(let i=0;i<employees.length;i++){
        console.log(employees[i]);
}

// FOR OF + DESTRUCTURING
for(let emp of employees){
    let {name,salary,department}=emp;
    let status=salary>30000?"High salary":"Low salary";  // CONDITION
    output+=`
Name: ${name} |
Salary: ${salary} |
Department: ${department} |
<span class="${salary>30000?"high":"low"}">${status}</span>
<br>`;
}
    // MAP
    let salaries=employees.map(e=>e.salary);
    console.log("Salaries:",salaries);

    // FILTER
    let high=employees.filter(e=>e.salary>30000);
    console.log("High salary employees:",high);

    // REDUCE
    let total=employees.reduce((sum,e)=>sum+e.salary,0);
    console.log("Total salary:",total);

    // SPREAD
    let copy=[...employees];
    console.log("Copy:",copy);

    // REST
    function sum(...nums){
        return nums.reduce((a,b)=>a+b,0);
    }
    console.log("Rest sum:",sum(...salaries));
    document.getElementById("output").innerHTML=output;
};



// POP
function deleteLast(){
    employees.pop();
    alert("Last employee deleted");
    showEmployees();
}
// SHIFT
function deleteFirst(){
    employees.shift();
    alert("First employee deleted");
    showEmployees();
}


// AVERAGE SALARY
function showAverage(){
    let total=employees.reduce((sum,e)=>sum+e.salary,0);
    let avg=employees.length?total/employees.length:0;
    document.getElementById("output").innerHTML=
`Average Salary: ${avg}`;
}


// PROMISE FAKE LOADING
function fakeLoading(){
    return new Promise(resolve=>{
        document.getElementById("output").innerHTML="Loading...";
        setTimeout(()=>resolve("Loaded"),2000);
});

}



// AJAX API LOAD
function loadAPI(){
    fakeLoading().then(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=>res.json())
        .then(data=>{
            let output="API Employees:<br>";
            data.slice(0,5).forEach(user=>{
                output+=`Name: ${user.name}<br>`;
            });
            document.getElementById("output").innerHTML=output;
        });
    });

}