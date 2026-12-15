// Set minimum appointment date to today
const dateInput = document.getElementById("date");

const today = new Date().toISOString().split("T")[0];
dateInput.min = today;


// Select Doctor
function selectDoctor(doctorName) {
    document.getElementById("doctor").value = doctorName;

    document.getElementById("appointment").scrollIntoView({
        behavior: "smooth"
    });
}


// Appointment Form
const form = document.getElementById("appointmentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const doctor = document.getElementById("doctor").value;
    const date = dateInput.value;

    const appointment = {
        name: name,
        email: email,
        phone: phone,
        doctor: doctor,
        date: date
    };

    // Save appointment in Local Storage
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.push(appointment);

    localStorage.setItem("appointments", JSON.stringify(appointments));

    document.getElementById("message").textContent =
        "Appointment booked successfully! Thank you, " + name + ".";

    form.reset();
});