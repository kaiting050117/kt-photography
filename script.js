/* ==========================================================================
   kt攝影作品集 — 全站共用原生 JavaScript（script.js）
   技術規範：純原生 Vanilla JS，嚴禁使用任何前端框架或外部套件
   ========================================================================== */

(function () {
  "use strict";

  const CONTACT_EMAIL = "kaiting050117@gmail.com";
  const QA_STORAGE_KEY = "kt_photography_qa_threads_v1";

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

    navPanel.addEventListener("click", function (event) {
      const targetLink = event.target.closest("a");
      if (targetLink && window.innerWidth <= 768) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
      }
    });
  }

  /**
   * 作品集多層級資料設定（每個項目預留 5 張照片欄位）
   * 之後要把真實照片放進去時，只要把對應的 "" 改成 "./images/檔名.jpg" 即可。
   */
  const PORTFOLIO_GROUPS = {
    "school-club": {
      categoryLabel: "活動紀錄",
      title: "學校社團紀錄",
      items: [
        {
          id: "club-slay-cup",
          title: "世新熱舞社嗜酒杯側拍",
          cover: "./images/inIG.jpg",
          photos: [
            "./images/mVk.jpg",
            "./images/9q9.jpg",
            "./images/Ek.jpg",
            "./images/ZQq.jpg",
            "./images/7m.jpg"
          ]
        },
        {
          id: "club-ch12",
          title: "世新公廣系畢製《第十二臺》形象片",
          cover: "./images/DSC01530.JPG",
          photos: [
            "./images/DSC01296.JPG",
            "./images/DSC01632.JPG",
            "./images/DSC01676.JPG",
            "./images/DSC01887.JPG",
            "./images/DSC01321.JPG"
          ]
        },
        {
          id: "club-rtf-113-camp",
          title: "世新廣電113宿營",
          cover: "./images/DSC01997.JPG",
          photos: [
            "./images/DSC05112.JPG",
            "./images/DSC03606.JPG",
            "./images/DSC02811.JPG",
            "./images/DSC02860.JPG",
            "./images/DSC04141.JPG"
          ]
        }
      ]
    },
    commercial: {
      categoryLabel: "活動紀錄",
      title: "商案平面攝影",
      items: [
        {
          id: "comm-juan-hat",
          title: "阮劇團 「癡情工會帽」 商品宣傳",
          cover: "./images/DSC02540%202.JPG",
          photos: [
            "./images/DSC02611%202.JPG",
            "./images/DSC02620%202.JPG",
            "./images/DSC02398%202.JPG",
            "./images/DSC02724%202.JPG",
            "./images/DSC02735%202.JPG"
          ]
        },
        {
          id: "comm-chiayi-dance",
          title: "2026 「嘉義市街舞首都」活動紀錄",
          cover: "./images/DSC07871%202.JPG",
          photos: [
            "./images/DSC07941%202.JPG",
            "./images/DSC07557%202.JPG",
            "./images/DSC07600%202.JPG",
            "./images/DSC07689%202.JPG",
            "./images/DSC07820%202.JPG"
          ]
        },
        {
          id: "comm-baishui-live",
          title: "2026 白水設計｜咱來散步・LIVE 開講",
          cover: "./images/DSC05037.jpg",
          photos: [
            "./images/DSC05015.jpg",
            "./images/DSC05247.jpg",
            "./images/DSC05057.jpg",
            "./images/DSC05042.jpg",
            "./images/DSC05082.jpg"
          ]
        },
        {
          id: "comm-chiayi-two-places",
          title: "「嘉義二地居」宣傳片訪談拍攝",
          cover: "./images/DSC06368.JPG",
          photos: [
            "./images/DSC06084.JPG",
            "./images/DSC06119.JPG",
            "./images/DSC06137.JPG",
            "./images/DSC06283.JPG",
            "./images/DSC06358.JPG"
          ]
        }
      ]
    },
    "solo-portrait": {
      categoryLabel: "情侶/個人寫真",
      title: "個人寫真",
      cover: "./images/IMG_1211-3.PNG",
      directPhotos: [
        "./images/IMG_7343.JPG",
        "./images/IMG_7337.JPG",
        "./images/%E6%9C%AA%E5%91%BD%E5%90%8D-22%5D-1.JPG",
        "./images/DSCF4476.JPG",
        "./images/112%202.JPG"
      ]
    },
    "couple-portrait": {
      categoryLabel: "情侶/個人寫真",
      title: "情侶日常寫真",
      cover: "./images/DSC02481%202.JPG",
      directPhotos: [
        "./images/DSC02305.jpg",
        "./images/DSC02319%202.JPG",
        "./images/DSC02433.jpg",
        "./images/DSC02517.jpg",
        "./images/DSC02698.jpg"
      ]
    },
    "film-stills": {
      categoryLabel: "劇組劇照/側拍",
      title: "劇組現場劇照",
      items: [
        {
          id: "stills-little-days",
          title: "《小日子》劇照",
          cover: "./images/%E7%B7%A8%E5%B0%8E%20%E6%9E%97%E5%BD%A5%E4%B8%9E.JPG",
          photos: [
            "./images/DSC07667.JPG",
            "./images/DSC08181.JPG",
            "./images/DSC08477.JPG",
            "./images/DSC08731.JPG",
            "./images/DSC09199.JPG"
          ]
        },
        {
          id: "stills-happiness",
          title: "《幸福了，然後呢？》劇照",
          photos: [
            "./images/DSC07410-2.jpg",
            "./images/DSC06910-2.jpg"
          ]
        },
        {
          id: "stills-lycoris",
          title: "《莉可麗絲》劇照",
          cover: "./images/DSC03688-2.jpg",
          photos: [
            "./images/DSC03307.jpg",
            "./images/DSC01670-2.jpg",
            "./images/DSC01601-2.jpg",
            "./images/DSC01316-2.jpg",
            "./images/DSC04024.jpg"
          ]
        },
        {
          id: "stills-genz",
          title: "《Z世代交戰守則》劇照",
          cover: "./images/DSC00902.JPG",
          photos: [
            "./images/DSC00403.jpg",
            "./images/DSC00771.jpg",
            "./images/DSC00828.jpg",
            "./images/DSC00881.JPG",
            "./images/DSC01009.JPG"
          ]
        },
        {
          id: "stills-cowboy",
          title: "《牛仔俱樂部》劇照",
          cover: "./images/IMG_3989.JPG",
          photos: [
            "./images/IMG_4011.JPG",
            "./images/IMG_3992.JPG",
            "./images/IMG_3937.JPG",
            "./images/5-IMG_7235.jpg",
            "./images/2-IMG_7238.jpg"
          ]
        },
        {
          id: "stills-no-replay",
          title: "《無法重播》劇照",
          cover: "./images/DSC08963.JPG",
          coverPosition: "75% center",
          photos: [
            "./images/DSC08569.JPG",
            "./images/DSC08984.JPG",
            "./images/DSC09198.JPG",
            "./images/DSC09597.JPG",
            "./images/DSC09154.JPG"
          ]
        }
      ]
    },
    "film-bts": {
      categoryLabel: "劇組劇照/側拍",
      title: "幕後花絮側拍",
      items: [
        {
          id: "bts-little-days",
          title: "《小日子》側拍",
          cover: "./images/269-DSC08648.jpg",
          photos: [
            "./images/53-DSC07385.jpg",
            "./images/191-DSC08011.jpg",
            "./images/229-DSC08359.jpg",
            "./images/263-DSC08634.jpg",
            "./images/290-.jpg"
          ]
        },
        {
          id: "bts-happiness",
          title: "《幸福了，然後呢？》側拍",
          photos: [
            "./images/DSC07887.jpg",
            "./images/DSC06888%202.JPG",
            "./images/DSC07174.jpg",
            "./images/DSC07950.jpg",
            ""
          ]
        },
        {
          id: "bts-lycoris",
          title: "《莉可麗絲》側拍",
          cover: "./images/DSC01172-2.jpg",
          photos: [
            "./images/DSC00750.jpg",
            "./images/DSC00812.jpg",
            "./images/DSC03197-2.jpg",
            "./images/DSC02027.jpg",
            "./images/DSC02715-2.jpg"
          ]
        },
        {
          id: "bts-genz",
          title: "《Z世代交戰守則》側拍",
          cover: "./images/DSC00623.JPG",
          photos: [
            "./images/DSC00449.jpg",
            "./images/DSC00824.jpg",
            "./images/DSC01056.jpg",
            "./images/DSC01069.jpg",
            "./images/DSC00006.jpg"
          ]
        },
        {
          id: "bts-cowboy",
          title: "《牛仔俱樂部》側拍",
          cover: "./images/85-IMG_7148.jpg",
          coverPosition: "75% center",
          photos: [
            "./images/IMG_3890.JPG",
            "./images/IMG_3887.JPG",
            "./images/75-IMG_7159.jpg",
            "./images/81-IMG_7153.jpg",
            "./images/IMG_3799.JPG"
          ]
        }
      ]
    }
  };

  /**
   * 2. 精選作品集分類篩選器與多層級相簿檢視（portfolio / team.html）
   */
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll("[data-filter-category]");
    const rootGrid = document.querySelector("[data-portfolio-root]");
    const detailContainer = document.querySelector("[data-portfolio-detail]");
    const workCards = document.querySelectorAll("[data-category]");

    if (!filterButtons.length || !workCards.length) {
      return;
    }

    // 燈箱狀態
    const lightbox = document.querySelector("[data-lightbox]");
    const lightboxImg = document.querySelector("[data-lightbox-img]");
    const lightboxCaption = document.querySelector("[data-lightbox-caption]");
    const lightboxPrev = document.querySelector("[data-lightbox-prev]");
    const lightboxNext = document.querySelector("[data-lightbox-next]");
    const lightboxClose = document.querySelector("[data-lightbox-close]");
    let lightboxPhotos = [];
    let lightboxTitle = "";
    let lightboxTotal = 5;
    let lightboxIndex = 0;

    function updateLightbox() {
      if (!lightbox || !lightboxImg || !lightboxPhotos.length) {
        return;
      }
      const current = lightboxPhotos[lightboxIndex];
      lightboxImg.setAttribute("src", current.src);
      lightboxImg.setAttribute("alt", lightboxTitle + " — 第 " + (current.slot + 1) + " 張");
      if (lightboxCaption) {
        lightboxCaption.textContent =
          lightboxTitle +
          "（" +
          String(current.slot + 1).padStart(2, "0") +
          " / " +
          String(lightboxTotal).padStart(2, "0") +
          "）";
      }
    }

    function openLightbox(photos, title, index, total) {
      if (!lightbox || !photos.length) {
        return;
      }
      lightboxPhotos = photos;
      lightboxTitle = title;
      lightboxTotal = total || photos.length;
      lightboxIndex = index;
      updateLightbox();
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox) {
        return;
      }
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    if (lightbox) {
      if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
      }
      if (lightboxPrev) {
        lightboxPrev.addEventListener("click", function () {
          lightboxIndex = (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length;
          updateLightbox();
        });
      }
      if (lightboxNext) {
        lightboxNext.addEventListener("click", function () {
          lightboxIndex = (lightboxIndex + 1) % lightboxPhotos.length;
          updateLightbox();
        });
      }
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
          closeLightbox();
        }
      });
      document.addEventListener("keydown", function (event) {
        if (lightbox.hidden) {
          return;
        }
        if (event.key === "Escape") {
          closeLightbox();
        } else if (event.key === "ArrowLeft" && lightboxPhotos.length > 1) {
          lightboxIndex = (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length;
          updateLightbox();
        } else if (event.key === "ArrowRight" && lightboxPhotos.length > 1) {
          lightboxIndex = (lightboxIndex + 1) % lightboxPhotos.length;
          updateLightbox();
        }
      });
    }

    function showRootView() {
      if (rootGrid) {
        rootGrid.hidden = false;
      }
      if (detailContainer) {
        detailContainer.hidden = true;
        detailContainer.textContent = "";
      }
    }

    function createDetailTopbar(breadcrumbText, titleText, backLabel, onBack) {
      const topbar = document.createElement("div");
      topbar.className = "detail-topbar";

      const left = document.createElement("div");
      left.className = "detail-nav-group";

      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "btn btn-ghost btn-sm";
      backBtn.textContent = "← " + backLabel;
      backBtn.addEventListener("click", onBack);

      const meta = document.createElement("div");
      const crumb = document.createElement("p");
      crumb.className = "detail-breadcrumb";
      crumb.textContent = breadcrumbText;

      const heading = document.createElement("h3");
      heading.className = "detail-heading";
      heading.textContent = titleText;

      meta.appendChild(crumb);
      meta.appendChild(heading);
      left.appendChild(backBtn);
      left.appendChild(meta);
      topbar.appendChild(left);
      return topbar;
    }

    function openPhotoGallery(groupId, item) {
      const group = PORTFOLIO_GROUPS[groupId];
      if (!group || !detailContainer) {
        return;
      }

      const photos = (item ? item.photos : group.directPhotos) || ["", "", "", "", ""];
      const totalSlots = photos.length || 5;
      const normalized = [];
      for (let i = 0; i < totalSlots; i += 1) {
        normalized.push(photos[i] || "");
      }

      const activeImages = [];
      normalized.forEach(function (src, slot) {
        if (src) {
          activeImages.push({ src: src, slot: slot });
        }
      });

      const title = item ? item.title : group.title;
      const breadcrumb = item
        ? group.categoryLabel + " › " + group.title + " › " + item.title
        : group.categoryLabel + " › " + group.title;
      const backLabel = item ? "返回 " + group.title : "返回精選作品集";

      if (rootGrid) {
        rootGrid.hidden = true;
      }
      detailContainer.hidden = false;
      detailContainer.textContent = "";

      detailContainer.appendChild(
        createDetailTopbar(breadcrumb, title, backLabel, function () {
          if (item) {
            openGroup(groupId);
          } else {
            showRootView();
          }
        })
      );

      const grid = document.createElement("div");
      grid.className = "photo-gallery-grid";

      normalized.forEach(function (src, idx) {
        const slot = document.createElement("figure");
        slot.className = "gallery-slot";
        const numText =
          String(idx + 1).padStart(2, "0") + " / " + String(totalSlots).padStart(2, "0");

        if (src) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "gallery-slot-btn";
          btn.setAttribute("aria-label", "放大檢視 " + title + " 第 " + (idx + 1) + " 張");

          const img = document.createElement("img");
          img.src = src;
          img.alt = title + " — 照片 " + (idx + 1);
          btn.appendChild(img);

          btn.addEventListener("click", function () {
            const lbIdx = activeImages.findIndex(function (entry) {
              return entry.slot === idx;
            });
            if (lbIdx !== -1) {
              openLightbox(activeImages, title, lbIdx, totalSlots);
            }
          });
          slot.appendChild(btn);
        } else {
          const empty = document.createElement("div");
          empty.className = "gallery-slot-empty";

          const num = document.createElement("span");
          num.className = "gallery-slot-num";
          num.textContent = "PHOTO " + numText;

          const hint = document.createElement("span");
          hint.className = "gallery-slot-hint";
          hint.textContent = "照片待放入";

          empty.appendChild(num);
          empty.appendChild(hint);
          slot.appendChild(empty);
        }

        grid.appendChild(slot);
      });

      detailContainer.appendChild(grid);
    }

    function openGroup(groupId) {
      const group = PORTFOLIO_GROUPS[groupId];
      if (!group || !detailContainer) {
        return;
      }

      if (group.directPhotos) {
        openPhotoGallery(groupId, null);
        return;
      }

      if (rootGrid) {
        rootGrid.hidden = true;
      }
      detailContainer.hidden = false;
      detailContainer.textContent = "";

      detailContainer.appendChild(
        createDetailTopbar(
          group.categoryLabel + " › " + group.title,
          group.title,
          "返回精選作品集",
          showRootView
        )
      );

      const grid = document.createElement("div");
      grid.className = "subproject-grid";

      group.items.forEach(function (item, index) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "work-card work-card--clickable";

        const media = document.createElement("div");
        media.className = "work-media";

        const coverSrc = item.cover || item.photos.find(function (src) {
          return Boolean(src);
        });

        if (coverSrc) {
          const img = document.createElement("img");
          img.src = coverSrc;
          img.alt = item.title;
          if (item.coverPosition) {
            img.style.objectPosition = item.coverPosition;
          }
          media.appendChild(img);
        } else {
          const placeholder = document.createElement("div");
          placeholder.className = "work-cover-placeholder";

          const code = document.createElement("span");
          code.className = "work-cover-code";
          code.textContent = "ALBUM " + String(index + 1).padStart(2, "0");

          const count = document.createElement("span");
          count.className = "work-cover-count";
          count.textContent = item.photos.length + " 張照片";

          placeholder.appendChild(code);
          placeholder.appendChild(count);
          media.appendChild(placeholder);
        }

        const body = document.createElement("div");
        body.className = "work-body";

        const cat = document.createElement("span");
        cat.className = "work-category";
        cat.textContent = group.title;

        const title = document.createElement("h4");
        title.className = "work-title";
        title.textContent = item.title;

        const action = document.createElement("span");
        action.className = "work-meta-action";
        action.textContent = "點擊查看 " + item.photos.length + " 張照片 →";

        body.appendChild(cat);
        body.appendChild(title);
        body.appendChild(action);

        card.appendChild(media);
        card.appendChild(body);
        card.addEventListener("click", function () {
          openPhotoGallery(groupId, item);
        });

        grid.appendChild(card);
      });

      detailContainer.appendChild(grid);
    }

    function applyCategory(selectedCategory) {
      showRootView();

      filterButtons.forEach(function (btn) {
        const isSelected = btn.getAttribute("data-filter-category") === selectedCategory;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      workCards.forEach(function (card) {
        const cardCategory = card.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyCategory(button.getAttribute("data-filter-category"));
      });
    });

    workCards.forEach(function (card) {
      const groupId = card.getAttribute("data-group-id");
      if (groupId && PORTFOLIO_GROUPS[groupId]) {
        card.addEventListener("click", function () {
          openGroup(groupId);
        });
      }
    });

    const initialActive =
      document.querySelector("[data-filter-category].is-active") || filterButtons[0];
    if (initialActive) {
      applyCategory(initialActive.getAttribute("data-filter-category"));
    }
  }

  /**
   * 3. 複製文字按鈕（聯絡資訊卡片等）
   */
  function initCopyButtons() {
    const copyButtons = document.querySelectorAll("[data-copy-text]");
    if (!copyButtons.length) {
      return;
    }

    copyButtons.forEach(function (button) {
      const originalLabel = button.textContent.trim();

      button.addEventListener("click", function () {
        const text = button.getAttribute("data-copy-text") || "";
        if (!text) {
          return;
        }

        function showCopied() {
          button.textContent = "已複製";
          window.setTimeout(function () {
            button.textContent = originalLabel;
          }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(showCopied).catch(function () {
            fallbackCopyText(text);
            showCopied();
          });
        } else {
          fallbackCopyText(text);
          showCopied();
        }
      });
    });
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (_err) {
      // ignore fallback errors
    }
    document.body.removeChild(textarea);
  }

  function formatTimestamp(isoString) {
    const date = isoString ? new Date(isoString) : new Date();
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    const pad = function (num) {
      return String(num).padStart(2, "0");
    };
    return (
      date.getFullYear() +
      "/" +
      pad(date.getMonth() + 1) +
      "/" +
      pad(date.getDate()) +
      " " +
      pad(date.getHours()) +
      ":" +
      pad(date.getMinutes())
    );
  }

  /**
   * 4. 聯絡頁：問題詢問與回覆框（localStorage 暫存）
   */
  function initQaBoard() {
    const form = document.querySelector("[data-qa-form]");
    const listContainer = document.querySelector("[data-qa-list]");
    const feedbackEl = document.querySelector("[data-qa-feedback]");

    if (!form || !listContainer) {
      return;
    }

    function loadThreads() {
      try {
        const raw = window.localStorage.getItem(QA_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_err) {
        return [];
      }
    }

    function saveThreads(threads) {
      try {
        window.localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(threads));
      } catch (_err) {
        if (feedbackEl) {
          feedbackEl.textContent = "目前瀏覽器無法儲存留言，請改用 Email 或 LINE 聯繫。";
        }
      }
    }

    function createReplyElement(reply) {
      const item = document.createElement("li");
      item.className = "qa-reply-item" + (reply.role === "owner" ? " is-owner" : "");

      const meta = document.createElement("div");
      meta.className = "qa-reply-meta";

      const roleBadge = document.createElement("span");
      roleBadge.className = "qa-badge" + (reply.role === "owner" ? " is-replied" : "");
      roleBadge.textContent = reply.role === "owner" ? "KT.jpg 攝影師" : "顧客回覆";

      const author = document.createElement("span");
      author.className = "qa-author";
      author.textContent = reply.author;

      const time = document.createElement("span");
      time.className = "qa-time";
      time.textContent = formatTimestamp(reply.createdAt);

      meta.appendChild(roleBadge);
      meta.appendChild(author);
      meta.appendChild(time);

      const text = document.createElement("p");
      text.className = "qa-reply-text";
      text.textContent = reply.message;

      item.appendChild(meta);
      item.appendChild(text);
      return item;
    }

    function renderThreads() {
      const threads = loadThreads();
      listContainer.textContent = "";

      if (!threads.length) {
        const empty = document.createElement("div");
        empty.className = "qa-empty";
        empty.textContent = "目前尚未有提問，歡迎在左側框內留下問題，我會在這裡回覆你。";
        listContainer.appendChild(empty);
        return;
      }

      threads.forEach(function (thread) {
        const card = document.createElement("article");
        card.className = "qa-card";
        card.setAttribute("data-thread-id", thread.id);

        const head = document.createElement("div");
        head.className = "qa-card-head";

        const authorRow = document.createElement("div");
        authorRow.className = "qa-author-row";

        const author = document.createElement("span");
        author.className = "qa-author";
        author.textContent = thread.author;

        const time = document.createElement("span");
        time.className = "qa-time";
        time.textContent = formatTimestamp(thread.createdAt);

        authorRow.appendChild(author);
        if (thread.contact) {
          const contactTag = document.createElement("span");
          contactTag.className = "qa-time";
          contactTag.textContent = "聯繫：" + thread.contact;
          authorRow.appendChild(contactTag);
        }
        authorRow.appendChild(time);

        const hasOwnerReply =
          Array.isArray(thread.replies) &&
          thread.replies.some(function (reply) {
            return reply.role === "owner";
          });

        const statusBadge = document.createElement("span");
        statusBadge.className = "qa-badge" + (hasOwnerReply ? " is-replied" : "");
        statusBadge.textContent = hasOwnerReply ? "已回覆" : "待回覆";

        head.appendChild(authorRow);
        head.appendChild(statusBadge);

        const questionText = document.createElement("p");
        questionText.className = "qa-question-text";
        questionText.textContent = thread.question;

        card.appendChild(head);
        card.appendChild(questionText);

        if (Array.isArray(thread.replies) && thread.replies.length) {
          const replyList = document.createElement("ul");
          replyList.className = "qa-reply-list";
          thread.replies.forEach(function (reply) {
            replyList.appendChild(createReplyElement(reply));
          });
          card.appendChild(replyList);
        }

        const actions = document.createElement("div");
        actions.className = "qa-card-actions";

        const toggleReplyBtn = document.createElement("button");
        toggleReplyBtn.type = "button";
        toggleReplyBtn.className = "btn btn-ghost btn-sm";
        toggleReplyBtn.textContent = "回覆此問題";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-ghost btn-sm";
        deleteBtn.textContent = "刪除此則";

        actions.appendChild(toggleReplyBtn);
        actions.appendChild(deleteBtn);
        card.appendChild(actions);

        const replyForm = document.createElement("form");
        replyForm.className = "qa-reply-form";
        replyForm.hidden = true;
        replyForm.noValidate = true;

        const roleGroup = document.createElement("div");
        roleGroup.className = "form-group";
        const roleLabel = document.createElement("label");
        roleLabel.className = "form-label";
        roleLabel.textContent = "回覆身分";
        const roleSelect = document.createElement("select");
        roleSelect.className = "form-control";
        const optOwner = document.createElement("option");
        optOwner.value = "owner";
        optOwner.textContent = "KT.jpg 攝影師（回覆顧客）";
        const optClient = document.createElement("option");
        optClient.value = "client";
        optClient.textContent = "顧客（補充提問）";
        roleSelect.appendChild(optOwner);
        roleSelect.appendChild(optClient);
        roleGroup.appendChild(roleLabel);
        roleGroup.appendChild(roleSelect);

        const replyAuthorGroup = document.createElement("div");
        replyAuthorGroup.className = "form-group";
        const replyAuthorLabel = document.createElement("label");
        replyAuthorLabel.className = "form-label";
        replyAuthorLabel.textContent = "顯示稱呼";
        const replyAuthorInput = document.createElement("input");
        replyAuthorInput.type = "text";
        replyAuthorInput.className = "form-control";
        replyAuthorInput.value = "mandy";
        replyAuthorGroup.appendChild(replyAuthorLabel);
        replyAuthorGroup.appendChild(replyAuthorInput);

        roleSelect.addEventListener("change", function () {
          if (roleSelect.value === "owner" && (!replyAuthorInput.value.trim() || replyAuthorInput.value === thread.author)) {
            replyAuthorInput.value = "mandy";
          } else if (roleSelect.value === "client" && replyAuthorInput.value === "mandy") {
            replyAuthorInput.value = thread.author;
          }
        });

        const replyTextGroup = document.createElement("div");
        replyTextGroup.className = "form-group";
        const replyTextLabel = document.createElement("label");
        replyTextLabel.className = "form-label";
        replyTextLabel.textContent = "回覆內容";
        const replyTextarea = document.createElement("textarea");
        replyTextarea.className = "form-control form-textarea";
        replyTextarea.placeholder = "輸入回覆或補充說明⋯⋯";
        replyTextGroup.appendChild(replyTextLabel);
        replyTextGroup.appendChild(replyTextarea);

        const replyError = document.createElement("p");
        replyError.className = "form-error";
        replyError.setAttribute("role", "alert");

        const replySubmitRow = document.createElement("div");
        replySubmitRow.className = "qa-card-actions";
        const submitReplyBtn = document.createElement("button");
        submitReplyBtn.type = "submit";
        submitReplyBtn.className = "btn btn-primary btn-sm";
        submitReplyBtn.textContent = "送出回覆";
        const cancelReplyBtn = document.createElement("button");
        cancelReplyBtn.type = "button";
        cancelReplyBtn.className = "btn btn-ghost btn-sm";
        cancelReplyBtn.textContent = "取消";
        replySubmitRow.appendChild(submitReplyBtn);
        replySubmitRow.appendChild(cancelReplyBtn);

        replyForm.appendChild(roleGroup);
        replyForm.appendChild(replyAuthorGroup);
        replyForm.appendChild(replyTextGroup);
        replyForm.appendChild(replyError);
        replyForm.appendChild(replySubmitRow);
        card.appendChild(replyForm);

        toggleReplyBtn.addEventListener("click", function () {
          replyForm.hidden = !replyForm.hidden;
          if (!replyForm.hidden) {
            replyTextarea.focus();
          }
        });

        cancelReplyBtn.addEventListener("click", function () {
          replyForm.hidden = true;
          replyError.textContent = "";
        });

        deleteBtn.addEventListener("click", function () {
          const nextThreads = loadThreads().filter(function (item) {
            return item.id !== thread.id;
          });
          saveThreads(nextThreads);
          renderThreads();
        });

        replyForm.addEventListener("submit", function (event) {
          event.preventDefault();
          const message = replyTextarea.value.trim();
          const replyAuthor = replyAuthorInput.value.trim() || (roleSelect.value === "owner" ? "mandy" : "顧客");

          if (!message) {
            replyError.textContent = "請輸入回覆內容。";
            replyTextarea.focus();
            return;
          }

          const latestThreads = loadThreads();
          const target = latestThreads.find(function (item) {
            return item.id === thread.id;
          });
          if (target) {
            if (!Array.isArray(target.replies)) {
              target.replies = [];
            }
            target.replies.push({
              role: roleSelect.value,
              author: replyAuthor,
              message: message,
              createdAt: new Date().toISOString()
            });
            saveThreads(latestThreads);
            renderThreads();
          }
        });

        listContainer.appendChild(card);
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = form.querySelector("#qa-name");
      const contactInput = form.querySelector("#qa-contact");
      const questionInput = form.querySelector("#qa-question");
      const nameError = form.querySelector('[data-error-for="qa-name"]');
      const questionError = form.querySelector('[data-error-for="qa-question"]');

      const name = nameInput ? nameInput.value.trim() : "";
      const contact = contactInput ? contactInput.value.trim() : "";
      const question = questionInput ? questionInput.value.trim() : "";

      let firstInvalid = null;

      if (nameError) {
        nameError.textContent = "";
      }
      if (questionError) {
        questionError.textContent = "";
      }
      if (nameInput) {
        nameInput.classList.remove("is-invalid");
      }
      if (questionInput) {
        questionInput.classList.remove("is-invalid");
      }

      if (!name) {
        if (nameError) {
          nameError.textContent = "請填寫你的稱呼。";
        }
        if (nameInput) {
          nameInput.classList.add("is-invalid");
          firstInvalid = firstInvalid || nameInput;
        }
      }

      if (!question) {
        if (questionError) {
          questionError.textContent = "請輸入想詢問的問題內容。";
        }
        if (questionInput) {
          questionInput.classList.add("is-invalid");
          firstInvalid = firstInvalid || questionInput;
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const threads = loadThreads();
      threads.unshift({
        id: "qa-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        author: name,
        contact: contact,
        question: question,
        createdAt: new Date().toISOString(),
        replies: []
      });
      saveThreads(threads);
      form.reset();
      renderThreads();

      if (feedbackEl) {
        feedbackEl.textContent = "問題已張貼至右側詢問框，可點擊「回覆此問題」進行回覆或補充。";
      }
    });

    renderThreads();
  }

  /**
   * 5. 預約頁：詢價表單驗證、摘要預覽與 Email 寄送連結
   */
  function initInquiryForm() {
    const form = document.querySelector("[data-inquiry-form]");
    const feedback = document.querySelector("[data-inquiry-feedback]");
    const summaryList = document.querySelector("[data-inquiry-summary]");
    const mailtoLink = document.querySelector("[data-inquiry-mailto]");
    const copySummaryBtn = document.querySelector("[data-inquiry-copy]");

    if (!form) {
      return;
    }

    let latestSummaryText = "";

    function setFieldError(field, message) {
      const errorEl = form.querySelector('[data-error-for="' + field.id + '"]');
      if (errorEl) {
        errorEl.textContent = message;
      }
      field.classList.toggle("is-invalid", Boolean(message));
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const fieldsToValidate = form.querySelectorAll("[required]");
      let firstInvalid = null;

      fieldsToValidate.forEach(function (field) {
        let message = "";
        if (field.type === "checkbox") {
          if (!field.checked) {
            message = "請先勾選確認已閱讀相關須知。";
          }
        } else {
          const val = field.value.trim();
          if (!val) {
            const label = field.getAttribute("data-field-label") || "此欄位";
            message = "請填寫" + label + "。";
          } else if (field.type === "email" && !isValidEmail(val)) {
            message = "請輸入正確的 Email 格式。";
          }
        }

        setFieldError(field, message);
        if (message && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const usages = Array.prototype.slice
        .call(form.querySelectorAll('input[name="usage"]:checked'))
        .map(function (el) {
          return el.value;
        });

      const rawFormatChecked = form.querySelector('input[name="rawRequest"]:checked');

      const summaryRows = [
        ["姓名 / 單位", form.querySelector("#client-name").value.trim()],
        ["Email", form.querySelector("#client-email").value.trim()],
        ["聯絡電話", form.querySelector("#client-phone").value.trim() || "未填寫"],
        ["LINE / IG", form.querySelector("#client-social").value.trim() || "未填寫"],
        ["偏好聯繫方式", form.querySelector("#preferred-contact").value],
        ["委託類型", form.querySelector("#project-type").value],
        ["預計拍攝日期", form.querySelector("#shoot-date").value || "尚未確定"],
        ["拍攝時長", form.querySelector("#shoot-duration").value],
        ["拍攝地點 / 縣市", form.querySelector("#shoot-location").value.trim()],
        ["場地類型", form.querySelector("#venue-type").value],
        ["人數 / 規模", form.querySelector("#shoot-scale").value.trim() || "未填寫"],
        ["預算區間", form.querySelector("#budget-range").value],
        ["交件方式", "雲端連結交付高解析 JPG" + (rawFormatChecked ? "（另欲詢問原檔/其他格式）" : "")],
        ["急件需求", form.querySelector("#rush-delivery").value],
        ["期望交件日期", form.querySelector("#delivery-date").value || "依約定天數"],
        ["預期用途", usages.length ? usages.join("、") : "未指定"],
        ["風格參考連結", form.querySelector("#reference-url").value.trim() || "未填寫"],
        ["詳細需求 / 備註", form.querySelector("#project-notes").value.trim() || "無"]
      ];

      if (summaryList) {
        summaryList.textContent = "";
        summaryRows.forEach(function (pair) {
          const dt = document.createElement("dt");
          dt.textContent = pair[0];
          const dd = document.createElement("dd");
          dd.textContent = pair[1];
          summaryList.appendChild(dt);
          summaryList.appendChild(dd);
        });
      }

      latestSummaryText =
        "【KT.jpg 攝影詢價單】\n" +
        summaryRows
          .map(function (pair) {
            return pair[0] + "：" + pair[1];
          })
          .join("\n");

      if (mailtoLink) {
        const subject =
          "攝影詢價 — " +
          form.querySelector("#project-type").value +
          "（" +
          form.querySelector("#client-name").value.trim() +
          "）";
        mailtoLink.setAttribute(
          "href",
          "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            encodeURIComponent(CONTACT_EMAIL) +
            "&su=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(latestSummaryText)
        );
      }

      if (feedback) {
        feedback.hidden = false;
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      form.reset();
    });

    if (copySummaryBtn) {
      copySummaryBtn.addEventListener("click", function () {
        if (!latestSummaryText) {
          return;
        }
        const original = copySummaryBtn.textContent.trim();
        function showDone() {
          copySummaryBtn.textContent = "已複製摘要";
          window.setTimeout(function () {
            copySummaryBtn.textContent = original;
          }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latestSummaryText).then(showDone).catch(function () {
            fallbackCopyText(latestSummaryText);
            showDone();
          });
        } else {
          fallbackCopyText(latestSummaryText);
          showDone();
        }
      });
    }
  }

  function initMicroInteractions() {
    document.documentElement.setAttribute("data-js-ready", "true");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNavigation();
    initPortfolioFilter();
    initCopyButtons();
    initQaBoard();
    initInquiryForm();
    initMicroInteractions();
  });
})();
