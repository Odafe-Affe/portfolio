// Smooth Scrolling for Navigation Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Validation and Submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        alert('Thank you for your message! I will get back to you soon.');
        // Here you could send the data to a server, e.g., via fetch()
        this.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// Project Modal Functionality
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalLink = document.getElementById('modal-link');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.view-project').forEach(button => {
    button.addEventListener('click', function() {
        const projectId = this.parentElement.getAttribute('data-project');
        let title, description, link;

        switch(projectId) {
            case '1':
                title = 'E-Commerce Site';
                description = 'Detailed description of the e-commerce project...';
                link = '#';
                break;
            case '2':
                title = 'Portfolio Website';
                description = 'Detailed description of the portfolio project...';
                link = '#';
                break;
            case '3':
                title = 'Blog Platform';
                description = 'Detailed description of the blog project...';
                link = '#';
                break;
        }

        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modalLink.href = link;
        modal.style.display = 'block';
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});