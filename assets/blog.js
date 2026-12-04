(() => {
  const highlighter = window.hljs;
  const codeBlocks = document.querySelectorAll('.post-body pre > code');

  if (highlighter && codeBlocks.length > 0) {
    highlighter.registerAliases('dotnet', { languageName: 'csharp' });
    highlighter.registerAliases('golang', { languageName: 'go' });
    highlighter.registerLanguage('v', (hljs) => ({
      name: 'V',
      aliases: ['vlang'],
      disableAutodetect: true,
      keywords: {
        keyword: 'as asm assert atomic break chan const continue defer else enum fn for go goto if import in interface is lock match module mut or pub return rlock select shared sizeof spawn static struct type typeof union unsafe volatile __global',
        literal: 'false none true',
      },
      contains: [
        hljs.C_LINE_COMMENT_MODE,
        hljs.C_BLOCK_COMMENT_MODE,
        hljs.APOS_STRING_MODE,
        hljs.QUOTE_STRING_MODE,
        { scope: 'string', begin: /`/, end: /`/, contains: [hljs.BACKSLASH_ESCAPE] },
        hljs.C_NUMBER_MODE,
      ],
    }));

    for (const code of codeBlocks) {
      if (code.childElementCount === 0) highlighter.highlightElement(code);
    }
  }

  function syncCodeScrollFade(block) {
    block.classList.toggle('scroll-fade-x', block.scrollWidth > block.clientWidth + 1);
  }

  codeBlocks.forEach((code, index) => {
    const block = code.parentElement;
    const language = [...code.classList].find((name) => /^(?:language|lang)-/.test(name));
    const title = block.previousElementSibling?.dataset.codeTitle
      || language?.replace(/^(?:language|lang)-/, '')
      || 'Código';
    const source = code.textContent;
    const box = document.createElement('div');
    box.className = 'code-box';
    const bar = document.createElement('div');
    bar.className = 'code-box__bar';
    const toggle = document.createElement('button');
    toggle.className = 'code-box__toggle';
    toggle.type = 'button';
    toggle.textContent = title;
    block.id ||= 'post-code-' + (index + 1);
    toggle.setAttribute('aria-controls', block.id);
    toggle.setAttribute('aria-expanded', 'false');
    block.hidden = true;
    const copy = document.createElement('button');
    copy.className = 'code-box__copy';
    copy.type = 'button';
    copy.textContent = 'Copiar';
    copy.setAttribute('aria-label', 'Copiar ' + title);
    const status = document.createElement('span');
    status.className = 'code-box__status';
    status.setAttribute('role', 'status');
    let copyTimer;

    block.before(box);
    bar.append(toggle, copy, status);
    box.append(bar, block);

    function setExpanded(expanded) {
      block.hidden = !expanded;
      toggle.setAttribute('aria-expanded', String(expanded));
      if (expanded) syncCodeScrollFade(block);
    }

    toggle.addEventListener('click', () => {
      const opening = block.hidden;
      const boxTop = box.getBoundingClientRect().top;
      const barTop = bar.getBoundingClientRect().top;
      const returnToTop = window.scrollY + boxTop - barTop;
      setExpanded(opening);
      if (!opening && boxTop < barTop) window.scrollTo({ top: returnToTop, behavior: 'instant' });
    });

    copy.addEventListener('click', async () => {
      clearTimeout(copyTimer);
      status.removeAttribute('data-falha');
      try {
        await navigator.clipboard.writeText(source);
        copy.textContent = 'Copiado';
        status.textContent = 'Código copiado.';
        copyTimer = setTimeout(() => {
          copy.textContent = 'Copiar';
          status.textContent = '';
        }, 2000);
      } catch {
        setExpanded(true);
        copy.textContent = 'Copiar';
        status.setAttribute('data-falha', '');
        status.textContent = 'Selecione o trecho e copie manualmente.';
      }
    });
  });

  const scrollFadeElements = [...document.querySelectorAll('[data-scroll-fade]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const revealScrollFade = (element) => {
    element.classList.remove('is-scroll-pending');
    element.classList.add('is-scroll-revealed');
  };

  if (scrollFadeElements.length > 0) {
    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      scrollFadeElements.forEach(revealScrollFade);
    } else {
      const scrollFadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealScrollFade(entry.target);
          observer.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

      scrollFadeElements.forEach((element) => {
        const isAlreadyVisible = element.getBoundingClientRect().top < window.innerHeight * 0.9;
        if (isAlreadyVisible) {
          revealScrollFade(element);
          return;
        }
        element.classList.add('is-scroll-pending');
        scrollFadeObserver.observe(element);
      });
    }
  }

  const syncAllCodeScrollFades = () => {
    document.querySelectorAll('.post-body pre').forEach(syncCodeScrollFade);
  };

  syncAllCodeScrollFades();
  window.addEventListener('resize', syncAllCodeScrollFades, { passive: true });

  const topVignette = document.querySelector('.content-scroll-vignette--top');
  const bottomVignette = document.querySelector('.content-scroll-vignette--bottom');
  if (topVignette && bottomVignette) {
    let vignetteFrame;
    const vignetteThreshold = 24;

    const syncContentVignette = () => {
      const scrollElement = document.scrollingElement || document.documentElement;
      const scrollTop = scrollElement.scrollTop;
      const maxScroll = Math.max(0, scrollElement.scrollHeight - window.innerHeight);
      topVignette.classList.toggle('is-hidden', scrollTop <= vignetteThreshold);
      bottomVignette.classList.toggle('is-hidden', maxScroll === 0 || scrollTop >= maxScroll - 1);
      vignetteFrame = undefined;
    };

    const scheduleContentVignette = () => {
      if (!vignetteFrame) vignetteFrame = window.requestAnimationFrame(syncContentVignette);
    };

    syncContentVignette();
    window.addEventListener('scroll', scheduleContentVignette, { passive: true });
    document.addEventListener('scroll', scheduleContentVignette, { passive: true, capture: true });
    window.addEventListener('resize', scheduleContentVignette, { passive: true });
  }

  const boat = document.querySelector('.tide-track--divider .tide-boat');
  if (boat) {
    const track = boat.closest('.tide-track--divider');
    let scheduled = false;

    const updateBoat = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const progress = maxScroll === 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const padding = 8;
      const maxLeft = Math.max(padding, track.clientWidth - boat.offsetWidth - padding);
      boat.style.setProperty('--boat-left', `${padding + (maxLeft - padding) * progress}px`);
      scheduled = false;
    };

    const scheduleBoatUpdate = () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(updateBoat);
      }
    };

    updateBoat();
    window.addEventListener('scroll', scheduleBoatUpdate, { passive: true });
    window.addEventListener('resize', scheduleBoatUpdate);
  }

  const postTitle = document.querySelector('#post-title')?.textContent.trim() || document.title;
  const articleUrl = window.location.href;
  const encodedTitle = encodeURIComponent(postTitle);
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedMessage = encodeURIComponent(`${postTitle} ${articleUrl}`);
  const shareUrls = {
    whatsapp: `https://wa.me/?text=${encodedMessage}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    x: `https://x.com/intent/post?text=${encodedMessage}`,
    bluesky: `https://bsky.app/intent/compose?text=${encodedMessage}`,
  };

  document.querySelectorAll('a[data-share-service]').forEach((link) => {
    link.href = shareUrls[link.dataset.shareService];
  });

  const instagramButton = document.querySelector('[data-share-service="instagram"]');
  const shareStatus = document.querySelector('#share-status');
  instagramButton?.addEventListener('click', async () => {
    const shareData = { title: postTitle, text: postTitle, url: articleUrl };
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
        await navigator.share(shareData);
        if (shareStatus) shareStatus.textContent = 'Menu de compartilhamento aberto.';
        return;
      }
      await navigator.clipboard.writeText(articleUrl);
      if (shareStatus) shareStatus.textContent = 'Link copiado. Cole no Instagram.';
    } catch (error) {
      if (error?.name !== 'AbortError' && shareStatus) {
        shareStatus.textContent = 'Não foi possível compartilhar. Copie o endereço desta página.';
      }
    }
  });
})();
