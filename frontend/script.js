document.addEventListener('DOMContentLoaded', () => {
  // ripple effect for buttons
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 1.8;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.position = 'absolute';
      ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
      ripple.style.background = 'radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 40%, transparent 60%)';
      ripple.style.pointerEvents = 'none';
      ripple.style.borderRadius = '50%';
      ripple.style.transform = 'scale(0)';
      ripple.style.opacity = '0.9';
      ripple.style.transition = 'transform 520ms cubic-bezier(.2,.9,.2,1), opacity 520ms';
      ripple.className = 'ripple-helper';
      this.style.position = 'relative';
      this.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = 'scale(1)';
        ripple.style.opacity = '0';
      });
      setTimeout(() => { try { ripple.remove(); } catch (e) {} }, 700);
    });
  });

  // highlight outputs when their text changes
  const outputs = document.querySelectorAll('.output');
  outputs.forEach(out => {
    const mo = new MutationObserver(() => {
      out.classList.remove('pulse');
      // trigger reflow to restart animation
      void out.offsetWidth;
      out.classList.add('pulse');
      setTimeout(() => out.classList.remove('pulse'), 900);
    });
    mo.observe(out, { characterData: true, childList: true, subtree: true });
  });

  // drag-and-drop for file input
  const fileInput = document.getElementById('fileInput');
  const dropZone = document.getElementById('dropZone');
  
  if (fileInput && dropZone) {
    // click to open file picker
    dropZone.addEventListener('click', () => fileInput.click());
    
    // drag-and-drop handlers
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
    });

    ['dragenter', 'dragover'].forEach(evt => {
      dropZone.addEventListener(evt, () => {
        dropZone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach(evt => {
      dropZone.addEventListener(evt, () => {
        dropZone.classList.remove('drag-over');
      });
    });

    dropZone.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        fileInput.files = files;
        const event = new Event('change', { bubbles: true });
        fileInput.dispatchEvent(event);
      }
    });
  }

  // small keyboard shortcut: Ctrl+K focuses user id
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'k') {
      const el = document.getElementById('userId');
      if (el) { el.focus(); e.preventDefault(); }
    }
  });
});
