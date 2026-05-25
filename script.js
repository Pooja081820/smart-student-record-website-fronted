// Load data from LocalStorage
function getRawData() {
    return localStorage.getItem("students") || "";
}

// Show the data in the table
function displayData() {
    const tbody = document.querySelector("#studentTable tbody");
    tbody.innerHTML = "";
    
    let raw = getRawData();
    if (!raw) return;

    let students = raw.split(";");
    
    for (let i = 0; i < students.length; i++) {
        if (!students[i]) continue; // Skip empty strings

        let detail = students[i].split("|");
        let row = tbody.insertRow();
        
        row.innerHTML = `
            <td>${detail[0]}</td>
            <td>${detail[1]}</td>
            <td>${detail[2]}</td>
            <td>${detail[3]}</td>
            <td>
                <button class="edit-btn" onclick="editRecord(${i})">Edit</button>
                <button class="del-btn" onclick="deleteRecord(${i})">Delete</button>
            </td>
        `;
    }
}

// Add or Update record
function saveStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;
    let marks = document.getElementById("marks").value;
    let index = document.getElementById("editIndex").value;

    if (!name || !roll || !course || !marks) {
        alert("Please fill all fields");
        return;
    }

    let studentStr = name + "|" + roll + "|" + course + "|" + marks;
    let raw = getRawData();
    let students = raw ? raw.split(";") : [];

    if (index === "-1") {
        // Add new
        students.push(studentStr);
    } else {
        // Update existing
        students[index] = studentStr;
    }

    localStorage.setItem("students", students.join(";"));
    
    // Reset Form
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
    document.getElementById("marks").value = "";
    document.getElementById("editIndex").value = "-1";
    document.getElementById("saveBtn").innerText = "Save Student";

    displayData();
}

// Prepare form for editing
function editRecord(i) {
    let students = getRawData().split(";");
    let detail = students[i].split("|");

    document.getElementById("name").value = detail[0];
    document.getElementById("roll").value = detail[1];
    document.getElementById("course").value = detail[2];
    document.getElementById("marks").value = detail[3];
    document.getElementById("editIndex").value = i;
    document.getElementById("saveBtn").innerText = "Update Student";
}

// Remove record
function deleteRecord(i) {
    let students = getRawData().split(";");
    students.splice(i, 1);
    localStorage.setItem("students", students.join(";"));
    displayData();
}

// Initial display call
displayData();