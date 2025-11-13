function showInput(type) {
    document.getElementById("manualInput").style.display = (type === "manual")
        ? "block"
        : "none";
    document.getElementById("dataPickerInput").style.display = (type === "picker")
        ? "block"
        : "none";

    document.getElementById("result").innerText = "";
}

//age cal
function calculateAge() {
    const manualDOB = document.getElementById("manualDOB").value;
    const pickerDOB = document.getElementById("pickerDOB").value;
    let dobStr = manualDOB || pickerDOB;
    if (!dobStr) {
        document.getElementById("result").innerText =
            "Please enter or select your date of birth";
        return;
    }
    let dob = new Date(dobStr);
    let today = new Date();
    if (dob > today) {
        document.getElementById("result").innerText =
            "DOB cannot be in the future!";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += prevMonthDays;

    }
    if (months < 0) {
        years--;
        months += 12;

    }
    document.getElementById("result").innerHTML = `You are <strong>${years}</strong>years,<strong>${months}</strong>months,<strong>${days}</strong>days old.`;


}

//toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    document.getElementById("container").classList.toggle("dark-mode");
}