/* ==========================================================================
   kt攝影作品集 — 全站共用原生 JavaScript（script.js）
   技術規範：純原生 Vanilla JS，嚴禁使用任何前端框架或外部套件
   ========================================================================== */

(function () {
  "use strict";

  /**
   * 1. 手機版頂部導覽列漢堡選單開合控制
   */
  function initMobileNavigation() {
    const toggleBtn = document.querySelector("[data-menu-toggle]");
    const navPanel = document.querySelector("[data-nav-panel]");

    if (!toggleBtn || !navPanel) {
      return;
    }

    function setMenuState(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "關閉導覽選單" : "開啟導覽選單"
      );
      navPanel.classList.toggle("is-open", isOpen);
    }

    toggleBtn.addEventListener("click", function () {
      const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    // 點擊導覽連結後自動收合手機選單
    navPanel.addEventListener("click", function (event) {
      const targetLink = event.target.closest("a");
      if (targetLink && window.innerWidth <= 768) {
        setMenuState(false);
      }
    });

    // 按下 Esc 鍵關閉手機選單
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    // 視窗放大超過 768px 時重設手機選單狀態
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
      }
    });
  }

  /**
   * 2. 首頁精選作品集分類篩選器（預留後續卡片互動與狀態擴充）
   */
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll("[data-filter-category]");
    const workCards = document.querySelectorAll("[data-category]");

    if (!filterButtons.length || !workCards.length) {
      return;
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selectedCategory = button.getAttribute("data-filter-category");

        filterButtons.forEach(function (btn) {
          const isSelected = btn === button;
          btn.classList.toggle("is-active", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
        });

        workCards.forEach(function (card) {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow =
            selectedCategory === "all" || cardCategory === selectedCategory;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  /**
   * 3. 預留後續微互動擴充掛載點
   * - 作品燈箱 / 詳情檢視模組（未來可於此掛載）
   * - 詢價表單驗證與確認摘要模組（contact.html 專用擴充）
   */
  function initMicroInteractions() {
    document.documentElement.setAttribute("data-js-ready", "true");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNavigation();
    initPortfolioFilter();
    initMicroInteractions();
  });
})();