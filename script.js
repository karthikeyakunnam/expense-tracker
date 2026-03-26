let btn = document.querySelector("#addBtn")
let amountInput = document.querySelector("#amount")
let dateInput = document.querySelector("#date")
let categoryInput = document.querySelector("#category")
let list = document.querySelector("#list")
let totalSpan = document.querySelector("#total")
let dailyExpenseSpan = document.querySelector("#dailyExpense")
let weeklyExpenseSpan = document.querySelector("#weeklyExpense")
let monthlyExpenseSpan = document.querySelector("#monthlyExpense")
let yearlyExpenseSpan = document.querySelector("#yearlyExpense")
let categoryBreakdown = document.querySelector("#categoryBreakdown")
let calendarGrid = document.querySelector("#calendarGrid")
let monthYearSpan = document.querySelector("#monthYear")
let prevMonthBtn = document.querySelector("#prevMonth")
let nextMonthBtn = document.querySelector("#nextMonth")
let weeklyBreakdown = document.querySelector("#weeklyBreakdown")
let themeToggleBtn = document.querySelector("#themeToggle")

let currentDate = new Date()
let expenses = []


function initTheme() {
    let savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
        enableDarkMode()
    } else {
        disableDarkMode()
    }
}

function enableDarkMode() {
    document.body.classList.add("dark-mode")
    document.querySelector("header").classList.add("dark-mode")
    if (themeToggleBtn) {
        themeToggleBtn.textContent = "☀️ Light Mode"
    }
    localStorage.setItem("theme", "dark")
}

function disableDarkMode() {
    document.body.classList.remove("dark-mode")
    document.querySelector("header").classList.remove("dark-mode")
    if (themeToggleBtn) {
        themeToggleBtn.textContent = "🌙 Dark Mode"
    }
    localStorage.setItem("theme", "light")
}

function toggleTheme() {
    if (document.body.classList.contains("dark-mode")) {
        disableDarkMode()
    } else {
        enableDarkMode()
    }
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme)
}

// Initialize theme
initTheme()
function setTodayDate() {
    let today = new Date().toISOString().split('T')[0]
    dateInput.value = today
}
function addExpense() {
    let amount = parseFloat(amountInput.value)
    let category = categoryInput.value
    let date = dateInput.value   
    if (!amount || amount <= 0) {
        alert("Please enter a valid amount")
        return
    }
    if (!category) {
        alert("Please select a category")
        return
    }
    if (!date) {
        alert("Please select a date")
        return
    }
    expenses.push({amount: amount, category: category, date: date})
    amountInput.value = ""
    categoryInput.value = ""
    updateDisplay()
}
function getTodayDate() {
    let today = new Date()
    return today.toISOString().split('T')[0]
}
function getWeekStart() {
    let today = new Date()
    let day = today.getDay()
    let diff = today.getDate() - day + (day === 0 ? -6 : 1)
    let weekStart = new Date(today.setDate(diff))
    return weekStart.toISOString().split('T')[0]
}
function getMonthStart() {
    let today = new Date()
    let monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
    return monthStart.toISOString().split('T')[0]
}
function getYearStart() {
    let today = new Date()
    let yearStart = new Date(today.getFullYear(), 0, 1)
    return yearStart.toISOString().split('T')[0]
}
function calculateDailyExpenses() {
    let today = getTodayDate()
    return expenses.reduce(function(sum, expense) {
        return expense.date === today ? sum + expense.amount : sum
    }, 0)
}
function calculateWeeklyExpenses() {
    let weekStart = getWeekStart()
    let today = new Date()
    return expenses.reduce(function(sum, expense) {
        let expenseDate = new Date(expense.date)
        return (expense.date >= weekStart && expenseDate <= today) ? sum + expense.amount : sum
    }, 0)
}
function calculateMonthlyExpenses() {
    let monthStart = getMonthStart()
    let today = new Date()
    return expenses.reduce(function(sum, expense) {
        let expenseDate = new Date(expense.date)
        return (expense.date >= monthStart && expenseDate <= today) ? sum + expense.amount : sum
    }, 0)
}
function calculateYearlyExpenses() {
    let yearStart = getYearStart()
    let today = new Date()
    return expenses.reduce(function(sum, expense) {
        let expenseDate = new Date(expense.date)
        return (expense.date >= yearStart && expenseDate <= today) ? sum + expense.amount : sum
    }, 0)
}

function updateDisplay() {
    // Clear previous list
    list.innerHTML = ""
    
    // Add expenses to list
    expenses.forEach(function(expense, index) {
        let li = document.createElement("li")
        li.textContent = `${expense.date} | Category: ${expense.category} - ₹${expense.amount.toFixed(2)}`
        list.appendChild(li)
    })
    
    // Calculate and display total
    let total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount
    }, 0)
    totalSpan.textContent = total.toFixed(2)
    
    // Update time-based expenses
    dailyExpenseSpan.textContent = calculateDailyExpenses().toFixed(2)
    weeklyExpenseSpan.textContent = calculateWeeklyExpenses().toFixed(2)
    monthlyExpenseSpan.textContent = calculateMonthlyExpenses().toFixed(2)
    yearlyExpenseSpan.textContent = calculateYearlyExpenses().toFixed(2)
    
    displayCategoryBreakdown()
    generateCalendar()
    calculateWeeklyBreakdown()
}

// Function to display category-wise breakdown
function displayCategoryBreakdown() {
    // Create object to store category totals
    let categoryTotals = {}
    
    // Calculate totals for each category
    expenses.forEach(function(expense) {
        if (categoryTotals[expense.category]) {
            categoryTotals[expense.category] += expense.amount
        } else {
            categoryTotals[expense.category] = expense.amount
        }
    })
    categoryBreakdown.innerHTML = ""
    for (let category in categoryTotals) {
        let div = document.createElement("div")
        div.className = "category-item"
        div.textContent = category + ": ₹" + categoryTotals[category].toFixed(2)
        categoryBreakdown.appendChild(div)
    }
}

// Function to generate calendar
function generateCalendar() {
    // Check if elements exist
    if (!calendarGrid || !monthYearSpan) return
    
    let year = currentDate.getFullYear()
    let month = currentDate.getMonth()
    
    // Update header
    monthYearSpan.textContent = new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    
    // Get first day of month and number of days
    let firstDay = new Date(year, month, 1).getDay()
    let daysInMonth = new Date(year, month + 1, 0).getDate()
    
    calendarGrid.innerHTML = ""
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        let emptyDiv = document.createElement("div")
        emptyDiv.className = "calendar-day empty"
        calendarGrid.appendChild(emptyDiv)
    }
    
    // Add day cells
    for (let day = 1; day <= daysInMonth; day++) {
        let dayDiv = document.createElement("div")
        dayDiv.className = "calendar-day"
        
        let dateStr = year + "-" + String(month + 1).padStart(2, '0') + "-" + String(day).padStart(2, '0')
        let dayExpenses = expenses.filter(e => e.date === dateStr)
        
        // Highlight today
        let today = new Date().toISOString().split('T')[0]
        if (dateStr === today) {
            dayDiv.classList.add("today")
        }
        
        // Day number
        let dayNumber = document.createElement("div")
        dayNumber.className = "day-number"
        dayNumber.textContent = day
        dayDiv.appendChild(dayNumber)
        
        // Total for day
        if (dayExpenses.length > 0) {
            let dayTotal = dayExpenses.reduce((sum, e) => sum + e.amount, 0)
            let totalDiv = document.createElement("div")
            totalDiv.className = "day-total"
            totalDiv.textContent = "₹" + dayTotal.toFixed(0)
            dayDiv.appendChild(totalDiv)
            
            // Show categories
            let categoryDiv = document.createElement("div")
            categoryDiv.className = "day-categories"
            dayExpenses.forEach(expense => {
                let catSpan = document.createElement("span")
                catSpan.className = "category-tag"
                catSpan.textContent = expense.category.split(" ")[0]
                catSpan.title = expense.category + ": ₹" + expense.amount.toFixed(2)
                categoryDiv.appendChild(catSpan)
            })
            dayDiv.appendChild(categoryDiv)
        }
        
        calendarGrid.appendChild(dayDiv)
    }
}

// Function to calculate weekly breakdown
function calculateWeeklyBreakdown() {
    // Check if element exists
    if (!weeklyBreakdown) return
    
    let year = currentDate.getFullYear()
    let month = currentDate.getMonth()
    
    // Create array to store weeks
    let weeks = [[], [], [], [], []]
    
    let firstDay = new Date(year, month, 1).getDay()
    let daysInMonth = new Date(year, month + 1, 0).getDate()
    
    let currentWeek = 0
    for (let i = 0; i < firstDay; i++) {
        weeks[0].push(null)
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        if (weeks[currentWeek].length === 7) {
            currentWeek++
        }
        let dateStr = year + "-" + String(month + 1).padStart(2, '0') + "-" + String(day).padStart(2, '0')
        weeks[currentWeek].push(dateStr)
    }
    
    // Calculate totals for each week
    weeklyBreakdown.innerHTML = ""
    weeks.forEach((week, index) => {
        if (week.length === 0) return
        
        let weekTotal = 0
        week.forEach(dateStr => {
            if (dateStr) {
                let dayExpenses = expenses.filter(e => e.date === dateStr)
                weekTotal += dayExpenses.reduce((sum, e) => sum + e.amount, 0)
            }
        })
        
        let weekDiv = document.createElement("div")
        weekDiv.className = "weekly-item"
        
        let startDate = week.find(d => d !== null)
        let endDate = week[week.length - 1]
        
        if (startDate && endDate) {
            let weekLabel = document.createElement("span")
            weekLabel.className = "week-label"
            weekLabel.textContent = "Week " + (index + 1) + ": "
            
            let weekAmount = document.createElement("span")
            weekAmount.className = "week-amount"
            weekAmount.textContent = "₹" + weekTotal.toFixed(2)
            
            weekDiv.appendChild(weekLabel)
            weekDiv.appendChild(weekAmount)
        }
        
        weeklyBreakdown.appendChild(weekDiv)
    })
}

// Allow Enter key to add expense
amountInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addExpense()
    }
})

// Calendar navigation
if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", function() {
        currentDate.setMonth(currentDate.getMonth() - 1)
        generateCalendar()
        calculateWeeklyBreakdown()
    })
}

if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", function() {
        currentDate.setMonth(currentDate.getMonth() + 1)
        generateCalendar()
        calculateWeeklyBreakdown()
    })
}

// Initialize
setTodayDate()
generateCalendar()
calculateWeeklyBreakdown()

// Add click event to button
btn.addEventListener("click", addExpense)