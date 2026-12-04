import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

let started = false;

function whenPageLoaded(callback) {
  if (document.readyState === 'complete') {
    queueMicrotask(callback);
    return;
  }
  window.addEventListener('load', callback, { once: true });
}

export function startSnapaMotion() {
  if (started) return;
  started = true;
  if (
    'ontouchstart' in window ||
    (window.DocumentTouch && document instanceof window.DocumentTouch)
  ) {
    document.documentElement.classList.add('w-mod-touch');
  }
  gsap.registerPlugin(SplitText, ScrollTrigger);
  let preloaderDone = false;
  const lenis = new Lenis({
    lerp: 0.0225,
    duration: 1.2,
    wheelMultiplier: 1.25,
    anchors: false,
    autoRaf: true,
  });

  // Preloader letter loop and transition into the hero.
  (function () {
    var preloader = document.querySelector('.preloader');
    if (!preloader || typeof gsap === 'undefined') return;

    gsap.registerPlugin(SplitText);

    var logo = preloader.querySelector('.preloader_logo');
    var masterTimeline = null;
    var stopRequested = false;
    var onAllSettled = null;
    var startTime = performance.now();
    var maskPaddingTop = 0;
    var finished = false;

    var LETTER_DURATION = 1.2;
    var LETTER_STAGGER = 0.24;
    var INTRO_DURATION = 0.9;
    var INTRO_STAGGER = 0.08;
    var MIN_DISPLAY_TIME = 2000;
    var HARD_FALLBACK_TIME = 8000;
    var ROW_HEIGHT_BUFFER = 1.5;
    var ROW_GAP_RATIO = 0.2;
    var phase = 'idle';

    gsap.set(logo, { opacity: 0 });

    function startFlipLoop(tracks) {
      masterTimeline = gsap.timeline({
        repeat: -1,
        onRepeat: function () {
          if (!stopRequested) return;
          this.pause(0);
          if (onAllSettled) {
            var cb = onAllSettled;
            onAllSettled = null;
            cb();
          }
        },
      });

      tracks.forEach(function (track, i) {
        masterTimeline.fromTo(
          track,
          { y: 0 },
          {
            y: -track._flipDistance,
            duration: LETTER_DURATION,
            ease: 'power2.inOut',
          },
          i * LETTER_STAGGER,
        );
      });
    }

    function startLetterLoop() {
      SplitText.create(logo, {
        type: 'chars',
        mask: 'chars',
        autoSplit: true,
        onSplit: function (self) {
          if (masterTimeline) masterTimeline.kill();
          stopRequested = false;

          var tracks = self.chars.map(function (char, idx) {
            var mask = char.parentNode;
            var charHeight = char.getBoundingClientRect().height;
            var lineHeight = parseFloat(getComputedStyle(char).lineHeight);
            var naturalHeight = isNaN(lineHeight)
              ? charHeight
              : Math.max(lineHeight, charHeight);
            var rowHeight = naturalHeight * ROW_HEIGHT_BUFFER;
            var rowGap = rowHeight * ROW_GAP_RATIO;

            if (idx === 0) {
              maskPaddingTop = (rowHeight - charHeight) / 2;
            }

            mask.style.display = 'inline-block';
            mask.style.overflow = 'hidden';
            mask.style.height = rowHeight + 'px';
            mask.style.verticalAlign = 'top';

            var track = document.createElement('div');
            track.style.display = 'flex';
            track.style.flexDirection = 'column';
            track.style.gap = rowGap + 'px';

            [char, char.cloneNode(true)].forEach(function (node) {
              var row = document.createElement('div');
              row.style.height = rowHeight + 'px';
              row.style.display = 'flex';
              row.style.alignItems = 'center';
              row.appendChild(node);
              track.appendChild(row);
            });

            mask.appendChild(track);
            track._flipDistance = rowHeight + rowGap;
            track._rowHeight = rowHeight;
            return track;
          });

          gsap.set(tracks, {
            y: function (i) {
              return tracks[i]._rowHeight;
            },
          });
          phase = 'intro';

          var introTl = gsap.timeline({
            onComplete: function () {
              if (stopRequested) {
                phase = 'done';
                finishLoading();
                return;
              }
              phase = 'loop';
              startFlipLoop(tracks);
            },
          });

          introTl.fromTo(
            logo,
            { opacity: 0 },
            { opacity: 1, duration: INTRO_DURATION, ease: 'power2.out' },
            0,
          );

          tracks.forEach(function (track, i) {
            introTl.fromTo(
              track,
              { y: track._rowHeight },
              { y: 0, duration: INTRO_DURATION, ease: 'power3.out' },
              i * INTRO_STAGGER,
            );
          });
        },
      });
    }

    function finishLoading() {
      if (finished) return;
      finished = true;

      preloaderDone = true;
      document.dispatchEvent(new CustomEvent('snapa:preloaderDone'));

      var target = document.querySelector('.hero_logo');
      var fromRect = logo.getBoundingClientRect();

      gsap.set(logo, {
        position: 'fixed',
        top: fromRect.top,
        left: fromRect.left,
        margin: 0,
      });

      var tl = gsap.timeline({
        onComplete: function () {
          gsap.set(preloader, { visibility: 'hidden', pointerEvents: 'none' });
        },
      });

      if (target) {
        var toRect = target.getBoundingClientRect();
        tl.to(logo, {
          top: toRect.top - maskPaddingTop,
          left: toRect.left,
          duration: 0.6,
          ease: 'power2.inOut',
        });
      }

      tl.to(preloader, { opacity: 0, duration: 0.5, ease: 'power2.out' });
    }

    function stopLetterLoopAndProceed() {
      if (phase === 'loop' && masterTimeline) {
        onAllSettled = finishLoading;
        stopRequested = true;
      } else if (phase === 'intro') {
        stopRequested = true;
      } else if (phase === 'idle') {
        finishLoading();
      }
    }

    function waitForWindowLoad() {
      return new Promise(function (resolve) {
        if (document.readyState === 'complete') {
          resolve();
        } else {
          window.addEventListener('load', resolve, { once: true });
        }
      });
    }

    function waitForAllImages() {
      var imgs = Array.prototype.slice.call(document.images);
      imgs.forEach(function (img) {
        if (img.loading === 'lazy') img.loading = 'eager';
      });
      var pending = imgs.filter(function (img) {
        return !img.complete;
      });
      if (!pending.length) return Promise.resolve();
      return Promise.all(
        pending.map(function (img) {
          return new Promise(function (resolve) {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
        }),
      );
    }

    Promise.all([waitForWindowLoad(), waitForAllImages()]).then(function () {
      var elapsed = performance.now() - startTime;
      var remaining = Math.max(MIN_DISPLAY_TIME - elapsed, 0);
      setTimeout(stopLetterLoopAndProceed, remaining);
    });

    setTimeout(stopLetterLoopAndProceed, HARD_FALLBACK_TIME);

    function begin() {
      startLetterLoop();
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Smooth scrolling for the footer navigation.
  (function () {
    var links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    if (!links.length) return;

    // Некоторые секции (section-big-print и т.п.) сами являются
    // position:sticky на всю свою многоэкранную высоту, а другие ещё и
    // получают scroll-scrubbed transform от соседних наездов. Если мерить
    // их позицию через getBoundingClientRect() уже находясь далеко по
    // странице (например, кликнув по ссылке в футере), sticky-элемент
    // отдаёт свою ТЕКУЩУЮ (прилипшую к верху) позицию, а не ту, куда
    // реально нужно проскроллить — ссылка улетает не туда. Поэтому
    // измеряем целевые оффсеты один раз в самом верху страницы (сразу
    // после загрузки, пока ничего ещё не проскроллено) и переиспользуем
    // сохранённое значение при клике, независимо от текущей позиции.
    var offsetCache = new Map();

    function computeOffsets() {
      links.forEach(function (link) {
        if (link.getAttribute('data-scroll-vh') !== null) return;
        var id = link.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        offsetCache.set(
          link,
          target.getBoundingClientRect().top + window.scrollY,
        );
      });
    }

    function initOffsetCache() {
      if (window.scrollY > 0) {
        requestAnimationFrame(initOffsetCache);
        return;
      }
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      requestAnimationFrame(computeOffsets);
    }

    whenPageLoaded(initOffsetCache);

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.scrollY === 0) computeOffsets();
      }, 200);
    });

    function withLenis(cb) {
      if (!lenis) {
        requestAnimationFrame(function () {
          withLenis(cb);
        });
        return;
      }
      cb(lenis);
    }

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();

        withLenis(function (lenis) {
          var vh = link.getAttribute('data-scroll-vh');
          if (vh !== null) {
            lenis.scrollTo((parseFloat(vh) / 100) * window.innerHeight);
            return;
          }

          function scrollToOffset(offset) {
            var offsetRem = link.getAttribute('data-scroll-offset-rem');
            if (offsetRem !== null) {
              var rootFontSize = parseFloat(
                getComputedStyle(document.documentElement).fontSize,
              );
              offset += parseFloat(offsetRem) * rootFontSize;
            }
            var offsetVh = link.getAttribute('data-scroll-offset-vh');
            if (offsetVh !== null) {
              offset += (parseFloat(offsetVh) / 100) * window.innerHeight;
            }
            lenis.scrollTo(offset);
          }

          var cached = offsetCache.get(link);
          if (cached !== undefined) {
            scrollToOffset(cached);
            return;
          }

          var id = link.getAttribute('href').slice(1);
          var target = document.getElementById(id);
          if (!target) return;

          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
          requestAnimationFrame(function () {
            scrollToOffset(target.getBoundingClientRect().top + window.scrollY);
          });
        });
      });
    });
  })();

  // Hero entrance after the preloader.
  (function () {
    var section = document.querySelector('.section-hero');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof SplitText === 'undefined'
    )
      return;

    gsap.registerPlugin(SplitText);

    var heroBg = section.querySelector('.hero_bg');
    var navItems = section.querySelectorAll(
      '.hero_navbar .logo, .hero_navbar .button',
    );
    var title = section.querySelector('.hero_title');
    var subWraps = section.querySelectorAll('.hero_bottom-sub-wrap');

    if (heroBg) gsap.set(heroBg, { scale: 1.2 });
    if (navItems.length) gsap.set(navItems, { opacity: 0, yPercent: 50 });

    function waitForPreloaderDone() {
      return new Promise(function (resolve) {
        if (preloaderDone) {
          resolve();
        } else {
          document.addEventListener('snapa:preloaderDone', resolve, {
            once: true,
          });
        }
      });
    }

    function begin() {
      var titleLines = [];
      var subLines = [];

      if (title) {
        SplitText.create(title, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'heroTitleLine',
          autoSplit: true,
          onSplit: function (self) {
            titleLines = self.lines;
            gsap.set(titleLines, { yPercent: 100 });
          },
        });
      }

      subWraps.forEach(function (wrap) {
        var sub = wrap.querySelector('.hero_sub');
        if (!sub) return;
        SplitText.create(sub, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'heroSubLine',
          autoSplit: true,
          onSplit: function (self) {
            subLines = subLines.concat(self.lines);
            gsap.set(self.lines, { yPercent: 100 });
          },
        });
      });

      waitForPreloaderDone().then(function () {
        var tl = gsap.timeline();

        if (heroBg)
          tl.to(heroBg, { scale: 1, duration: 1.5, ease: 'power2.out' });

        if (navItems.length) {
          tl.to(navItems, {
            opacity: 1,
            yPercent: 0,
            duration: 0.5,
            ease: 'power2.out',
            stagger: 0.1,
          });
        }

        tl.addLabel('textReveal');
        if (titleLines.length)
          tl.to(
            titleLines,
            { yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 },
            'textReveal',
          );
        if (subLines.length)
          tl.to(
            subLines,
            { yPercent: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06 },
            'textReveal',
          );
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Intro text reveal.
  (function () {
    var section = document.querySelector('.section-about');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof SplitText === 'undefined' ||
      typeof ScrollTrigger === 'undefined'
    )
      return;

    gsap.registerPlugin(SplitText, ScrollTrigger);

    var title = section.querySelector('.about_title');
    var sub = section.querySelector('.about_sub');
    if (!title || !sub) return;

    function bindLenis() {
      if (!lenis) {
        requestAnimationFrame(bindLenis);
        return;
      }
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
    bindLenis();

    whenPageLoaded(function () {
      ScrollTrigger.refresh();
    });

    function begin() {
      var titleLines = [];
      var subLines = [];

      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'aboutTitleLine',
        autoSplit: true,
        onSplit: function (self) {
          titleLines = self.lines;
          gsap.set(titleLines, { yPercent: 100 });
        },
      });

      SplitText.create(sub, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'aboutSubLine',
        autoSplit: true,
        onSplit: function (self) {
          subLines = self.lines;
          gsap.set(subLines, { yPercent: 100 });
        },
      });

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(titleLines, {
        yPercent: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
      });
      tl.to(
        subLines,
        { yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06 },
        '-=0.5',
      );
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Camera feature progress and image slides.
  const markers = Array.from(
    document.querySelectorAll('.feature-scroll_marker'),
  );
  const items = document.querySelectorAll('.feature-scroll_list-item');
  const slides = document.querySelectorAll('.feature-scroll_image-slide');

  function setStep(step) {
    items.forEach((el, i) =>
      el.classList.toggle('list-item-active', i === step),
    );

    slides.forEach((el, i) => {
      el.classList.remove('is-active', 'is-prev', 'is-next');
      el.classList.add(
        i === step ? 'is-active' : i < step ? 'is-prev' : 'is-next',
      );
    });
  }

  setStep(0); // состояние до первого скролла к секции

  // Первые 25vh после того, как секция дошла до верхнего края, не даём
  // переключать шаг — иначе первый слайд перелистывается почти сразу,
  // пользователь не успевает с ним ознакомиться. Пока «ворота» закрыты,
  // просто запоминаем, какой шаг должен быть активен, и применяем его
  // разом, как только скролл пересёк отметку — так ни один переход не
  // теряется, даже если маркер сработал раньше срока.
  const featureScrollSection = document.querySelector(
    '.section-feauture-scroll',
  );
  const FIRST_STEP_DELAY_VH = 25;
  let firstStepGateOpen = false;
  let pendingStep = 0;

  function firstStepDelayScrollY() {
    if (!featureScrollSection) return 0;
    var sectionTop =
      featureScrollSection.getBoundingClientRect().top + window.scrollY;
    return sectionTop + (FIRST_STEP_DELAY_VH / 100) * window.innerHeight;
  }

  function tryOpenFirstStepGate() {
    if (firstStepGateOpen || window.scrollY < firstStepDelayScrollY()) return;
    firstStepGateOpen = true;
    setStep(pendingStep);
    window.removeEventListener('scroll', tryOpenFirstStepGate);
  }
  window.addEventListener('scroll', tryOpenFirstStepGate, { passive: true });

  // При высоте маркера 50vh и вьюпорте 100vh соседние маркеры математически
  // всегда частично пересекаются в зоне threshold:0.5 — на всём протяжении
  // «своей» активной зоны маркер i делит её с соседом. Поэтому во время
  // скролла, вызванного кликом по пункту списка, наблюдатель может увидеть
  // сразу несколько пересекающихся маркеров и применить не тот шаг. На
  // время такого скролла игнорируем наблюдатель — шаг уже выставлен кликом.
  let clickOverrideUntil = 0;

  const observer = new IntersectionObserver(
    (entries) => {
      if (performance.now() < clickOverrideUntil) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          var step = markers.indexOf(entry.target);
          if (!firstStepGateOpen) {
            pendingStep = step;
            tryOpenFirstStepGate();
            return;
          }
          setStep(step);
        }
      });
    },
    { threshold: 0.5 },
  );

  markers.forEach((m) => observer.observe(m));

  // Клик по пункту списка — сразу показываем нужный шаг и скроллим к
  // соответствующему маркеру. Первый маркер стоит вровень с верхним краем
  // секции — той же точкой, где ScrollTrigger заголовка триггерит reverse
  // ('top top'). Небольшой отступ гарантирует, что мы всегда попадаем чуть
  // ниже границы и не задеваем эту анимацию.
  function goToMarker(marker, step) {
    if (!marker) return;
    firstStepGateOpen = true;
    setStep(step);
    clickOverrideUntil = performance.now() + 1400;
    if (lenis) {
      lenis.scrollTo(marker.getBoundingClientRect().top + window.scrollY + 20);
    } else {
      requestAnimationFrame(function () {
        goToMarker(marker, step);
      });
    }
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => goToMarker(markers[i], i));
  });

  // Camera feature text reveal.
  (function () {
    var section = document.querySelector('.section-feauture-scroll');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof SplitText === 'undefined' ||
      typeof ScrollTrigger === 'undefined'
    )
      return;

    gsap.registerPlugin(SplitText, ScrollTrigger);

    var pin = section.querySelector('.feature-scroll_pin');
    var title = section.querySelector('.feuture-scroll_title');
    var listItems = section.querySelectorAll('.feature-scroll_list-item');
    if (!pin || !title || !listItems.length) return;

    function bindLenis() {
      if (!lenis) {
        requestAnimationFrame(bindLenis);
        return;
      }
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
    bindLenis();

    whenPageLoaded(function () {
      ScrollTrigger.refresh();
    });

    var TITLE_DURATION = 0.7;
    var ITEM_STAGGER = 0.15;

    // Плавное исчезновение about_content во время наезда следующей секции;
    // смена фона на var(--bg), когда секция дошла до верхнего края
    var aboutContent = document.querySelector('.about_content');

    if (aboutContent) {
      gsap.fromTo(
        aboutContent,
        { opacity: 1 },
        {
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        },
      );
    }

    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      toggleClass: { targets: section, className: 'is-active' },
    });

    function begin() {
      var titleLines = [];
      var items = [];

      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'featureScrollTitleLine',
        autoSplit: true,
        onSplit: function (self) {
          titleLines = self.lines;
          gsap.set(titleLines, { yPercent: 100 });
        },
      });

      listItems.forEach(function (item) {
        var num = item.querySelector('.list-item_num');
        var itemTitle = item.querySelector('.list-item_title');
        var line = item.querySelector('.list-item_line');
        var entry = { numLines: [], titleLines: [], line: line };
        items.push(entry);

        if (num) {
          SplitText.create(num, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'listItemNumLine',
            autoSplit: true,
            onSplit: function (self) {
              entry.numLines = self.lines;
              gsap.set(entry.numLines, { yPercent: 100 });
            },
          });
        }

        if (itemTitle) {
          SplitText.create(itemTitle, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'listItemTitleLine',
            autoSplit: true,
            onSplit: function (self) {
              entry.titleLines = self.lines;
              gsap.set(entry.titleLines, { yPercent: 100 });
            },
          });
        }

        if (line) gsap.set(line, { width: '0%' });
      });

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(
        titleLines,
        {
          yPercent: 0,
          duration: TITLE_DURATION,
          ease: 'power3.out',
          stagger: 0.06,
        },
        0,
      );

      items.forEach(function (entry, i) {
        var pos = TITLE_DURATION * 0.5 + i * ITEM_STAGGER;
        if (entry.numLines.length)
          tl.to(
            entry.numLines,
            { yPercent: 0, duration: 0.5, ease: 'power3.out', stagger: 0.04 },
            pos,
          );
        if (entry.titleLines.length)
          tl.to(
            entry.titleLines,
            { yPercent: 0, duration: 0.5, ease: 'power3.out', stagger: 0.04 },
            pos,
          );
        if (entry.line)
          tl.to(
            entry.line,
            { width: '100%', duration: 0.6, ease: 'power2.out' },
            pos,
          );
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Camera design image masks.
  const maskMarkers = Array.from(
    document.querySelectorAll('.mask-scroll_marker'),
  );
  const maskScreens = document.querySelectorAll('.mask-scroll_screen');

  function setMaskStep(step) {
    maskScreens.forEach((el, i) => el.classList.toggle('is-next', i > step));
  }

  setMaskStep(0);

  const maskObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setMaskStep(maskMarkers.indexOf(entry.target));
        }
      });
    },
    { threshold: 0.5 },
  );

  maskMarkers.forEach((m) => maskObserver.observe(m));

  // Camera design text transitions.
  (function () {
    var section = document.querySelector('.section-mask-scroll');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof SplitText === 'undefined'
    )
      return;

    gsap.registerPlugin(SplitText);

    var markers = Array.from(section.querySelectorAll('.mask-scroll_marker'));
    var screens = Array.from(section.querySelectorAll('.mask-scroll_screen'));
    if (!markers.length || !screens.length) return;

    function begin() {
      var revealed = [];

      var entries = screens.map(function (screen) {
        var title = screen.querySelector('.scroll-mask_title');
        var sub = screen.querySelector('.scroll-mask_sub');
        var entry = { titleLines: [], subLines: [] };

        if (title) {
          SplitText.create(title, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'scrollMaskTitleLine',
            autoSplit: true,
            onSplit: function (self) {
              entry.titleLines = self.lines;
              gsap.set(entry.titleLines, { yPercent: 100 });
            },
          });
        }

        if (sub) {
          SplitText.create(sub, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'scrollMaskSubLine',
            autoSplit: true,
            onSplit: function (self) {
              entry.subLines = self.lines;
              gsap.set(entry.subLines, { yPercent: 100 });
            },
          });
        }

        return entry;
      });

      function revealStep(step) {
        if (step < 0 || revealed[step] || !entries[step]) return;
        revealed[step] = true;

        var entry = entries[step];
        var tl = gsap.timeline();
        tl.to(
          entry.titleLines,
          { yPercent: 0, duration: 1.05, ease: 'power3.out', stagger: 0.12 },
          0,
        );
        tl.to(
          entry.subLines,
          { yPercent: 0, duration: 0.75, ease: 'power3.out', stagger: 0.09 },
          '-=0.45',
        );
      }

      var observer = new IntersectionObserver(
        function (observerEntries) {
          observerEntries.forEach(function (observerEntry) {
            if (observerEntry.isIntersecting) {
              revealStep(markers.indexOf(observerEntry.target));
            }
          });
        },
        { threshold: 0.5 },
      );

      markers.forEach(function (m) {
        observer.observe(m);
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Prints section image scale and text reveals.
  (function () {
    var section = document.querySelector('.section-big-print');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof SplitText === 'undefined' ||
      typeof ScrollTrigger === 'undefined'
    )
      return;

    gsap.registerPlugin(SplitText, ScrollTrigger);

    var textElements = section.querySelectorAll(
      '.big-print_title, .big-print_size-text, .big-print_size-num, .big-print_sub',
    );
    var img = section.querySelector('.big-print_img');
    var imgWrap = section.querySelector('.big-print_img-wrap');
    if (!textElements.length && !img) return;

    function bindLenis() {
      if (!lenis) {
        requestAnimationFrame(bindLenis);
        return;
      }
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
    bindLenis();

    whenPageLoaded(function () {
      ScrollTrigger.refresh();
    });

    var SIZE_STAGGER = 0.3;

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.2 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        },
      );
    }

    var BIG_PRINT_LINES_CLASS = {
      'big-print_title': 'bigPrintTitleLine',
      'big-print_size-text': 'bigPrintSizeTextLine',
      'big-print_size-num': 'bigPrintSizeNumLine',
      'big-print_sub': 'bigPrintSubLine',
    };

    function begin() {
      var entries = [];

      textElements.forEach(function (el) {
        var entry = { lines: [] };
        entries.push(entry);

        var linesClass = Object.keys(BIG_PRINT_LINES_CLASS).reduce(function (
          found,
          cls,
        ) {
          return (
            found ||
            (el.classList.contains(cls) ? BIG_PRINT_LINES_CLASS[cls] : null)
          );
        }, null);

        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: linesClass,
          autoSplit: true,
          onSplit: function (self) {
            entry.lines = self.lines;
            gsap.set(entry.lines, { yPercent: 100 });
          },
        });
      });

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%',
          scrub: true,
        },
      });

      var titleEntry = entries[0];
      var sizeEntries = entries.slice(1, 4);
      var subEntry = entries[4];

      tl.to(titleEntry.lines, {
        yPercent: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
      });

      sizeEntries.forEach(function (entry, i) {
        tl.to(
          entry.lines,
          { yPercent: 0, duration: 1, ease: 'power3.out', stagger: 0.1 },
          i === 0 ? '+=0.05' : '<' + SIZE_STAGGER,
        );
      });

      if (subEntry) {
        tl.to(subEntry.lines, {
          yPercent: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.1,
        });
      }

      // На планшете/мобильном картинка стоит под текстом в колонку, поэтому
      // даём ей появиться slide-up последней, после всего текста, а не
      // одновременно с ним, как это было бы на десктопе с side-by-side раскладкой.
      var isTabletOrMobile = window.matchMedia('(max-width: 991px)').matches;
      if (imgWrap && isTabletOrMobile) {
        gsap.set(imgWrap, { opacity: 0, yPercent: 30 });
        tl.to(imgWrap, {
          opacity: 1,
          yPercent: 0,
          duration: 1.6,
          ease: 'power3.out',
        });
      }
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Preset progress and image masks.
  const chooseMarkers = Array.from(document.querySelectorAll('.choose_marker'));
  const chooseScreens = document.querySelectorAll('.choose_screen');
  const chooseCircle = document.querySelector('.choose_circle');
  const chooseNum = document.querySelector('.choose_num');
  const chooseNames = document.querySelectorAll('.choose_name');

  function setChooseStep(step) {
    chooseScreens.forEach((el, i) => el.classList.toggle('is-next', i > step));

    chooseNames.forEach((el, i) => {
      el.classList.remove('is-prev', 'is-next');
      if (i < step) el.classList.add('is-prev');
      else if (i > step) el.classList.add('is-next');
    });

    chooseCircle.style.transform = `rotate(${step * -90}deg)`;

    chooseNum.textContent = String(step + 1).padStart(2, '0');
  }

  setChooseStep(0);

  const chooseObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setChooseStep(chooseMarkers.indexOf(entry.target));
        }
      });
    },
    { threshold: 0.5 },
  );

  chooseMarkers.forEach((m) => chooseObserver.observe(m));

  // Preset title reveal.
  (function () {
    var section = document.querySelector('.section-choose');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof SplitText === 'undefined' ||
      typeof ScrollTrigger === 'undefined'
    )
      return;

    gsap.registerPlugin(SplitText, ScrollTrigger);

    var title = section.querySelector('.choose_title');
    if (!title) return;

    function bindLenis() {
      if (!lenis) {
        requestAnimationFrame(bindLenis);
        return;
      }
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
    bindLenis();

    whenPageLoaded(function () {
      ScrollTrigger.refresh();
    });

    function begin() {
      var titleLines = [];

      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'chooseTitleLine',
        autoSplit: true,
        onSplit: function (self) {
          titleLines = self.lines;
          gsap.set(titleLines, { yPercent: 100 });
        },
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            toggleActions: 'play none none reverse',
          },
        })
        .to(
          titleLines,
          { yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 },
          0,
        );
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Postcard transition at the end of the preset gallery.
  const shrinkMarker = document.querySelector('.choose_shrink-marker');
  const choosePinEl = document.querySelector('.choose_pin');
  const chooseTitleEl = document.querySelector('.choose_title');
  const chooseNameWrapEl = document.querySelector('.choose_name-wrap');
  const chooseCirclesWrapEl = document.querySelector('.choose_circles-wrap');
  const chooseCircleScreenEl = document.querySelector('.choose_circle-screen');

  const targetRotate = -5; // градусы наклона

  function updateShrink() {
    const rect = shrinkMarker.getBoundingClientRect();
    const vh = window.innerHeight;

    let progress = (vh - rect.top) / vh;
    progress = Math.min(1, Math.max(0, progress));

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const isTablet =
      !isMobile && window.matchMedia('(max-width: 991px)').matches;
    const isDesktop = !isMobile && !isTablet;

    const rootFontSize = parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    );
    let targetWidthRem = 32.8125;
    let targetHeightRem = 29.0625;
    if (isTablet) {
      targetWidthRem = 22.40625;
      targetHeightRem = 25.3125;
    } else if (isMobile) {
      targetWidthRem = 13.5;
      targetHeightRem = 15.1875;
    }
    const targetWidth = targetWidthRem * rootFontSize;
    const targetHeight = targetHeightRem * rootFontSize;

    const width =
      window.innerWidth - (window.innerWidth - targetWidth) * progress;
    const height =
      window.innerHeight - (window.innerHeight - targetHeight) * progress;
    const rotate = targetRotate * progress;

    let extraOffsetVh = -10; // десктоп: вверх на 10%
    if (isTablet)
      extraOffsetVh = 0; // планшет: вниз на 0%
    else if (isMobile) extraOffsetVh = 5; // мобилка: вниз на 5%

    const translateY =
      (window.innerHeight - height) / 2 +
      (extraOffsetVh / 100) * window.innerHeight * progress;

    choosePinEl.style.width = `${width}px`;
    choosePinEl.style.height = `${height}px`;
    choosePinEl.style.transform = `translateY(${translateY}px) rotate(${rotate}deg)`;

    if (chooseCircleScreenEl) {
      chooseCircleScreenEl.style.transform = '';
    }

    if (isDesktop) {
      // Раньше -150%/25vw не хватало, чтобы полностью увести элементы за
      // пределы экрана к progress=1 — обрезки title/circles-wrap оставались
      // видны поверх открытки и выглядели как мигание. Сдвиг в vw от
      // ширины вьюпорта (а не от собственной ширины элемента) гарантирует
      // полный уход за край независимо от содержимого.
      if (chooseTitleEl)
        chooseTitleEl.style.transform = `translateX(${-120 * progress}vw)`;
      if (chooseNameWrapEl)
        chooseNameWrapEl.style.transform = `translateX(${120 * progress}vw)`;
      if (chooseCirclesWrapEl)
        chooseCirclesWrapEl.style.transform = `translateX(${120 * progress}vw)`;
    } else {
      if (chooseTitleEl)
        chooseTitleEl.style.transform = `translateY(${100 * progress}vh)`;
      if (chooseNameWrapEl)
        chooseNameWrapEl.style.transform = `translateY(${100 * progress}vh)`;
      if (chooseCirclesWrapEl)
        chooseCirclesWrapEl.style.transform = `translateY(${100 * progress}vh)`;
    }
  }

  window.addEventListener('scroll', updateShrink, { passive: true });
  window.addEventListener('resize', updateShrink);
  updateShrink();

  // Phone app scroll steps.
  (function () {
    var section = document.querySelector('.section-control');
    if (!section || typeof gsap === 'undefined') return;

    gsap.registerPlugin(SplitText);

    // Смена фона на var(--bg) привязана к тому же 'top top' триггеру, что и
    // остальные наезды на сайте, а не к пересечению маркера title-шага —
    // на планшете/мобильном title-маркер уменьшен до 15vh/12vh (см. заметку
    // про dead scroll padding), из-за чего его 50%-порог пересекался ещё
    // под предыдущей (presets) секцией, и смена фона происходила невидимо
    // до того, как control реально появлялась на экране.
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        toggleClass: { targets: section, className: 'is-active' },
      });
    }

    var isMobile = window.matchMedia('(max-width: 767px)').matches;
    var isTablet = !isMobile && window.matchMedia('(max-width: 991px)').matches;

    var markers = section.querySelectorAll('.control_marker');
    var pin = section.querySelector('.control_pin');
    var titleItem = pin.querySelector('.control_title-item');

    function begin() {
      var titleWords = [];
      var subWords = [];

      // В Safari/WebKit слово внутри маски рендерится чуть выше, чем GSAP
      // измерил при её создании, — хвостики descender-букв (g, p, y) обрезаются
      // overflow:clip. Меряем реальный излишек и компенсируем его padding-bottom
      // на маске + таким же отрицательным margin-bottom, чтобы высота строки
      // в потоке не изменилась и строки не разъехались.
      function fixDescenderClip(words) {
        words.forEach(function (word) {
          var mask = word.parentNode;
          if (!mask) return;
          var maskBottom = mask.getBoundingClientRect().bottom;
          var prevOverflow = mask.style.overflow;
          mask.style.overflow = 'visible';
          var wordBottom = word.getBoundingClientRect().bottom;
          mask.style.overflow = prevOverflow;

          var overflowAmount = wordBottom - maskBottom;
          if (overflowAmount > 0) {
            var padding = Math.ceil(overflowAmount) + 1;
            mask.style.paddingBottom = padding + 'px';
            mask.style.marginBottom = -padding + 'px';
          }
        });
      }

      // mask:'words' wraps each WORD (not line) in its own overflow:clip
      // box, so a flat CSS margin-top on every word doesn't reliably pull
      // wrapped rows together the way it does for mask:'lines' (words on
      // the same row are inline-block, not stacked block boxes). Instead,
      // measure each word's real position after split, group them into
      // visual rows, and shift every row after the first by the same
      // amount — same compensation this project uses elsewhere for the
      // 118% line-height bump, just row-detected at runtime instead of
      // guessed via a static class selector.
      //
      // Two dead ends on the way here, both confirmed live via devtools:
      // (1) margin-top does nothing — these masks are inline-block with
      // the default vertical-align:baseline, and a baseline-aligned
      // inline-block's glyphs are positioned by aligning its baseline to
      // the line's baseline, so margin-top only pads space above the box
      // without ever moving that baseline. (2) transform: translateY()
      // does move the box, but only applying it to the row's FIRST word
      // (mirroring the margin-top attempt) desyncs it from its own
      // row-mates, which never got the shift — every word in a shifted
      // row needs the identical translateY, not just the first.
      //
      // The per-row shift also has to be cumulative (row i shifted by
      // i * shiftEm), not flat. For mask:'lines' elsewhere on this site,
      // a flat margin-top on every line works because block-level boxes
      // cascade through normal flow — pulling line 2 up automatically
      // pulls line 3's flow position up with it. transform never
      // participates in flow, so nothing carries forward automatically;
      // each row's shift has to be explicit or later rows stay at their
      // full, uncompensated gap from the row above.
      function compressWrappedRows(el, words, desktopEm, tabletEm, mobileEm) {
        var mobileNow = window.matchMedia('(max-width: 767px)').matches;
        var tabletNow =
          !mobileNow && window.matchMedia('(max-width: 991px)').matches;
        var shiftEm = parseFloat(
          mobileNow ? mobileEm : tabletNow ? tabletEm : desktopEm,
        );
        var rowTop = null;
        var rowIndex = -1;
        words.forEach(function (word) {
          var mask = word.parentNode;
          if (!mask) return;
          var top = Math.round(mask.getBoundingClientRect().top);
          if (rowTop === null || top > rowTop + 2) {
            rowTop = top;
            rowIndex++;
          }
          if (rowIndex > 0) {
            mask.style.transform = 'translateY(' + shiftEm * rowIndex + 'em)';
          }
        });

        // Сдвиг последней строки transform'ом не освобождает её место в
        // потоке — под сдвинутой вверх строкой остаётся пустая полоса
        // высотой в этот сдвиг (виднелась как лишний отступ снизу
        // заголовка). Забираем её обратно отрицательным margin-bottom
        // на самом элементе.
        if (rowIndex > 0 && el) {
          el.style.marginBottom = shiftEm * rowIndex + 'em';
        }
      }

      SplitText.create(titleItem.querySelector('.control_title'), {
        type: 'words',
        mask: 'words',
        autoSplit: true,
        onSplit: function (self) {
          var titleEl = titleItem.querySelector('.control_title');
          titleWords = self.words;
          fixDescenderClip(titleWords);
          compressWrappedRows(
            titleEl,
            titleWords,
            '-.18em',
            '-.18em',
            '-.28em',
          );
        },
      });

      SplitText.create(titleItem.querySelector('.control_sub'), {
        type: 'words',
        mask: 'words',
        autoSplit: true,
        onSplit: function (self) {
          var subEl = titleItem.querySelector('.control_sub');
          subWords = self.words;
          fixDescenderClip(subWords);
          compressWrappedRows(subEl, subWords, '.12em', '-.08em', '-.08em');
        },
      });

      var steps = [1, 2, 3, 4].map(function (n) {
        return {
          item: pin.querySelector('.control_item.step-' + n),
          line: pin.querySelector(
            '.control_item.step-' + n + ' .control_item-line',
          ),
          phone:
            n === 1
              ? null
              : pin.querySelector('.control_phone-screen.step-' + n),
          badge: pin.querySelector('.control_step.step-' + n),
          badgeTitle: pin.querySelector(
            '.control_step.step-' + n + ' .step_title',
          ),
        };
      });

      var current = -1;
      var EASE_IN = 'power2.out';
      var EASE_OUT = 'power2.in';

      // Быстрый переход по якорной ссылке может прогнать IntersectionObserver
      // через несколько шагов за доли секунды, быстрее, чем успевают
      // доиграть предыдущие tween'ы enter/exit — без остановки старых
      // tween'ов они накладываются друг на друга и текст разных шагов
      // виден одновременно. Останавливаем предыдущий tween конкретного
      // элемента перед стартом нового, чтобы шаги не перекрывались.
      function enterTitle() {
        gsap.killTweensOf(titleItem);
        gsap.killTweensOf(titleWords.concat(subWords));
        var tl = gsap.timeline();
        tl.fromTo(
          titleItem,
          { opacity: 0, yPercent: 20 },
          { opacity: 1, yPercent: 0, duration: 0.6, ease: EASE_IN },
          0,
        );
        tl.fromTo(
          titleWords.concat(subWords),
          { yPercent: 100 },
          { yPercent: 0, duration: 0.5, ease: EASE_IN, stagger: 0.03 },
          '-=0.2',
        );
        return tl;
      }

      function exitTitle() {
        gsap.killTweensOf(titleItem);
        return gsap.to(titleItem, {
          opacity: 0,
          yPercent: -20,
          duration: 0.4,
          ease: EASE_OUT,
        });
      }

      function enterStep(s) {
        gsap.killTweensOf([s.item, s.line, s.phone, s.badge].filter(Boolean));
        var tl = gsap.timeline();
        tl.fromTo(
          s.item,
          { opacity: 0, yPercent: 20 },
          { opacity: 1, yPercent: 0, duration: 0.5, ease: EASE_IN },
          0,
        );
        if (s.line)
          tl.fromTo(
            s.line,
            { width: '0%' },
            { width: '100%', duration: 0.5, ease: EASE_IN },
            0,
          );
        if (s.phone)
          tl.fromTo(
            s.phone,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.5, ease: EASE_IN },
            0,
          );
        if (s.badge)
          tl.fromTo(
            s.badge,
            { opacity: 0.2 },
            { opacity: 1, duration: 0.5, ease: EASE_IN },
            0,
          );
        if (s.badgeTitle) s.badgeTitle.classList.add('is-active');
        return tl;
      }

      function exitStep(s) {
        gsap.killTweensOf([s.item, s.line, s.phone, s.badge].filter(Boolean));
        var tl = gsap.timeline();
        if (isTablet) {
          tl.to(s.item, { opacity: 0, duration: 0.1 }, 0);
        } else {
          tl.to(
            s.item,
            { opacity: 0, yPercent: -20, duration: 0.4, ease: EASE_OUT },
            0,
          );
        }
        if (s.phone)
          tl.to(s.phone, { opacity: 0, duration: 0.4, ease: EASE_OUT }, 0);
        if (s.badge)
          tl.to(s.badge, { opacity: 0.2, duration: 0.4, ease: EASE_OUT }, 0);
        if (s.badgeTitle) s.badgeTitle.classList.remove('is-active');
        if (s.line) tl.set(s.line, { width: '0%' });
        return tl;
      }

      // На планшете сначала полностью доигрываем исчезновение текущего
      // control_item и только потом запускаем появление следующего — иначе
      // они накладываются друг на друга и выглядит некрасиво. Но одного
      // exitStep(...).eventCallback('onComplete', doEnter) недостаточно:
      // если IntersectionObserver успевает вызвать goToStep ещё раз, пока
      // предыдущий exit ещё не доиграл (легко при обычном скролле — exit
      // всего .1s), `current` уже перезаписан новым индексом, и второй
      // вызов запускает СВОЙ независимый exit/enter — оба doEnter потом
      // срабатывают почти одновременно, и получаются наложенные шаги. Флаг
      // tabletChainRunning не даёт стартовать новую цепочку, пока не
      // доиграла предыдущая; onComplete всегда смотрит на актуальный
      // `current` (а не на index на момент запуска), так что быстрый
      // скролл просто доезжает сразу до последнего шага, не показывая
      // промежуточные.
      var tabletChainRunning = false;

      function runTabletChain(fromIndex) {
        tabletChainRunning = true;
        exitStep(steps[fromIndex - 1]).eventCallback('onComplete', function () {
          var target = current;
          if (target === 0) {
            enterTitle();
          } else {
            enterStep(steps[target - 1]);
          }
          tabletChainRunning = false;
          if (current !== target) {
            runTabletChain(target);
          }
        });
      }

      function goToStep(index) {
        if (index === current) return;

        if (isTablet && current > 0) {
          var fromIndex = current;
          current = index;
          if (!tabletChainRunning) runTabletChain(fromIndex);
          return;
        }

        if (current === 0) {
          if (!isTablet && !isMobile) exitTitle();
        } else if (current > 0) {
          exitStep(steps[current - 1]);
        }

        if (index === 0) enterTitle();
        else enterStep(steps[index - 1]);

        current = index;
      }

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            goToStep(Array.prototype.indexOf.call(markers, entry.target));
          });
        },
        { threshold: 0.5 },
      );

      markers.forEach(function (marker) {
        observer.observe(marker);
      });

      // Клик по badge (control_step) сразу переключает шаг и скроллит к
      // соответствующему маркеру — index шага n живёт на markers[n]
      // (markers[0] — маркер вступительного тайтла, без своего badge).
      steps.forEach(function (s, i) {
        if (!s.badge) return;
        var markerIndex = i + 1;
        var marker = markers[markerIndex];
        if (!marker) return;
        s.badge.style.cursor = 'pointer';
        s.badge.addEventListener('click', function () {
          goToStep(markerIndex);
          if (lenis) {
            lenis.scrollTo(
              marker.getBoundingClientRect().top + window.scrollY + 20,
            );
          } else {
            marker.scrollIntoView();
          }
        });
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin);
    } else {
      begin();
    }
  })();

  // Crossfades between pinned sections.
  (function () {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined')
      return;
    gsap.registerPlugin(ScrollTrigger);

    function bindLenis() {
      if (!lenis) {
        requestAnimationFrame(bindLenis);
        return;
      }
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
    bindLenis();

    whenPageLoaded(function () {
      ScrollTrigger.refresh();
    });

    // Контент control/big-print плавно уходит в opacity: 0, пока наезжает следующая секция
    // Затухание стартует только когда следующая секция наслоилась примерно на 30%
    var fadePairs = [
      ['.control_pin', '.footer'],
      ['.big-print_pin', '.section-choose'],
      ['.feature-scroll_pin', '.section-mask-scroll'],
      ['.mask-scroll_pin', '.section-big-print'],
      ['.presets_pin', '.section-control'],
    ];

    fadePairs.forEach(function (pair) {
      var current = document.querySelector(pair[0]);
      var next = document.querySelector(pair[1]);
      if (!current || !next) return;

      gsap.fromTo(
        current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: 'top 70%',
            end: 'top top',
            scrub: true,
          },
        },
      );
    });
  })();

  // Footer reveal.
  (function () {
    var section = document.querySelector('.footer');
    if (
      !section ||
      typeof gsap === 'undefined' ||
      typeof ScrollTrigger === 'undefined'
    )
      return;

    gsap.registerPlugin(ScrollTrigger);

    function bindLenis() {
      if (!lenis) {
        requestAnimationFrame(bindLenis);
        return;
      }
      lenis.on('scroll', ScrollTrigger.update);
      ScrollTrigger.refresh();
    }
    bindLenis();

    whenPageLoaded(function () {
      ScrollTrigger.refresh();
    });

    var bg = section.querySelector('.footer_bg');
    var title = section.querySelector('.footer_title');
    var col3 = section.querySelector('.footer_content-top-col-3');
    var col2 = section.querySelector('.footer_content-top-col-2');
    var col1 = section.querySelector('.footer_content-top-col-1');
    var contentBoxes = col3 ? col3.querySelectorAll('.footer_content-box') : [];
    var logo = col2 ? col2.querySelector('.logo') : null;
    var navLinks = col1 ? col1.querySelectorAll('.footer_nav-link') : [];

    gsap.fromTo(
      bg,
      { scale: 1.2 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'top 10%',
          scrub: true,
        },
      },
    );

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 10%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      title,
      { opacity: 0, yPercent: 20 },
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: function () {
          title.classList.add('is-visible');
        },
        onReverseComplete: function () {
          title.classList.remove('is-visible');
        },
      },
    );
    tl.fromTo(
      col3,
      { opacity: 0, yPercent: 10 },
      { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power2.out' },
    );
    tl.fromTo(
      contentBoxes,
      { opacity: 0, yPercent: 30 },
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.1,
      },
      '<',
    );

    tl.fromTo(
      col2,
      { opacity: 0, yPercent: 10 },
      { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power2.out' },
    );
    tl.fromTo(
      logo,
      { opacity: 0, yPercent: 30 },
      { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power2.out' },
      '<',
    );

    tl.fromTo(
      col1,
      { opacity: 0, yPercent: 10 },
      { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power2.out' },
    );
    tl.fromTo(
      navLinks,
      { opacity: 0, yPercent: 30 },
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.1,
      },
      '<',
    );
  })();

  // Order dialog transitions.
  (function () {
    var popup = document.querySelector('.popup-order');
    if (!popup || typeof gsap === 'undefined') return;

    var openBtns = document.querySelectorAll('.button, #order, .footer_title');
    var closeBtn = popup.querySelector('.order_close-btn');
    var successBtn = popup.querySelector('.form_success .form_button');
    var orderForm = popup.querySelector('.order-form');
    var formEl = popup.querySelector('.form-content');
    var successPanel = popup.querySelector('.form_success');

    var OPEN_DURATION = 1;
    var CLOSE_DURATION = 0.5;
    var isOpen = false;

    gsap.set(popup, {
      yPercent: -100,
      scaleY: 0,
      transformOrigin: 'top center',
      visibility: 'hidden',
      pointerEvents: 'none',
    });

    function resetFormIfSubmitted() {
      if (!formEl || !successPanel) return;
      var submitted = getComputedStyle(successPanel).display !== 'none';
      if (!submitted) return;

      formEl.reset();
      formEl.style.display = '';
      successPanel.style.display = 'none';

      if (!orderForm) return;
      orderForm
        .querySelectorAll('input[type="radio"], input[type="checkbox"]')
        .forEach(function (input) {
          var card = input.closest('label');
          if (card) card.classList.toggle('is-active', input.checked);
        });

      var totalEl = orderForm.querySelector('.order-form_total-value');
      if (totalEl) {
        var checked = orderForm.querySelectorAll(
          'input[type="radio"]:checked, input[type="checkbox"]:checked',
        );
        var total = 0;
        checked.forEach(function (input) {
          total += parseFloat(input.dataset.price) || 0;
        });
        totalEl.textContent = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(total);
      }
    }

    function openPopup() {
      if (isOpen) return;
      isOpen = true;
      gsap.set(popup, { visibility: 'visible', pointerEvents: 'auto' });
      gsap.to(popup, {
        yPercent: 0,
        scaleY: 1,
        duration: OPEN_DURATION,
        ease: 'power2.out',
      });
    }

    function closePopup() {
      if (!isOpen) return;
      isOpen = false;
      gsap.to(popup, {
        yPercent: -100,
        scaleY: 0,
        duration: CLOSE_DURATION,
        ease: 'power2.in',
        onComplete: function () {
          gsap.set(popup, { visibility: 'hidden', pointerEvents: 'none' });
          resetFormIfSubmitted();
        },
      });
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openPopup();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closePopup);
    if (successBtn) {
      successBtn.addEventListener('click', function (e) {
        e.preventDefault();
        closePopup();
      });
    }
  })();

  // Order button press animation.
  // .button также получает GSAP yPercent-анимацию появления в hero, которая
  // оставляет свой inline transform — CSS-based :active{transform} был бы
  // перебит этим inline-стилем, поэтому scale тоже делаем через GSAP.
  (function () {
    if (typeof gsap === 'undefined') return;
    document.querySelectorAll('.button').forEach(function (btn) {
      btn.addEventListener('pointerdown', function () {
        gsap.to(btn, { scale: 0.9, duration: 0.15, ease: 'power2.out' });
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (evt) {
        btn.addEventListener(evt, function () {
          gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power2.out' });
        });
      });
    });
  })();

  // Local order form and price calculation.
  (function () {
    var form = document.querySelector('.order-form');
    if (!form) return;

    var totalEl = form.querySelector('.order-form_total-value');

    var priceFormatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    function syncGroup(name) {
      var inputs = form.querySelectorAll('input[name="' + name + '"]');
      inputs.forEach(function (input) {
        var card = input.closest('label');
        if (!card) return;
        card.classList.toggle('is-active', input.checked);
      });
    }

    function updateTotal() {
      if (!totalEl) return;
      var checked = form.querySelectorAll(
        'input[type="radio"]:checked, input[type="checkbox"]:checked',
      );
      var total = 0;
      checked.forEach(function (input) {
        total += parseFloat(input.dataset.price) || 0;
      });
      totalEl.textContent = priceFormatter.format(total);
    }

    form.addEventListener('change', function (e) {
      var input = e.target;
      if (
        input.tagName !== 'INPUT' ||
        (input.type !== 'radio' && input.type !== 'checkbox')
      )
        return;
      syncGroup(input.name);
      updateTotal();
    });

    form
      .querySelectorAll('input[type="radio"], input[type="checkbox"]')
      .forEach(function (input) {
        if (input.checked) syncGroup(input.name);
      });
    updateTotal();

    var formContent = document.querySelector('.form-content');
    var requiredInputs = form.querySelectorAll('.form_field .input[required]');

    function validateField(input) {
      var wrapper = input.closest('.form_field');
      if (!wrapper) return true;
      var valid = input.value.trim() !== '';
      wrapper.classList.toggle('is-error', !valid);
      return valid;
    }

    requiredInputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(input);
      });
      input.addEventListener('input', function () {
        validateField(input);
      });
    });

    if (formContent) {
      formContent.addEventListener('submit', function (e) {
        e.preventDefault();

        var valid = true;
        requiredInputs.forEach(function (input) {
          if (!validateField(input)) valid = false;
        });
        if (!valid) {
          var firstError = form.querySelector('.form_field.is-error .input');
          if (firstError) firstError.focus();
          return;
        }

        var successPanel = form.querySelector('.form_success');
        formContent.style.display = 'none';
        successPanel.style.display = 'block';
        successPanel.setAttribute('tabindex', '-1');
        successPanel.focus();
      });
    }
  })();
}
