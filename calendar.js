"use strict";
const getElement = selector => document.querySelector(selector);

window.onload = () => { // Run code when page loads
    const calendar = getElement("#calendar"); // Get calendar html
    const monthYear = getElement("#month_year"); // Get monthYear HTML

    const today = new Date(); // Get today's date

    const currentMonth = today.getMonth(); // Returns 0-11
    const currentYear = today.getFullYear(); // Gets year
    const currentDate = today.getDate(); // Gets day of the month

    // Display month and year as readable name
    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    monthYear.textContent = `${monthNames[currentMonth]} ${currentYear}`; // Display month and year

    const firstDay = new Date(currentYear, currentMonth, 1).getDay(); // Create first day of the month

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate(); // Number of days in the month (accounts for 28-31 days)

    let date = 1; // Start counting dates

    // Create up to 6 weeks as rows
    for (let i = 0; i < 6; i++) {
        let row = document.createElement("tr");

        // Create 7 days as cells
        for (let j = 0; j < 7; j++) {
            let cell = document.createElement("td");

            if (i === 0 && j < firstDay) {
                // Empty cells before first day
                cell.textContent = "";
            } else if (date > daysInMonth) {
                // Empty cells after last day
                cell.textContent = "";
            } else {
                cell.textContent = date;

                // Highlight today's date by checking if cell is = today
                if (
                    date === currentDate &&
                    currentMonth === today.getMonth() &&
                    currentYear === today.getFullYear()
                ) {
                    cell.classList.add("today");
                }

                date++; // Move to next day
            }

            row.appendChild(cell); // Add cell to row
        }

        calendar.appendChild(row); // Add cell to row
    }
};