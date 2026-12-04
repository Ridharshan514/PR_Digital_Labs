// js/cursor.js
document.addEventListener("DOMContentLoaded", () => {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  
  if (isTouchDevice) {
    return; // Disable on touch devices
  }

  const cursorOuter = document.getElementById('cursor-outer');
  const cursorInner = document.getElementById('cursor-inner');
  
  // Style Cursor Elements via JS to ensure they are present if CSS misses anything
  cursorOuter.style.width = '20px';
  cursorOuter.style.height = '20px';
  cursorOuter.style.border = '2px solid #00CFFF';
  cursorOuter.style.borderRadius = '50%';
  cursorOuter.style.position = 'fixed';
  cursorOuter.style.pointerEvents = 'none';
  cursorOuter.style.zIndex = '99999';
  cursorOuter.style.transition = 'width 0.2s, height 0.2s, background-color 0.2s, border 0.2s';
  cursorOuter.style.transform = 'translate(-50%, -50%)';

  cursorInner.style.width = '6px';
  cursorInner.style.height = '6px';
  cursorInner.style.backgroundColor = '#FFFFFF';
  cursorInner.style.borderRadius = '50%';
  cursorInner.style.position = 'fixed';
  cursorInner.style.pointerEvents = 'none';
  cursorInner.style.zIndex = '99999';
  cursorInner.style.transition = 'opacity 0.2s';
  cursorInner.style.transform = 'translate(-50%, -50%)';

  let mouseX = 0, mouseY = 0;
  let outerX = 0, outerY = 0;

  // Track mouse position
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update inner exactly
    cursorInner.style.left = `${mouseX}px`;
    cursorInner.style.top = `${mouseY}px`;
  });

  // Lerp function for smooth lagging
  const lerp = (start, end, amount) => (1 - amount) * start + amount * end;

  // Animation loop for outer cursor
  const animateCursor = () => {
    outerX = lerp(outerX, mouseX, 0.15);
    outerY = lerp(outerY, mouseY, 0.15);
    
    cursorOuter.style.left = `${outerX}px`;
    cursorOuter.style.top = `${outerY}px`;
    
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  // Hover states
  const interactables = document.querySelectorAll('a, button, .btn-primary, .btn-outline');

  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOuter.style.width = '50px';
      cursorOuter.style.height = '50px';
      cursorOuter.style.backgroundColor = 'transparent';
      cursorOuter.style.border = '2px solid rgba(0, 207, 255, 0.5)';
      cursorInner.style.opacity = '0';
    });
    
    el.addEventListener('mouseleave', () => {
      cursorOuter.style.width = '20px';
      cursorOuter.style.height = '20px';
      cursorOuter.style.backgroundColor = 'transparent';
      cursorOuter.style.border = '2px solid #00CFFF';
      cursorInner.style.opacity = '1';
    });
  });

  // Mousedown state
  window.addEventListener('mousedown', () => {
    cursorOuter.style.width = '15px';
    cursorOuter.style.height = '15px';
  });

  window.addEventListener('mouseup', () => {
    // Revert size if not hovering, else back to 50px handled implicitly
    if (cursorInner.style.opacity === '1') {
      cursorOuter.style.width = '20px';
      cursorOuter.style.height = '20px';
    } else {
      cursorOuter.style.width = '50px';
      cursorOuter.style.height = '50px';
    }
  });

  // Magnetic effect setup
  const magneticItems = document.querySelectorAll('.btn-primary, .btn-outline');
  
  magneticItems.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Max movement config (15px)
      const maxMove = 15;
      const moveX = (x / (rect.width / 2)) * maxMove;
      const moveY = (y / (rect.height / 2)) * maxMove;
      
      btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
      btn.style.transition = 'transform 0.3s ease';
    });
    
    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'none'; // remove transition for smooth tracking
    });
  });
});
