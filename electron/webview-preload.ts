import { ipcRenderer } from 'electron';

// 프로그래머스 채점 통과 모달 자동 감지
let lastNotifiedKey = '';

function checkGradingModal() {
  try {
    const modal = document.querySelector('.modal-content, .modal-dialog');
    if (!modal) return;
    const text = (modal.textContent || '').trim();
    if (
      text.includes('정답입니다') ||
      text.includes('모든 테스트를 통과') ||
      (text.includes('채점 결과') && text.includes('100.0'))
    ) {
      const key = `${location.href}:${text.slice(0, 40)}`;
      if (key !== lastNotifiedKey) {
        lastNotifiedKey = key;
        ipcRenderer.sendToHost('programmers:passed', {
          url: location.href,
          message: text.slice(0, 120),
        });
      }
    }
  } catch {
    // ignore
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const observer = new MutationObserver(() => {
    checkGradingModal();
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
});
