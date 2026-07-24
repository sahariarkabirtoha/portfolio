// Function to fetch and display current live date and time inside footer
function updateDateTime() {
    // Selecting the footer paragraph element by ID
    const dateTimeElement = document.getElementById('date-time');
    
    // Getting current date and time object
    const now = new Date();
    
    // Defining date formatting options
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    
    // Converting date object into readable string format
    const formattedDateTime = now.toLocaleDateString('en-US', options);
    
    // Updating the HTML content inside element
    dateTimeElement.textContent = "Current Date & Time: " + formattedDateTime;
}

// Executing function immediately when page loads
updateDateTime();

// Updating time dynamically every 1 second (1000 milliseconds)
setInterval(updateDateTime, 1000);
