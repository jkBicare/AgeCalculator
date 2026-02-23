function calculateAge() {
    const month = parseInt(document.getElementById("month").value);
    const day = parseInt(document.getElementById("day").value);
    const year = parseInt(document.getElementById("year").value);
    const result = document.getElementById("result");

    // Validation
    if (!month || !day || !year) {
        result.textContent = "⚠️ Please fill in Month, Day, and Year!";
        return;
    }

    if (month < 1 || month > 12) {
        result.textContent = "⚠️ Invalid Month! (1-12 only)";
        return;
    }

    if (day < 1 || day > 31) {
        result.textContent = "⚠️ Invalid Day! (1-31 only)";
        return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    // Check future date
    if (birthDate > today) {
        result.textContent = "⚠️ Future date detected!";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust days
    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `
        🧪 Age Analysis Complete:<br><br>
        🔩 Years: <strong>${years}</strong><br>
        ⚙️ Months: <strong>${months}</strong><br>
        ⏱️ Days: <strong>${days}</strong>
    `;
}
