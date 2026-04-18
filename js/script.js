document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Live Date & Time
    function updateClock() {
    try {
        document.getElementById('live-date-time').innerText = new Date().toLocaleString();
    } catch (e) {
        console.error("Clock element not found:", e.message);
    }
}

setInterval(updateClock, 1000);
updateClock();

    // 2. Bootstrap Form Validation
    const forms = document.querySelectorAll('.needs-validation');

    Array.prototype.slice.call(forms).forEach(function (form) {
        form.addEventListener('submit', function (event) {
            // Check if form is valid based on HTML attributes (required, type="email", pattern)
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                alert("Success! Your message has been sent.");
            }

            form.classList.add('was-validated');
        }, false);
    });
});