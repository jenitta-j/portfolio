function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show the selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Add active class to the clicked nav button
    const activeButton = document.querySelector([onclick="showSection('${sectionId}')"]);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// Add smooth scrolling effect when switching sections
document.addEventListener('DOMContentLoaded', function() {
    // Add click event listeners to project buttons
    const projectButtons = document.querySelectorAll('.project-btn');
    projectButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Project link functionality can be added here!');
        });
    });
    
    // Add click event listener to download resume button
    const downloadBtn = document.querySelector('.download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            alert('Resume download functionality can be added here!');
        });
    }
    
    // Add click event listeners to blog read more buttons
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    readMoreButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Blog post functionality can be added here!');
        });
    });
});