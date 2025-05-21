function toggleAccordion(id) {
    const panel = document.getElementById(`panel-${id}`);
    const button = document.getElementById(`accordion-${id}`);
    const isOpen = panel.classList.contains('hidden') === false;
    
    if (isOpen) {
      panel.classList.add('hidden');
      button.setAttribute('aria-expanded', 'false');
      button.querySelector('i').classList.remove('fa-minus');
      button.querySelector('i').classList.add('fa-plus');
    } else {
      // Close all other panels
      for (let i = 1; i <= 6; i++) {
        if (i !== id) {
          const otherPanel = document.getElementById(`panel-${i}`);
          const otherButton = document.getElementById(`accordion-${i}`);
          otherPanel.classList.add('hidden');
          otherButton.setAttribute('aria-expanded', 'false');
          otherButton.querySelector('i').classList.remove('fa-minus');
          otherButton.querySelector('i').classList.add('fa-plus');
        }
      }
      panel.classList.remove('hidden');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('i').classList.remove('fa-plus');
      button.querySelector('i').classList.add('fa-minus');
    }
  }
  
  // Add event listeners to all accordion buttons
  document.addEventListener('DOMContentLoaded', function() {
    for (let i = 1; i <= 6; i++) {
      const button = document.getElementById(`accordion-${i}`);
      if (button) {
        button.addEventListener('click', () => toggleAccordion(i));
      }
    }
  });