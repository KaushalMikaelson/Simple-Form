document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        country: document.getElementById('country').value,
        message: document.getElementById('message').value,
        newsletter: document.getElementById('newsletter').checked
    };
    
    console.log('Form Data:', formData);
    
    document.getElementById('successMessage').style.display = 'block';
    
    this.reset();
    
    setTimeout(() => {
        document.getElementById('successMessage').style.display = 'none';
    }, 3000);
});
