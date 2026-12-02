// 다크/라이트 모드 전환 (세 페이지 공용)
// 1) 저장된 선택이 있으면 그것을, 없으면 컴퓨터/폰의 설정을 따릅니다.
// 2) 페이지가 보이기 전에 적용해서 화면이 깜빡이지 않게 합니다.
(function () {
  var KEY = "theme";
  var root = document.documentElement;

  function savedTheme() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
  }

  apply(savedTheme() || systemTheme());

  // 스위치 버튼은 페이지가 로드된 뒤에 만듭니다.
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.createElement("button");
    btn.className = "theme-switch";
    btn.type = "button";
    btn.setAttribute("role", "switch");
    btn.innerHTML =
      '<span class="ts-icon">☀️</span>' +
      '<span class="ts-icon">🌙</span>' +
      '<span class="ts-knob"></span>';

    function refresh() {
      var dark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-checked", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "라이트 모드로 전환" : "다크 모드로 전환");
      btn.title = dark ? "라이트 모드로 전환" : "다크 모드로 전환";
    }

    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      refresh();
    });

    refresh();
    document.body.appendChild(btn);
  });
})();
