document.querySelector('.consultation-button').addEventListener('click', () => {
    alert('Redirecting to consultation booking...');
  });
  function toggleStep(header) {
    const step = header.parentElement;
    const isActive = step.classList.contains('active');
  
    // Collapse all steps
    document.querySelectorAll('.process-step').forEach(s => {
      s.classList.remove('active');
      s.querySelector('.toggle-icon').src = 'plus-icon.png';
      s.querySelector('.toggle-icon').alt = 'Expand';
    });
  
    // Expand only if it was not already active
    if (!isActive) {
      step.classList.add('active');
      const icon = step.querySelector('.toggle-icon');
      icon.src = 'minus-icon.png';
      icon.alt = 'Collapse';
    }
  }
    