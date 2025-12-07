const specializations = [
    "Cardiology","Neurology","Orthopedics","Pediatrics","Dermatology","Ophthalmology",
    "Psychiatry","Gynecology","Obstetrics","Urology","General Surgery","Internal Medicine",
    "Family Medicine","ENT","Radiology","Anesthesiology","Emergency Medicine","Oncology",
    "Gastroenterology","Nephrology","Endocrinology","Pulmonology","Rheumatology",
    "Hematology","Plastic Surgery","Neurosurgery","Cardiothoracic Surgery","Vascular Surgery",
    "Infectious Diseases","Pathology","Immunology","Dentistry","Nutrition and Dietetics",
    "Physiotherapy","Occupational Therapy","Speech and Language Therapy"
];

let specSelect = document.getElementById("specialization");
specializations.forEach(s => {
    let opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    specSelect.appendChild(opt);
});

// Toggle Doctors/Patients
document.getElementById("doctorBtn").onclick = () => {
    doctorBtn.classList.add("active");
    patientBtn.classList.remove("active");
    specSelect.style.display = "block";
    document.querySelectorAll(".patientOnly").forEach(el => el.style.display = "none");
};

document.getElementById("patientBtn").onclick = () => {
    patientBtn.classList.add("active");
    doctorBtn.classList.remove("active");
    specSelect.style.display = "none";
    document.querySelectorAll(".patientOnly").forEach(el => el.style.display = "block");
};

// Validation
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    const nameRegex = /^[A-Za-z ]{2,50}$/;
    if (!nameRegex.test(name.value)) {
        nameError.innerText = "Name 2-50 letters only";
        valid = false;
    } else nameError.innerText = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        emailError.innerText = "Invalid email";
        valid = false;
    } else emailError.innerText = "";

    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passRegex.test(password.value)) {
        passwordError.innerText = "8+ chars, upper/lowercase, number";
        valid = false;
    } else passwordError.innerText = "";

    if (password.value !== confirmPassword.value) {
        confirmPasswordError.innerText = "Passwords do not match";
        valid = false;
    } else confirmPasswordError.innerText = "";

    // Doctor only
    if (specSelect.style.display === "block" && specSelect.value === "") {
        specializationError.innerText = "Select specialization";
        valid = false;
    } else specializationError.innerText = "";

    // Patient only
    if (specSelect.style.display === "none") {
        let ageVal = parseInt(age.value);
        if (!ageVal || ageVal < 1 || ageVal > 120) {
            ageError.innerText = "Age 1-120";
            valid = false;
        } else ageError.innerText = "";

        if (gender.value !== "male" && gender.value !== "female") {
            genderError.innerText = "Select gender";
            valid = false;
        } else genderError.innerText = "";

        const phoneRegex = /^[0-9]{10,15}$/;
        if (!phoneRegex.test(phone.value)) {
            phoneError.innerText = "Phone 10-15 digits";
            valid = false;
        } else phoneError.innerText = "";
    }

    if (valid) alert("Registered successfully!");
});
