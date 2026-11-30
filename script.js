// Function 1: Filter courses by category ('all', 'core', or 'industry')
function filterCourses(category, clickedButton) {
  // Highlight the active button
  let buttons = document.querySelectorAll('.btn');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('active');
  }
  clickedButton.classList.add('active');

  // Show or hide course cards
  let courses = document.querySelectorAll('.course');
  for (let i = 0; i < courses.length; i++) {
    if (category === 'all' || courses[i].classList.contains(category)) {
      courses[i].style.display = 'block';
    } else {
      courses[i].style.display = 'none';
    }
  }
}

// Function 2: Handle contact form submission
function submitForm(event) {
  event.preventDefault(); // Prevents the page from refreshing

  let name = document.getElementById('studentName').value;
  let status = document.getElementById('statusMsg');

  status.textContent = 'Thank you, ' + name + '! Your inquiry has been received.';

  // Clear input fields
  document.getElementById('studentName').value = '';
  document.getElementById('studentEmail').value = '';
  document.getElementById('studentMsg').value = '';
}