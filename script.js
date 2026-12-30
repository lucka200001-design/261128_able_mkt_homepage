const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");

currentYear.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

// 주소의 member 값(?member=1, ?member=2)에 맞는 사람의 소개를 보여 준다.
// 값이 없거나 목록에 없으면 기본 "대표 소개"를 그대로 둔다.
document.querySelectorAll("#representative").forEach((section) => {
  const title = section.querySelector("#representative-title");
  const eyebrow = section.querySelector(".eyebrow");
  const profiles = Array.from(section.querySelectorAll("[data-member]"));
  const requestedId = new URLSearchParams(window.location.search).get("member");
  const selected = profiles.find((profile) => profile.getAttribute("data-member") === requestedId);
  if (!title || !eyebrow || !selected) return;

  profiles.forEach((profile) => {
    profile.hidden = profile !== selected;
  });
  eyebrow.textContent = "PROFILE";
  title.textContent = selected.getAttribute("data-member-name") + " 소개";
});

// 광고주 상호는 기본으로 가리고, 주소에 view=1이 있을 때만 보여 준다.
// data-open-text/alt/label은 공개용 글이고, <template data-open-only>는 공개할 때만 넣는 내용이다.
const isNameOpen = new URLSearchParams(window.location.search).get("view") === "1";
// 슬라이더가 이미지 수를 셀 때 섞이지 않게 template은 어느 쪽이든 문서에서 뺀다.
document.querySelectorAll("template[data-open-only]").forEach((template) => {
  if (isNameOpen) template.before(document.importNode(template.content, true));
  template.remove();
});
if (isNameOpen) {
  document.querySelectorAll("[data-open-text]").forEach((element) => {
    element.textContent = element.getAttribute("data-open-text");
  });
  document.querySelectorAll("[data-open-label]").forEach((element) => {
    element.setAttribute("aria-label", element.getAttribute("data-open-label"));
  });
  document.querySelectorAll("[data-open-alt]").forEach((element) => {
    element.alt = element.getAttribute("data-open-alt");
  });
}

document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector(".slider-track");
  const prev = slider.querySelector(".slider-prev");
  const next = slider.querySelector(".slider-next");
  const dots = slider.querySelectorAll(".slider-dots span");
  if (!track || !prev || !next) return;

  const slideCount = track.children.length;
  // 한 장뿐이면 넘길 이미지가 없어 이전/다음 버튼을 감춘다.
  prev.hidden = slideCount < 2;
  next.hidden = slideCount < 2;
  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);

  const update = () => {
    const index = currentIndex();
    prev.disabled = index <= 0;
    next.disabled = index >= slideCount - 1;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
  };

  const goTo = (index) => {
    track.scrollTo({ left: index * track.clientWidth });
  };

  prev.addEventListener("click", () => goTo(currentIndex() - 1));
  next.addEventListener("click", () => goTo(currentIndex() + 1));
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goTo(currentIndex() - 1);
    if (event.key === "ArrowRight") goTo(currentIndex() + 1);
  });
  update();
});

// 레퍼런스 이미지를 누르면 화면 가득 확대해 보여 준다. 같은 카드의 이미지는 이전/다음으로 넘겨 본다.
const lightboxImages = Array.from(document.querySelectorAll(".reference-art img"));
if (lightboxImages.length > 0) {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "이미지 크게 보기");

  const createButton = (className, label, text) => {
    const button = document.createElement("button");
    button.className = "lightbox-btn " + className;
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.textContent = text;
    return button;
  };

  const image = document.createElement("img");
  image.className = "lightbox-image";
  const closeButton = createButton("lightbox-close", "닫기", "×");
  const prevButton = createButton("lightbox-prev", "이전 이미지", "‹");
  const nextButton = createButton("lightbox-next", "다음 이미지", "›");
  const count = document.createElement("p");
  count.className = "lightbox-count";
  count.setAttribute("aria-live", "polite");

  lightbox.append(image, closeButton, prevButton, nextButton, count);
  document.body.append(lightbox);

  let gallery = [];
  let galleryIndex = 0;
  let returnFocus = null;

  const show = (index) => {
    galleryIndex = (index + gallery.length) % gallery.length;
    const source = gallery[galleryIndex];
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    const hasMany = gallery.length > 1;
    prevButton.hidden = !hasMany;
    nextButton.hidden = !hasMany;
    count.hidden = !hasMany;
    count.textContent = `${galleryIndex + 1} / ${gallery.length}`;
  };

  const open = (source) => {
    const art = source.closest(".reference-art");
    gallery = Array.from(art.querySelectorAll("img"));
    returnFocus = document.activeElement;
    show(gallery.indexOf(source));
    lightbox.hidden = false;
    document.body.classList.add("is-lightbox-open");
    closeButton.focus();
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove("is-lightbox-open");
    image.removeAttribute("src");
    if (returnFocus) returnFocus.focus();
  };

  closeButton.addEventListener("click", close);
  prevButton.addEventListener("click", () => show(galleryIndex - 1));
  nextButton.addEventListener("click", () => show(galleryIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft" && gallery.length > 1) show(galleryIndex - 1);
    if (event.key === "ArrowRight" && gallery.length > 1) show(galleryIndex + 1);
    // 창이 열린 동안 키보드 초점이 창 밖으로 나가지 않게 한다.
    if (event.key === "Tab") {
      const focusable = [closeButton, prevButton, nextButton].filter((button) => !button.hidden);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  lightboxImages.forEach((source) => {
    source.addEventListener("click", () => open(source));
    // 슬라이더 밖 이미지는 키보드로도 열 수 있게 한다. 슬라이더는 트랙에서 Enter로 연다.
    if (!source.closest(".slider-track")) {
      source.tabIndex = 0;
      source.setAttribute("role", "button");
      source.setAttribute("aria-label", source.alt + " (크게 보기)");
      source.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open(source);
        }
      });
    }
  });

  document.querySelectorAll(".reference-art .slider-track").forEach((track) => {
    track.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const index = Math.round(track.scrollLeft / track.clientWidth);
      const source = track.querySelectorAll("img")[index];
      if (source) open(source);
    });
  });
}

document.querySelectorAll("[data-industry-filter]").forEach((filter) => {
  const chipGroup = filter.querySelector("[data-industry-chips]");
  // 매체 칩 자리가 없으면 매체 칩 없이 업종 필터만 동작한다.
  const mediaChipGroup = filter.querySelector("[data-media-chips]");
  const countLine = filter.querySelector("[data-industry-count]");
  const section = filter.closest("section");
  if (!chipGroup || !countLine || !section) return;

  // 큰 업종의 식별자·이름·순서는 여기 한 곳에서만 정한다.
  // 식별자는 공유된 주소(?industry=...)에 쓰이므로 바꾸지 않는다.
  const industries = [
    { id: "vehicle", label: "차량·렌트" },
    { id: "shopping", label: "식품·쇼핑" },
    { id: "living", label: "청소·생활 서비스" },
    { id: "health", label: "의료·뷰티·건강" },
    { id: "restaurant", label: "음식점" },
    { id: "law", label: "법률" },
    { id: "education", label: "교육" },
    { id: "insurance", label: "보험" },
    { id: "marketing", label: "마케팅·광고" },
    { id: "leisure", label: "숙박·레저" },
    { id: "etc", label: "기타" },
  ];
  // 매체의 식별자·이름·순서는 여기 한 곳에서만 정한다.
  // 식별자는 공유된 주소(?media=...)에 쓰이므로 바꾸지 않는다.
  const medias = [
    { id: "naver", label: "네이버" },
    { id: "daangn", label: "당근" },
    { id: "meta", label: "메타" },
    { id: "kakao", label: "카카오" },
  ];
  const allChipId = "all";
  const fallbackIndustryId = "etc";
  const tagSeparator = " · ";
  const industryIds = industries.map((industry) => industry.id);
  const mediaIds = medias.map((media) => media.id);

  const referenceGrid = section.querySelector(".reference-grid");
  const referenceEmpty = section.querySelector("[data-reference-empty]");
  const sliderTracks = section.querySelectorAll("[data-slider] .slider-track");

  // 업종 값이 비었거나 목록에 없는 카드는 "기타"로 취급한다.
  const industryOf = (card) => {
    const value = (card.getAttribute("data-industry") || "").trim();
    return industryIds.includes(value) ? value : fallbackIndustryId;
  };

  // 매체 값이 비었거나 목록에 없는 카드는 매체 "전체"에서만 보인다.
  const mediaOf = (card) => {
    const value = (card.getAttribute("data-media") || "").trim();
    return mediaIds.includes(value) ? value : null;
  };

  const cards = Array.from(section.querySelectorAll(".reference-card, .result-card")).map((element) => ({
    element,
    mediaId: mediaOf(element),
    industryId: industryOf(element),
  }));
  // 매체와 업종은 각각 한 번에 하나만 선택된다. null이면 "전체"다.
  let selectedMediaId = null;
  let selectedIndustryId = null;
  const mediaChips = [];
  const industryChips = [];

  // attributeName은 칩이 속한 묶음을 가리킨다(data-media-chip / data-industry-chip).
  const createChip = (attributeName, id, label, count) => {
    const chip = document.createElement("button");
    chip.className = "industry-chip";
    chip.type = "button";
    chip.setAttribute(attributeName, id);
    chip.setAttribute("aria-pressed", "false");

    const check = document.createElement("span");
    check.className = "industry-chip-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";

    const name = document.createElement("span");
    name.className = "industry-chip-label";
    name.textContent = label;

    const total = document.createElement("span");
    total.className = "industry-chip-count";
    total.textContent = String(count);

    chip.append(check, name, total);
    return chip;
  };

  // 태그 앞에 큰 업종 이름을 붙인다. 같은 낱말이 두 번 보이지 않게 겹치는 앞부분은 뺀다.
  const labelTag = (card) => {
    const tag = card.element.querySelector(".result-tag, .reference-tag");
    if (!tag) return;

    const label = industries.find((industry) => industry.id === card.industryId).label;
    const detail = tag.textContent.trim();
    let rest = tagSeparator + detail;
    if (detail.replace(/\s+/g, "").replace(/\//g, "·") === label) {
      rest = "";
    } else if (detail.startsWith(label) && /^[\s·]/.test(detail.slice(label.length))) {
      // 세부 표현이 큰 업종 이름으로 시작하면 그 낱말을 그대로 큰 업종 표시로 쓴다.
      rest = detail.slice(label.length);
    }

    const industryName = document.createElement("span");
    industryName.className = "tag-industry";
    industryName.textContent = label;
    tag.textContent = "";
    tag.append(industryName);
    if (rest) tag.append(rest);
  };

  // 주소의 media, industry 값을 같은 규칙으로 읽는다.
  // 여러 값이 든 링크는 칩 순서로 가장 앞의 하나로 연다. 없으면 null("전체")이다.
  const readSelectionFromAddress = (name, ids) => {
    const raw = new URLSearchParams(window.location.search).get(name) || "";
    const requestedIds = raw.split(",").map((value) => value.trim().toLowerCase());
    return ids.find((id) => requestedIds.includes(id)) || null;
  };

  // 다른 주소 값과 # 뒤 표기는 그대로 두고 media, industry 값만 바꾼다.
  const writeSelectionToAddress = () => {
    const queryParts = window.location.search
      .slice(1)
      .split("&")
      .filter((part) => part && !["media", "industry"].includes(part.split("=")[0]));
    if (selectedMediaId !== null) queryParts.push("media=" + selectedMediaId);
    if (selectedIndustryId !== null) queryParts.push("industry=" + selectedIndustryId);

    const query = queryParts.length > 0 ? "?" + queryParts.join("&") : "";
    try {
      history.replaceState(history.state, "", window.location.pathname + query + window.location.hash);
    } catch (error) {
      console.warn("매체·업종 선택을 주소에 남기지 못했습니다. 필터는 계속 동작합니다.", error);
    }
  };

  // 칩 묶음 하나의 눌림 표시를 그 묶음의 선택 값에 맞춘다.
  const pressChips = (groupChips, attributeName, selectedId) => {
    groupChips.forEach((chip) => {
      const id = chip.getAttribute(attributeName);
      const isPressed = id === allChipId ? selectedId === null : id === selectedId;
      chip.setAttribute("aria-pressed", String(isPressed));
    });
  };

  const render = () => {
    const isAll = selectedMediaId === null && selectedIndustryId === null;
    let visibleCount = 0;

    pressChips(mediaChips, "data-media-chip", selectedMediaId);
    pressChips(industryChips, "data-industry-chip", selectedIndustryId);

    // 매체와 업종 조건에 모두 맞는 카드만 보인다.
    cards.forEach((card) => {
      const isVisible = (selectedMediaId === null || card.mediaId === selectedMediaId)
        && (selectedIndustryId === null || card.industryId === selectedIndustryId);
      card.element.hidden = !isVisible;
      if (!isVisible) return;
      visibleCount += 1;
    });

    if (referenceGrid) referenceGrid.hidden = visibleCount === 0;
    if (referenceEmpty) referenceEmpty.hidden = visibleCount > 0;
    countLine.textContent = isAll
      ? `전체 ${cards.length}개 사례`
      : `${cards.length}개 중 ${visibleCount}개 사례`;

    // 숨겼다 다시 보인 슬라이더의 버튼·점 표시를 실제 위치에 맞춘다.
    sliderTracks.forEach((track) => track.dispatchEvent(new Event("scroll")));
  };

  // "전체"나 이미 선택된 업종을 누르면 "전체"로, 그 밖에는 누른 업종 하나로 바꾼다.
  const selectIndustry = (id) => {
    const nextId = id === allChipId || id === selectedIndustryId ? null : id;
    if (nextId === selectedIndustryId) return;
    selectedIndustryId = nextId;
    render();
    writeSelectionToAddress();
  };

  // 매체도 같은 규칙이다. 업종 선택은 그대로 둔다.
  const selectMedia = (id) => {
    const nextId = id === allChipId || id === selectedMediaId ? null : id;
    if (nextId === selectedMediaId) return;
    selectedMediaId = nextId;
    render();
    writeSelectionToAddress();
  };

  const scrollToSection = () => {
    section.scrollIntoView({ behavior: "instant", block: "start" });
  };

  const chipDefinitions = [{ id: allChipId, label: "전체", count: cards.length }].concat(
    industries.map((industry) => ({
      id: industry.id,
      label: industry.label,
      count: cards.filter((card) => card.industryId === industry.id).length,
    }))
  );
  chipDefinitions.forEach((definition) => {
    const chip = createChip("data-industry-chip", definition.id, definition.label, definition.count);
    chip.addEventListener("click", () => selectIndustry(definition.id));
    chipGroup.append(chip);
    industryChips.push(chip);
  });

  // 매체 칩의 수는 업종 선택과 상관없이 전체 카드 기준이다.
  if (mediaChipGroup) {
    const mediaChipDefinitions = [{ id: allChipId, label: "전체", count: cards.length }].concat(
      medias.map((media) => ({
        id: media.id,
        label: media.label,
        count: cards.filter((card) => card.mediaId === media.id).length,
      }))
    );
    mediaChipDefinitions.forEach((definition) => {
      const chip = createChip("data-media-chip", definition.id, definition.label, definition.count);
      chip.addEventListener("click", () => selectMedia(definition.id));
      mediaChipGroup.append(chip);
      mediaChips.push(chip);
    });
  }

  cards.forEach(labelTag);

  // 매체 칩이 없는 화면에서는 주소의 media 값을 적용하지 않는다.
  selectedMediaId = mediaChipGroup ? readSelectionFromAddress("media", mediaIds) : null;
  selectedIndustryId = readSelectionFromAddress("industry", industryIds);
  render();
  filter.hidden = false;

  // 매체나 업종이 선택된 링크로 열면 레퍼런스 섹션에서 시작한다(# 이동이 있으면 그쪽을 따른다).
  if ((selectedMediaId !== null || selectedIndustryId !== null) && !window.location.hash) {
    let hasVisitorMoved = false;
    ["wheel", "touchstart", "keydown"].forEach((type) => {
      window.addEventListener(type, () => { hasVisitorMoved = true; }, { passive: true, once: true });
    });

    scrollToSection();
    // 이미지가 늦게 불러와져 위치가 밀릴 수 있어 load 때 한 번 더 맞춘다.
    window.addEventListener("load", () => {
      if (!hasVisitorMoved) scrollToSection();
    }, { once: true });
  }
});
