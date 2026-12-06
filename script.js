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

document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector(".slider-track");
  const prev = slider.querySelector(".slider-prev");
  const next = slider.querySelector(".slider-next");
  const dots = slider.querySelectorAll(".slider-dots span");
  if (!track || !prev || !next) return;

  const slideCount = track.children.length;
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
