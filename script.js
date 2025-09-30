  // 住所バー対策: --vh を常に最新に
  const setVH = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  };
  setVH();
  addEventListener('resize', setVH);
  addEventListener('orientationchange', setVH);

  // Swiper 初期化（従来どおり）
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
  s.onload = () => {
    const swiper = new Swiper('.swiper', {
      direction: 'horizontal',
      loop: false,
      spaceBetween: 8,
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      keyboard: { enabled: true },
      simulateTouch: true,
      resistanceRatio: 0.3,
    });
  };
  document.body.appendChild(s);

  // 追加：フレームに合わせて --s を計算
function fitScale() {
    document.querySelectorAll('.frame').forEach(frame => {
      const w = frame.clientWidth;
      const h = frame.clientHeight;
      const s = Math.min(w / 1280, h / 720);   // 両辺に内接＝常に全体が見える
      frame.style.setProperty('--s', s);
    });
  }
  
  // 既存の setVH() と同じタイミングで呼ぶ
  addEventListener('resize', fitScale);
  addEventListener('orientationchange', fitScale);
  addEventListener('load', () => { fitScale(); setTimeout(fitScale, 100); setTimeout(fitScale, 300); });
  
  // Swiper 初期化後にも
  // swiper.on('slideChangeTransitionEnd', fitScale); ←Swiper初期化箇所の直後に1行追加
  
