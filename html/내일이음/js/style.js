document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 모바일 드로어 열기/닫기
  const btnOpen = document.getElementById('btnDrawerOpen');
  const btnClose = document.getElementById('btnDrawerClose');
  const overlay = document.getElementById('drawerOverlay');
  const drawer = document.getElementById('drawerMenu');

  function openDrawer() {
    if (overlay && drawer) {
      overlay.classList.add('active');
      drawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (overlay && drawer) {
      overlay.classList.remove('active');
      drawer.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (btnOpen) btnOpen.addEventListener('click', openDrawer);
  if (btnClose) btnClose.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  // 모바일 드로어 아코디언 메뉴 & 공통 약관 모달 제어
  document.addEventListener('click', (e) => {
    const accBtn = e.target.closest('.btn-drawer-acc');
    if (accBtn) {
      const parentAcc = accBtn.closest('.drawer-acc-box');
      if (parentAcc) parentAcc.classList.toggle('open');
      return;
    }

    const modalOpenBtn = e.target.closest('.btn-terms-modal');
    if (modalOpenBtn) {
      const targetId = modalOpenBtn.getAttribute('data-modal');
      const targetModal = document.getElementById(targetId);
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
      return;
    }

    const closeBtn = e.target.closest('.btn-modal-close');
    if (closeBtn) {
      const parentModal = closeBtn.closest('.site-modal');
      if (parentModal) {
        parentModal.classList.remove('active');
        document.body.style.overflow = '';
      }
      return;
    }

    if (e.target.classList.contains('modal-dim')) {
      const parentModal = e.target.closest('.site-modal');
      if (parentModal) {
        parentModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });
});