// REGISTER FUNCTION
function register() {
    let username = document.getElementById("regUser").value.trim();
    let password = document.getElementById("regPass").value.trim();
    let emailField = document.getElementById("email");
    let termsField = document.getElementById("terms");

    if (username === "" || password === "") {
        alert("Please fill all required fields");
        return;
    }

    if (emailField && emailField.value.trim() === "") {
        alert("Please enter email");
        return;
    }

    if (termsField && !termsField.checked) {
        alert("Please agree to Terms & Conditions");
        return;
    }

    localStorage.setItem("registeredUser", username);
    localStorage.setItem("registeredPass", password);
    localStorage.setItem("registeredEmail", emailField.value.trim());

    alert("Registration successful! Please login.");
    window.location.href = "login1.html";
}


// LOGIN FUNCTION
function login() {
    let username = document.getElementById("loginUser").value.trim();
    let password = document.getElementById("loginPass").value.trim();

    const savedUser = localStorage.getItem("registeredUser");
    const savedPass = localStorage.getItem("registeredPass");

    if (username === "" || password === "") {
        alert("Please enter username and password");
        return;
    }

    if (username === savedUser && password === savedPass) {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login successful");
        window.location.href = "courses1.html";
    } else {
        alert("Invalid username or password");
    }
}


// SEARCH COURSE FUNCTION
function searchCourse() {
    let input = document.getElementById("searchCourse").value.trim().toLowerCase();
    let message = document.getElementById("searchMessage");
    let courses = document.querySelectorAll(".course");

    let found = false;

    courses.forEach(course => {
        let title = course.querySelector("h3").innerText.toLowerCase();

        if (title.includes(input) || input === "") {
            course.style.display = "block";
            found = true;
        } else {
            course.style.display = "none";
        }
    });

    if (input === "") {
        message.innerText = "Showing all courses";
    } else if (found) {
        message.innerText = "Course found successfully";
    } else {
        message.innerText = "No course found";
    }
}


// ENROLL FUNCTION
function enroll(courseName) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        let enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

        if (!enrolledCourses.includes(courseName)) {
            enrolledCourses.push(courseName);
            localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
            alert(courseName + " enrolled successfully");
        } else {
            alert("You already enrolled in " + courseName);
        }
    } else {
        alert("Please login first to enroll");
        window.location.href = "login1.html";
    }
}


// LOAD PROFILE DATA
function loadProfile() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
        alert("Please login first");
        window.location.href = "login1.html";
        return;
    }

    const name = localStorage.getItem("registeredUser") || "Not Available";
    const email = localStorage.getItem("registeredEmail") || "Not Available";
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    const nameField = document.getElementById("profileName");
    const emailField = document.getElementById("profileEmail");
    const countField = document.getElementById("courseCount");
    const listField = document.getElementById("enrolledCoursesList");

    if (nameField) nameField.innerText = name;
    if (emailField) emailField.innerText = email;
    if (countField) countField.innerText = enrolledCourses.length;

    if (listField) {
        listField.innerHTML = "";

        if (enrolledCourses.length === 0) {
            listField.innerHTML = "<li>No courses enrolled yet</li>";
        } else {
            enrolledCourses.forEach(course => {
                let li = document.createElement("li");
                li.innerText = course;
                listField.appendChild(li);
            });
        }
    }
}


// LOGOUT FUNCTION
function logout() {
    localStorage.removeItem("isLoggedIn");
    alert("Logged out successfully");
    window.location.href = "login1.html";
}


// AUTO LOAD PROFILE PAGE
window.onload = function () {
    if (document.getElementById("profileName")) {
        loadProfile();
    }
};