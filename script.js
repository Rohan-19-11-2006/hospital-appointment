/* =========================
   USER AUTHENTICATION
========================= */

function registerUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("All fields are required");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Registration successful");
    window.location.href = "login.html";
}

function loginUser() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
        alert("Invalid login credentials");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "index.html";
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

/* =========================
   APPOINTMENT BOOKING
========================= */

function bookAppointment() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        alert("Please login again");
        return;
    }

    const contact = document.getElementById("contact").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const slot = document.getElementById("slot").value;
    const reason = document.getElementById("reason").value;

    if (!contact || !age || !gender || !doctor || !date || !slot || !reason) {
        alert("Please fill all fields");
        return;
    }

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    let exists = appointments.find(a =>
        a.doctor === doctor &&
        a.date === date &&
        a.slot === slot
    );

    if (exists) {
        alert("Doctor already booked for this time slot");
        return;
    }

    appointments.push({
        patient: currentUser.name,
        email: currentUser.email,
        contact,
        age,
        gender,
        doctor,
        date,
        slot,
        reason,
        status: "Pending"
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));
    alert("Appointment booked successfully");

    document.querySelectorAll("input, select, textarea").forEach(e => e.value = "");
}

/* =========================
   SHOW APPOINTMENTS
========================= */

function loadAppointments() {
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    let table = document.getElementById("appointmentTable");

    if (!appointments.length) {
        table.innerHTML = "<tr><td colspan='6'>No Appointments Found</td></tr>";
        return;
    }

    table.innerHTML = "";
    appointments.forEach(a => {
        table.innerHTML += `
            <tr>
                <td>${a.patient}</td>
                <td>${a.doctor}</td>
                <td>${a.date}</td>
                <td>${a.slot}</td>
                <td>${a.reason}</td>
                <td>${a.status}</td>
            </tr>`;
    });
}

/* =========================
   FEEDBACK SECTION
========================= */

function submitFeedback() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        alert("Login required");
        return;
    }

    const doctor = document.getElementById("doctor").value;
    const rating = document.getElementById("rating").value;
    const message = document.getElementById("message").value;

    if (!doctor || !rating || !message) {
        alert("Please fill all fields");
        return;
    }

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbacks.push({
        patient: currentUser.name,
        doctor,
        rating,
        message
    });

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
    alert("Feedback submitted successfully");

    document.getElementById("doctor").value = "";
    document.getElementById("rating").value = "";
    document.getElementById("message").value = "";
}
