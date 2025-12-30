document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');
    const formSection = document.getElementById('form-section');
    const successSection = document.getElementById('success-section');
    const submitButton = document.getElementById('submit-btn');
    const loadingIndicator = document.getElementById('loading-indicator');
    const whatsappLink = document.getElementById('whatsapp-link');

    const PHONE_NUMBER = "+918550095235"; // Replace with your actual WhatsApp number including country code

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const object = {};
        formData.forEach((value, key) => {
            object[key] = value;
        });
        const json = JSON.stringify(object);
        
        submitButton.disabled = true;
        loadingIndicator.style.display = 'block';

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            let jsonResponse = await response.json();
            if (response.status == 200) {
                formSection.style.display = 'none';
                successSection.style.display = 'block';

                // WhatsApp URL Generation
                const assignmentType = formData.get('assignment_type');
                const deadline = formData.get('deadline');
                const usn = formData.get('usn');

                const message = `Hi, I just submitted an order for a ${assignmentType} due on ${deadline}. My USN is ${usn}.`;
                const encodedMessage = encodeURIComponent(message);
                
                whatsappLink.href = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
            } else {
                console.log(response);
                alert(jsonResponse.message || 'An error occurred.');
            }
        })
        .catch(error => {
            console.log(error);
            alert('An error occurred while submitting the form.');
        })
        .finally(() => {
            submitButton.disabled = false;
            loadingIndicator.style.display = 'none';
        });
    });
});
