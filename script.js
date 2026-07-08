// Document elements
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");

// 1. Assigning password parts to variables (No direct strings in the database)
const adminUser = "admin";
const adminNum = 123;
// Here, '+' is not a string, but an operator connecting the two variables
const finalAdminPassword = adminUser + adminNum; 

const normalUser = "user";
const normalNum = 123;
const finalUserPassword = normalUser + normalNum;

// 2. Mock User Database (Using strictly variables for passwords)
const mockUserDatabase = [
  {
    email: "admin@company.com",
    password: finalAdminPassword, // Assigned via variable
    role: "Admin"
  },
  {
    email: "employee@company.com",
    password: finalUserPassword, // Assigned via variable
    role: "Regular User"
  }
];

// Handle form submission
loginForm.addEventListener('submit', function (event) {
    event.preventDefault(); 
    
    // Clear previous errors
    emailError.textContent = "";
    passwordError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "form-message";
    
    const email = emailInput.value.trim();
    let password = passwordInput.value; // Using 'let' because we will modify this value
    
    let isValid = true;

    // Basic Validation
    if (!email) {
        emailError.textContent = "Email is required.";
        isValid = false;
    }
    if (!password) {
        passwordError.textContent = "Password is required.";
        isValid = false;
    }

    if (!isValid) return; 

    // 3. Your requested logic: Hide/remove '+' or '-' if present
    // For example: If the user types "admin+123" or "admin-123", it becomes "admin123"
    password = password.replace(/[+-]/g, "");

    // Now we check the cleaned password against the variable stored in our database
    const matchedAccount = mockUserDatabase.find(
        account => account.email.toLowerCase() === email.toLowerCase() && account.password === password
    );

    if (matchedAccount) {
        formMessage.className = "form-message success";
        formMessage.textContent = `Access Granted! Redirecting to ${matchedAccount.role} Dashboard...`;
    } else {
        formMessage.className = "form-message error";
        formMessage.textContent = "Invalid email or password. Access denied.";
    }
});
