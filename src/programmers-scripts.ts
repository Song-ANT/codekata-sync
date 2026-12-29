// 프로그래머스 내장 웹뷰 안에서 실행되는 DOM 파싱 / C# 전환 / 코드 주입 스크립트

export const PARSE_PROGRAMMERS_SCRIPT = `
(() => {
  try {
    const url = location.href;
    const idMatch = url.match(/lessons\\/(\\d+)/);
    const id = idMatch ? idMatch[1] : String(Date.now());

    // 제목 추출
    const titleEl =
      document.querySelector('ol.breadcrumb li.active') ||
      document.querySelector('.challenge-title') ||
      document.querySelector('h1, h2');
    const title = titleEl ? titleEl.textContent.trim() : document.title.replace(/\\|.*$/, '').trim();

    // 난이도/카테고리 추출 (breadcrumb 활용)
    const crumbs = Array.from(document.querySelectorAll('ol.breadcrumb li')).map(el => el.textContent.trim());
    const category = crumbs.length >= 2 ? crumbs[crumbs.length - 2] : '알고리즘';

    // 문제 설명 HTML
    const descEl =
      document.querySelector('.guide-section-description .markdown') ||
      document.querySelector('.markdown.solarized-dark') ||
      document.querySelector('.guide-section-description');
    const descriptionHtml = descEl ? descEl.innerHTML : '';

    // 제한사항 추출
    const constraints = [];
    if (descEl) {
      const headings = Array.from(descEl.querySelectorAll('h5, h4, h3, p, strong'));
      for (const h of headings) {
        if (/제한사항|제한 조건|입출력 조건/.test(h.textContent || '')) {
          let next = h.nextElementSibling;
          if (!next && h.parentElement) next = h.parentElement.nextElementSibling;
          if (next && (next.tagName === 'UL' || next.tagName === 'OL')) {
            Array.from(next.querySelectorAll('li')).forEach(li => {
              const t = li.textContent.trim();
              if (t) constraints.push(t);
            });
          }
          break;
        }
      }
    }

    // 입출력 예 테이블 파싱
    let paramNames = [];
    const sampleCases = [];
    if (descEl) {
      const tables = Array.from(descEl.querySelectorAll('table'));
      // 보통 마지막 또는 'result'/'return' 컬럼이 있는 테이블이 입출력 예
      const ioTable =
        tables.find(t => {
          const ths = Array.from(t.querySelectorAll('thead th, tr:first-child th')).map(th => th.textContent.trim().toLowerCase());
          return ths.some(h => h.includes('result') || h.includes('return') || h.includes('출력') || h.includes('정답'));
        }) || tables[0];

      if (ioTable) {
        const headers = Array.from(ioTable.querySelectorAll('thead th, tr:first-child th')).map(th => th.textContent.trim());
        const rows = Array.from(ioTable.querySelectorAll('tbody tr'));
        if (headers.length >= 2) {
          paramNames = headers.slice(0, headers.length - 1);
          rows.forEach((tr, idx) => {
            const cells = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
            if (cells.length >= 2) {
              sampleCases.push({
                id: 'sample-' + (idx + 1),
                inputs: cells.slice(0, cells.length - 1),
                expectedOutput: cells[cells.length - 1],
                isCustom: false,
                enabled: true,
              });
            }
          });
        }
      }
    }

    // 현재 에디터 코드 추출 (CodeMirror / textarea)
    let starterCode = '';
    const cmEl = document.querySelector('.CodeMirror');
    if (cmEl && cmEl.CodeMirror) {
      starterCode = cmEl.CodeMirror.getValue();
    } else {
      const ta = document.querySelector('textarea#code, textarea[name="code"]');
      if (ta) starterCode = ta.value || '';
    }

    // 현재 선택된 언어 확인
    const langBtn = document.querySelector('#tour7 button, .dropdown-language button, button[data-toggle="dropdown"]');
    const currentLang = langBtn ? langBtn.textContent.trim() : '';

    return {
      ok: true,
      id,
      title,
      category,
      url,
      descriptionHtml,
      constraints,
      paramNames,
      sampleCases,
      starterCode,
      currentLang,
    };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
})();
`;

export const SWITCH_TO_CSHARP_SCRIPT = `
(() => {
  try {
    const items = Array.from(document.querySelectorAll('a.dropdown-item, .dropdown-menu a, button.dropdown-item'));
    const csItem = items.find(el => {
      const t = (el.textContent || '').trim().toLowerCase();
      return t === 'c#' || t === 'csharp';
    });
    if (csItem) {
      csItem.click();
      return { ok: true, message: 'C# 언어로 전환했습니다.' };
    }
    return { ok: false, message: 'C# 언어 항목을 찾지 못했습니다. 웹뷰 우측 상단에서 C#을 직접 선택해 주세요.' };
  } catch (err) {
    return { ok: false, message: String(err) };
  }
})();
`;

export function buildInjectAndSubmitScript(code: string, autoClickSubmit: boolean): string {
  const serialized = JSON.stringify(code);
  return `
(() => {
  try {
    const code = ${serialized};
    const cmEl = document.querySelector('.CodeMirror');
    if (cmEl && cmEl.CodeMirror) {
      cmEl.CodeMirror.setValue(code);
    } else {
      const ta = document.querySelector('textarea#code, textarea[name="code"]');
      if (!ta) return { ok: false, message: '프로그래머스 코드 에디터를 찾을 수 없습니다. 로그인 상태를 확인해 주세요.' };
      ta.value = code;
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }

    if (${autoClickSubmit ? 'true' : 'false'}) {
      const submitBtn =
        document.querySelector('#submit-code') ||
        Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').includes('제출 후 채점하기'));
      if (submitBtn) {
        submitBtn.click();
        return { ok: true, message: '코드를 주입하고 [제출 후 채점하기]를 실행했습니다.' };
      }
      return { ok: true, message: '코드는 주입했지만 제출 버튼을 찾지 못했습니다. 웹뷰에서 직접 제출해 주세요.' };
    }
    return { ok: true, message: '프로그래머스 에디터에 C# 코드를 주입했습니다.' };
  } catch (err) {
    return { ok: false, message: String(err) };
  }
})();
`;
}
