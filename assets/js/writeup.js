// 1. Target the .command elements directly
const commandContainers = document.querySelectorAll('.command-wrapper');

commandContainers.forEach(container => {
  // 2. Find the code element inside this specific container to get the data
  const code = container.querySelector('.command-wrapper *[data-copy-content]');
  
  if (code) {
    const contentToCopy = code.getAttribute('data-copy-content');

    if (contentToCopy && contentToCopy.trim().length > 0) {
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-trigger';
      copyBtn.type = 'button';
      copyBtn.setAttribute('aria-label', 'Copy to clipboard');
      
      let copyTimer = null;

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(contentToCopy.trim()).then(() => {
          copyBtn.classList.add('copied');
          
          if (copyTimer) clearTimeout(copyTimer);

          copyTimer = setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyTimer = null;
          }, 2000);
        }).catch(err => {
          console.error('Failed to copy text: ', err);
        });
      });

      // 3. Append the button to the .command container instead of the pre
      container.appendChild(copyBtn);
    }
  }
});

// "On this page" navigation, built from the section titles
(function () {
  const article = document.querySelector('.writeup');
  const titles = article ? [...article.querySelectorAll('.section-title')] : [];
  if (titles.length < 2) return;

  const toc = document.createElement('nav');
  toc.className = 'toc';
  toc.setAttribute('aria-label', 'On this page');
  const heading = document.createElement('p');
  heading.textContent = 'On this page';
  toc.append(heading);

  const links = titles.map((title, i) => {
    if (!title.id) title.id = `section-${i + 1}`;
    const link = document.createElement('a');
    link.href = `#${title.id}`;
    link.textContent = title.textContent;
    toc.append(link);
    return link;
  });
  article.after(toc);

  // Highlight the last section whose title has passed the header
  let queued = false;
  function update() {
    queued = false;
    let current = 0;
    titles.forEach((title, i) => {
      if (title.getBoundingClientRect().top < 140) current = i;
    });
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
