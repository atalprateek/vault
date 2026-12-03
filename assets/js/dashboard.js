
  const toast = document.getElementById('toast'); let toastTimer;
  document.querySelectorAll('[data-toast]').forEach(button=>button.addEventListener('click',()=>{toast.textContent=button.dataset.toast;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}));
  const chart=document.querySelector('.chart-line'), fill=document.querySelector('.chart-fill'), point=document.querySelector('.chart-point'), cursor=document.querySelector('.chart-cursor');
  const paths={
    '1D':'M0 125 C28 118 30 96 61 108 S98 130 129 92 S164 106 198 77 S233 82 267 89 S300 59 335 68 S370 95 402 63 S436 70 470 53 S509 68 540 42 S571 52 603 33 S641 52 675 26 S720 37 760 14',
    '1W':'M0 132 C22 127 23 105 43 113 S72 126 88 104 S112 106 131 91 S157 101 174 84 S200 75 218 87 S243 83 260 66 S287 79 304 71 S330 58 347 69 S375 82 393 59 S418 53 436 65 S457 47 478 51 S501 69 521 47 S550 55 566 42 S589 47 608 33 S631 54 650 32 S672 46 691 25 S719 35 737 16 S750 24 760 11',
    '1M':'M0 132 C22 127 23 105 43 113 S72 126 88 104 S112 106 131 91 S157 101 174 84 S200 75 218 87 S243 83 260 66 S287 79 304 71 S330 58 347 69 S375 82 393 59 S418 53 436 65 S457 47 478 51 S501 69 521 47 S550 55 566 42 S589 47 608 33 S631 54 650 32 S672 46 691 25 S719 35 737 16 S750 24 760 11',
    '3M':'M0 142 C27 131 33 119 57 128 S90 116 112 108 S145 119 167 93 S201 102 221 88 S253 98 277 70 S309 80 332 74 S365 90 388 61 S420 71 445 57 S473 63 497 48 S527 59 552 39 S584 49 608 31 S640 46 660 29 S700 36 719 18 S742 22 760 8',
    '1Y':'M0 147 C25 140 36 117 60 128 S96 136 120 109 S147 125 174 99 S210 109 234 88 S264 100 292 76 S328 83 350 70 S382 88 405 59 S440 70 464 50 S494 61 519 45 S553 57 577 35 S608 50 633 27 S666 43 688 23 S723 31 740 14 S753 18 760 5',
    'ALL':'M0 148 C25 130 45 143 70 119 S107 128 132 106 S166 113 191 93 S224 101 250 78 S284 87 308 66 S342 78 366 59 S398 68 422 49 S456 61 480 42 S514 55 537 35 S570 50 595 29 S627 43 651 25 S684 38 707 19 S741 23 760 5'
  };
  document.querySelectorAll('[data-period]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.periods .active').classList.remove('active');button.classList.add('active');const d=button.dataset.period;const path=paths[d];chart.setAttribute('d',path);fill.setAttribute('d',path+' V170 H0Z');const x=Number(d==='1D'?470:d==='1W'?480:d==='1M'?465:d==='3M'?505:d==='1Y'?540:600);const y=Number(d==='1D'?53:d==='1W'?51:d==='1M'?53:d==='3M'?49:d==='1Y'?46:37);point.setAttribute('cx',x);point.setAttribute('cy',y);cursor.setAttribute('x1',x);cursor.setAttribute('x2',x);document.querySelector('.chart-tooltip span').textContent=d==='1D'?'Today, 11:30 AM':d==='1W'?'Nov 19, 2026':d==='1M'?'Nov 18, 2026':d==='3M'?'Oct 08, 2026':d==='1Y'?'May 14, 2026':'Jun 02, 2025';}));
  document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelectorAll('.nav a.active').forEach(a=>a.classList.remove('active'));link.classList.add('active')}));

  const sidebar = document.getElementById('dashboardSidebar');
  const toggle = document.getElementById('sidebarToggle');
  const backdrop = document.getElementById('sidebarBackdrop');
  const closeSidebar = () => {
    sidebar?.classList.remove('is-open');
    backdrop?.classList.remove('is-visible');
    document.body.classList.remove('sidebar-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
  };
  const openSidebar = () => {
    sidebar?.classList.add('is-open');
    backdrop?.classList.add('is-visible');
    document.body.classList.add('sidebar-open');
    toggle?.setAttribute('aria-expanded', 'true');
    toggle?.setAttribute('aria-label', 'Close navigation');
  };
  toggle?.addEventListener('click', () => sidebar?.classList.contains('is-open') ? closeSidebar() : openSidebar());
  backdrop?.addEventListener('click', closeSidebar);
  sidebar?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeSidebar));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeSidebar(); });

