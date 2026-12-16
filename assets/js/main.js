(function () {
  'use strict';

  var I18N = {
    en: {
      navHome: 'Home',
      navTools: 'Tools',
      navAria: 'Site sections',
      location: 'Changsha, China',
      tocHomeAria: 'Table of contents',
      tocToolsAria: 'Tools navigation',
      tocAcademic: 'Academic background',
      tocExperience: 'Research experience',
      tocToolOverview: 'Overview & Motivation',
      tocToolBenchmarks: 'Benchmarks',
      tocToolOptimizations: 'Key Optimizations',
      tocToolUsage: 'Usage',
      tocToolLimitations: 'Limitations',
      tocToolReferences: 'References',

      introP1: 'Hi, I\'m Yifei Wu, an undergraduate student at <strong>Central South University (CSU)</strong>, majoring in Bioinformatics. My current interests lie in <strong>T-cell immunity</strong> and the <strong>deep learning</strong> methods that support it — I have built a solid foundation in both fields, from sequence-level immune receptor data to the models that learn from it.',
      introP2: 'I am currently working on representation learning and generative modeling of immune repertoires (TRB and BCR), with applications to disease classification.',

      secAcademic: 'Academic background',
      eduItem: 'Bachelor, Central South University (CSU), 2024–2028, Bioinformatics',

      secExperience: 'Research experience',
      exp1Title: 'Undergraduate Researcher, Central South University (CSU)',
      exp1Period: '2025–present',
      exp1Desc: 'Lab project on representation learning and high-fidelity generation from sparsely observed individual TRB repertoires. Responsible for data preprocessing, model training, and evaluation.',

      exp2Title: 'Project Leader, Hunan Provincial Undergraduate Innovation Program',
      exp2Period: '2026–2027',
      exp2Desc: 'Developing a multimodal TCR-based disease classification model with deep learning, combining 3D structure prediction, sequence representation learning, and multiple-instance learning.',

      exp3Title: 'Antibody Design Platform (BCR)',
      exp3Period: 'Jun–Sep 2026',
      exp3Desc: 'Technical validation, architecture development, and pretraining for a large-scale BCR platform combining latent-space representation learning, conditional latent diffusion, and reinforcement learning for controllable, HER2-oriented antibody design.',

      toolSubtitle: 'High-performance immune receptor generation probability (Pgen) computation built on OLGA.',
      metric32Label: '32-thread throughput (1,000,000 TRB)',
      metric1Label: 'Single-thread throughput',

      toolOverviewTitle: 'Overview & Motivation',
      toolOverviewP1: 'FastOLGA is an architecture and algorithm engineering optimization of OLGA for computing generation probabilities (Pgen) of T-cell receptor (TCR) and B-cell receptor (BCR) CDR3 sequences generated through V(D)J recombination. Motivated by bottlenecks encountered when training and running models like <em>tcrsep</em>, it makes large-scale repertoire Pgen computation practical while preserving exact numerical results, the <code>olga</code> Python API, and CLI commands (<code>olga-compute_pgen</code>, <code>olga-generate_sequences</code>).',
      toolCodeAvail: '<strong>Code availability:</strong> The source code and benchmark scripts are available at <a href="https://github.com/yifei5wu/FastOLGA" target="_blank" rel="noopener">yifei5wu/FastOLGA</a>.',

      toolBenchTitle: 'Benchmarks',
      fig1Caption: 'Figure 1: Wall-clock runtime comparison across human TRB datasets.',
      fig2Caption: 'Figure 2: Thread-scaling runtime comparison (1 to 32 threads).',
      zoomHint: 'Zoom',
      thThreads: 'Threads',
      thThroughput: 'Throughput (1,000,000 human TRB CDR3)',

      toolOptTitle: 'Key Optimizations',
      opt1: '<strong>Workflow separation:</strong> Profiled end-to-end Pgen computation and decoupled Python orchestration overhead from numerical kernels.',
      opt2: '<strong>DP reformulation:</strong> Reformulated dynamic programming and precomputed reusable model-level tables to eliminate redundant work across sequences.',
      opt3: '<strong>JIT-compiled kernels:</strong> Moved hot germline-alignment and insertion/deletion kernels to Numba JIT with flat contiguous arrays.',
      opt4: '<strong>Batched preparation:</strong> Batched sequence encoding and V/J mask preparation while reusing shared model data.',
      opt5: '<strong>Adaptive pipeline:</strong> Introduced an adaptive multi-threaded block pipeline that overlaps preparation and computation.',

      toolUsageTitle: 'Usage',
      toolUsageP1: 'FastOLGA does not change the original invocation pattern, command-line options, or Python API. For complete usage documentation and examples, see the original OLGA repository: <a href="https://github.com/statbiophys/OLGA" target="_blank" rel="noopener">statbiophys/OLGA</a>.',

      toolLimTitle: 'Limitations',
      lim1: 'Due to computational resource and time constraints, we did not conduct large-scale benchmarks against the complete reference implementation; the speedups observed in real-world applications may differ.',
      lim2: 'This project focuses primarily on engineering optimizations and makes limited contributions to the underlying mathematical principles. Further CPU-side engineering optimizations are expected to yield diminishing returns.',

      toolRefTitle: 'References',

      themeToggleLight: 'Switch to dark mode',
      themeToggleDark: 'Switch to light mode',
      langToggleAria: 'Switch language',
      lightboxCloseAria: 'Close preview'
    },
    zh: {
      navHome: '首页',
      navTools: '工具',
      navAria: '站点导航',
      location: '中国 · 长沙',
      tocHomeAria: '页面目录',
      tocToolsAria: '工具页面目录',
      tocAcademic: '教育背景',
      tocExperience: '科研经历',
      tocToolOverview: '概述与动机',
      tocToolBenchmarks: '性能基准',
      tocToolOptimizations: '核心优化',
      tocToolUsage: '使用说明',
      tocToolLimitations: '局限性',
      tocToolReferences: '参考文献',

      introP1: 'Hi！我是武翼飞，目前就读于<strong>中南大学</strong>生物信息学专业（本科）。我目前的科研兴趣聚焦于 <strong>T 细胞免疫</strong>及一些相关的<strong>深度学习</strong>方法——并探索从序列层面的免疫受体数据到面向组库建模的机器学习算法。经过学习和实践，目前我已经具备一些领域内的理论与工程基础。',
      introP2: '目前我正致力于免疫组库（TRB 与 BCR）的表征学习与生成式建模研究，并探索其在疾病分类诊断中的应用。',

      secAcademic: '教育背景',
      eduItem: '本科，中南大学（CSU），2024–2028，生物信息学',

      secExperience: '科研经历',
      exp1Title: '课题组本科生成员，中南大学（CSU）',
      exp1Period: '2025–至今',
      exp1Desc: '主线：个体 TRB 免疫组库稀疏观测的表征学习与生成模型课题研究，负责数据预处理、建模、训练与系统评估。',

      exp2Title: '项目负责人，湖南省大学生创新训练计划省级立项项目',
      exp2Period: '2026–2027',
      exp2Desc: '开发基于深度学习的多模态 TCR 疾病分类模型，融合单细胞转录组、结构信息、序列表征学习与多示例学习（MIL）。',

      exp3Title: '抗体设计平台（BCR）',
      exp3Period: '2026.06–2026.09',
      exp3Desc: '面向大规模 BCR 抗体数据开展技术验证、架构研发与预训练。结合潜空间表征学习、条件潜空间扩散模型与强化学习，实现面向 HER2 靶点的可控抗体设计。',

      toolSubtitle: '基于 OLGA 构建的高性能免疫受体生成概率（Pgen）计算引擎。',
      metric32Label: '32 线程吞吐量（1,000,000 条人类 TRB）',
      metric1Label: '单线程吞吐量',

      toolOverviewTitle: '概述与动机',
      toolOverviewP1: 'FastOLGA 是对 OLGA 的架构与算法的深度工程优化版本，用于计算经 V(D)J 重排产生的 T 细胞受体（TCR）与 B 细胞受体（BCR）CDR3 序列的生成概率（Pgen）。针对训练及运行 <em>tcrsep</em> 这种选择压力模型时遇到的性能瓶颈，FastOLGA 在严格保持数值结果等价、完整兼容 <code>olga</code> Python API 及命令行工具（<code>olga-compute_pgen</code>、<code>olga-generate_sequences</code>）的前提下，使大规模免疫组库 Pgen 计算得以高效落地。',
      toolCodeAvail: '<strong>代码仓库：</strong>源代码与基准测试脚本开源于 <a href="https://github.com/yifei5wu/FastOLGA" target="_blank" rel="noopener">yifei5wu/FastOLGA</a>。',

      toolBenchTitle: '性能基准',
      fig1Caption: '图 1：不同规模人类 TRB 数据集上的时间开销对比。',
      fig2Caption: '图 2：1 至 32 线程扩展下的运行时间对比。',
      zoomHint: '放大查看',
      thThreads: '线程数',
      thThroughput: '吞吐量（1,000,000 条人类 TRB CDR3）',

      toolOptTitle: '核心优化',
      opt1: '<strong>流程解耦：</strong>对端到端 Pgen 计算进行性能剖析，将 Python 调度开销与底层数值计算核彻底分离。',
      opt2: '<strong>动态规划重构：</strong>重构动态规划递推并预计算可复用的模型级查表，消除跨序列的重复计算。',
      opt3: '<strong>JIT 编译计算核：</strong>将热点胚系比对与插入/缺失计算核迁移至 Numba JIT，并采用连续扁平数组内存布局。',
      opt4: '<strong>批量预处理：</strong>实现序列编码与 V/J 掩码的批量化准备，同时复用共享模型数据。',
      opt5: '<strong>自适应 Pepline：</strong>引入自适应多线程分块流水线，实现数据准备与数值计算的并发重叠。',

      toolUsageTitle: '使用说明',
      toolUsageP1: 'FastOLGA 保持与原版一致的调用方式、命令行参数与 Python API。完整使用文档与示例请参考原版 OLGA 仓库：<a href="https://github.com/statbiophys/OLGA" target="_blank" rel="noopener">statbiophys/OLGA</a>。',

      toolLimTitle: '局限性',
      lim1: '受限于计算资源与时间成本，本项目尚未与完整参考实现开展大规模全面基准对比，真实应用场景中的加速比可能有所差异。',
      lim2: '本项目主要聚焦于工程性能优化，对底层数学原理的创新贡献有限；进一步在 CPU 端开展工程优化的边际收益预计将逐步递减。',

      toolRefTitle: '参考文献',

      themeToggleLight: '切换为深色模式',
      themeToggleDark: '切换为浅色模式',
      langToggleAria: '切换语言',
      lightboxCloseAria: '关闭预览'
    }
  };

  var container = document.getElementById('page-container');
  var pages = Array.prototype.slice.call(container.querySelectorAll('[data-page]'));
  var tocs = Array.prototype.slice.call(document.querySelectorAll('.toc[data-toc]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.masthead__nav a[data-nav]'));
  var themeToggleBtn = document.getElementById('theme-toggle');
  var langToggleBtn = document.getElementById('lang-toggle');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');

  var FADE_MS = 180;
  var current = null;
  var currentLang = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
  var lastFocusedTrigger = null;
  var lockedTocId = null;
  var lockedTocUntil = 0;

  /* ---------- Theme Controller ---------- */
  function getStoredTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      var dict = I18N[currentLang] || I18N.en;
      var label = theme === 'dark' ? dict.themeToggleDark : dict.themeToggleLight;
      themeToggleBtn.setAttribute('aria-label', label);
      themeToggleBtn.setAttribute('title', label);
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      var active = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = active === 'dark' ? 'light' : 'dark';
      setStoredTheme(next);
      applyTheme(next);
    });
  }

  if (window.matchMedia) {
    var darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
    var onMediaChange = function (e) {
      if (!getStoredTheme()) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    if (darkMedia.addEventListener) {
      darkMedia.addEventListener('change', onMediaChange);
    } else if (darkMedia.addListener) {
      darkMedia.addListener(onMediaChange);
    }
  }

  /* ---------- i18n Controller ---------- */
  function setStoredLang(lang) {
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    var dict = I18N[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

    var textEls = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textEls.length; i++) {
      var key = textEls[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        textEls[i].textContent = dict[key];
      }
    }

    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlEls.length; j++) {
      var hKey = htmlEls[j].getAttribute('data-i18n-html');
      if (dict[hKey] !== undefined) {
        htmlEls[j].innerHTML = dict[hKey];
      }
    }

    var ariaEls = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaEls.length; k++) {
      var aKey = ariaEls[k].getAttribute('data-i18n-aria');
      if (dict[aKey] !== undefined) {
        ariaEls[k].setAttribute('aria-label', dict[aKey]);
      }
    }

    if (langToggleBtn) {
      var opts = langToggleBtn.querySelectorAll('[data-lang-opt]');
      for (var m = 0; m < opts.length; m++) {
        opts[m].classList.toggle('is-active', opts[m].getAttribute('data-lang-opt') === currentLang);
      }
    }

    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      var nextLang = currentLang === 'zh' ? 'en' : 'zh';
      setStoredLang(nextLang);
      applyLanguage(nextLang);
    });
  }

  /* ---------- Router & Smooth TOC ---------- */
  function nameFromHash() {
    var h = window.location.hash;
    if (!h || h === '#') return 'home';
    if (h.indexOf('#/') !== 0) return null;
    return h.slice(2) || 'home';
  }

  function findPage(name) {
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].getAttribute('data-page') === name) return pages[i];
    }
    return null;
  }

  function setTocHighlight(activeToc, activeId) {
    var links = activeToc.querySelectorAll('a[data-scroll-to]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('is-active', links[i].getAttribute('data-scroll-to') === activeId);
    }
  }

  function updateActiveTocLink() {
    var activeName = document.body.getAttribute('data-active-page') || 'home';
    var activeToc = document.querySelector('.toc[data-toc="' + activeName + '"]');
    if (!activeToc) return;
    var links = Array.prototype.slice.call(activeToc.querySelectorAll('a[data-scroll-to]'));
    if (!links.length) return;

    if (lockedTocId && Date.now() < lockedTocUntil) {
      setTocHighlight(activeToc, lockedTocId);
      return;
    }
    lockedTocId = null;

    var scrollY = window.scrollY || window.pageYOffset;
    var atBottom = (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 4);
    if (atBottom && scrollY > 0) {
      setTocHighlight(activeToc, links[links.length - 1].getAttribute('data-scroll-to'));
      return;
    }

    var offset = 130;
    var activeId = links[0].getAttribute('data-scroll-to');

    for (var i = 0; i < links.length; i++) {
      var id = links[i].getAttribute('data-scroll-to');
      var el = document.getElementById(id);
      if (el) {
        var top = el.getBoundingClientRect().top + scrollY;
        if (top <= scrollY + offset) {
          activeId = id;
        }
      }
    }

    setTocHighlight(activeToc, activeId);
  }

  function render(name) {
    var target = findPage(name) || findPage('home');
    var targetName = target.getAttribute('data-page');
    document.body.setAttribute('data-active-page', targetName);
    pages.forEach(function (p) {
      p.style.display = p === target ? '' : 'none';
    });
    tocs.forEach(function (t) {
      t.style.display = t.getAttribute('data-toc') === targetName ? '' : 'none';
    });
    current = target;
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === targetName);
    });
    lockedTocId = null;
    updateActiveTocLink();
  }

  function navigate(name) {
    var target = findPage(name) || findPage('home');
    if (target === current) return;
    container.style.opacity = '0';
    window.setTimeout(function () {
      render(name);
      window.scrollTo(0, 0);
      container.style.opacity = '1';
      updateActiveTocLink();
    }, FADE_MS);
  }

  window.addEventListener('hashchange', function () {
    var name = nameFromHash();
    if (name === null) return;
    navigate(name);
  });

  var tocScrollLinks = document.querySelectorAll('.toc a[data-scroll-to]');
  for (var t = 0; t < tocScrollLinks.length; t++) {
    tocScrollLinks[t].addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('data-scroll-to');
      var targetEl = document.getElementById(targetId);
      if (targetEl) {
        lockedTocId = targetId;
        lockedTocUntil = Date.now() + 700;
        setTocHighlight(this.parentNode, targetId);
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        updateActiveTocLink();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  /* ---------- Figure Lightbox ---------- */
  function openLightbox(figureEl) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    var img = figureEl.querySelector('img');
    var caption = figureEl.querySelector('figcaption');
    if (!img) return;

    lastFocusedTrigger = figureEl;
    lightboxImg.src = img.getAttribute('src');
    lightboxImg.alt = img.getAttribute('alt') || '';
    lightboxCaption.textContent = caption ? caption.textContent : '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  var zoomFigures = document.querySelectorAll('figure[data-lightbox]');
  for (var f = 0; f < zoomFigures.length; f++) {
    (function (fig) {
      fig.addEventListener('click', function () {
        openLightbox(fig);
      });
      fig.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(fig);
        }
      });
    })(zoomFigures[f]);
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });

  /* ---------- Initialize ---------- */
  applyLanguage(currentLang);
  render(nameFromHash() || 'home');
})();
