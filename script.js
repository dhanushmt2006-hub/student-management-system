// const nameInput = document.getElementById("name");
// const usnInput = document.getElementById("usn");
// const branchInput = document.getElementById("branch");
// const semesterInput = document.getElementById("semester");

// const addStudentBtn = document.getElementById("addStudentBtn");
// const studentList = document.getElementById("studentList");

// // addStudentBtn.addEventListener("click", function () {
// //     console.log("Student button clicked");
// // });
// //printing the student details in the console when the button is clicked
// // addStudentBtn.addEventListener("click", function () {

// //     const student = {
// //         name: nameInput.value,
// //         usn: usnInput.value,
// //         branch: branchInput.value,
// //         semester: semesterInput.value
// //     };

// //     console.log(student);

// // });
// const students = [];
// // store mutltiple students and display it in the website
// addStudentBtn.addEventListener("click", function () {

//     if (
//         nameInput.value === "" ||
//         usnInput.value === "" ||
//         branchInput.value === "" ||
//         semesterInput.value === "1-8"
//     ) {
//         alert("Please fill all fields");
//         return;
//     }

//     const student = {
//         name: nameInput.value,
//         usn: usnInput.value,
//         branch: branchInput.value,
//         semester: semesterInput.value
//     };

//     students.push(student);

//     displayStudents();

// });
// //display student js script

// // function displayStudents() {

// //     studentList.innerHTML = "";

// //     students.forEach(function(student) {

// //         const studentDiv = document.createElement("div");

// //         studentDiv.innerHTML = `
// //             <h3>${student.name}</h3>
// //             <p>USN: ${student.usn}</p>
// //             <p>Branch: ${student.branch}</p>
// //             <p>Semester: ${student.semester}</p>
// //             <hr>
// //         `;

// //         studentList.appendChild(studentDiv);

// //     });

// // }
// students.forEach(function(student, index) {

//     const studentDiv = document.createElement("div");

//     // innerHTML here...

//     const editBtn = studentDiv.querySelector(".editBtn");

//     editBtn.addEventListener("click", function () {

//         nameInput.value = student.name;
//         usnInput.value = student.usn;
//         branchInput.value = student.branch;
//         semesterInput.value = student.semester;

//         editIndex = index;

//         addStudentBtn.textContent = "Update Student";
//     });

//     studentList.appendChild(studentDiv);
// });
// // studentDiv.innerHTML = `
// //     <h3>${student.name}</h3>
// //     <p>USN: ${student.usn}</p>
// //     <p>Branch: ${student.branch}</p>
// //     <p>Semester: ${student.semester}</p>

// //     <button class="deleteBtn">Delete</button>

// //     <hr>
// // `;
// function displayStudents() {

//     studentList.innerHTML = "";

//     students.forEach(function(student, index) {

//         const studentDiv = document.createElement("div");

//         studentDiv.innerHTML = `
//             <h3>${student.name}</h3>
//             <p>USN: ${student.usn}</p>
//             <p>Branch: ${student.branch}</p>
//             <p>Semester: ${student.semester}</p>

//             <button class="deleteBtn">Delete</button>
//             <button class="editBtn">Edit</button>
//             <button class="deleteBtn">Delete</button>

//             <hr>
//         `;

//         const deleteBtn = studentDiv.querySelector(".deleteBtn");

//         deleteBtn.addEventListener("click", function () {

//             students.splice(index, 1);

//             displayStudents();

//         });

//         studentList.appendChild(studentDiv);

//     });

// }

// editBtn.addEventListener("click", function () {

//     nameInput.value = student.name;
//     usnInput.value = student.usn;
//     branchInput.value = student.branch;
//     semesterInput.value = student.semester;

//     editIndex = index;

//     addStudentBtn.textContent = "Update Student";

// });
//the after code is all about complete crud operation.
const nameInput = document.getElementById("name");
const usnInput = document.getElementById("usn");
const branchInput = document.getElementById("branch");
const semesterInput = document.getElementById("semester");

const addStudentBtn = document.getElementById("addStudentBtn");
const studentList = document.getElementById("studentList");

const students = [];

let editIndex = -1;

addStudentBtn.addEventListener("click", function () {

    if (
        nameInput.value === "" ||
        usnInput.value === "" ||
        branchInput.value === "" ||
        semesterInput.value === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const semester = Number(semesterInput.value);

    if (semester < 1 || semester > 8) {
        alert("Semester must be between 1 and 8");
        return;
    }

    const student = {
        name: nameInput.value,
        usn: usnInput.value,
        branch: branchInput.value,
        semester: semester
    };

    if (editIndex === -1) {

        students.push(student);

    } else {

        students[editIndex] = student;

        editIndex = -1;

        addStudentBtn.textContent = "Add Student";
    }

    displayStudents();

    clearInputs();
});

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function (student, index) {

        const studentDiv = document.createElement("div");

        studentDiv.innerHTML = `
            <h3>${student.name}</h3>
            <p><strong>USN:</strong> ${student.usn}</p>
            <p><strong>Branch:</strong> ${student.branch}</p>
            <p><strong>Semester:</strong> ${student.semester}</p>

            <button class="editBtn">Edit</button>
            <button class="deleteBtn">Delete</button>

            <hr>
        `;

        const editBtn = studentDiv.querySelector(".editBtn");
        const deleteBtn = studentDiv.querySelector(".deleteBtn");

        editBtn.addEventListener("click", function () {

            nameInput.value = student.name;
            usnInput.value = student.usn;
            branchInput.value = student.branch;
            semesterInput.value = student.semester;

            editIndex = index;

            addStudentBtn.textContent = "Update Student";
        });

        deleteBtn.addEventListener("click", function () {

            students.splice(index, 1);

            displayStudents();
        });

        studentList.appendChild(studentDiv);
    });
}

function clearInputs() {

    nameInput.value = "";
    usnInput.value = "";
    branchInput.value = "";
    semesterInput.value = "";
}