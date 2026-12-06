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
  const allChipId = "all";
  const fallbackIndustryId = "etc";
  const tagSeparator = " · ";
  const industryIds = industries.map((industry) => industry.id);

  const referenceGrid = section.querySelector(".reference-grid");
  const resultsEmpty = section.querySelector("[data-results-empty]");
  const sliderTracks = section.querySelectorAll("[data-slider] .slider-track");

  // 업종 값이 비었거나 목록에 없는 카드는 "기타"로 취급한다.
  const industryOf = (card) => {
    const value = (card.getAttribute("data-industry") || "").trim();
    return industryIds.includes(value) ? value : fallbackIndustryId;
  };

  const cards = Array.from(section.querySelectorAll(".reference-card, .result-card")).map((element) => ({
    element,
    industryId: industryOf(element),
    isReference: element.classList.contains("reference-card"),
  }));
  // 한 번에 한 업종만 선택된다. null이면 "전체"다.
  let selectedId = null;
  const chips = [];

  const createChip = (id, label, count) => {
    const chip = document.createElement("button");
    chip.className = "industry-chip";
    chip.type = "button";
    chip.setAttribute("data-industry-chip", id);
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

  // 여러 값이 든 예전 링크는 칩 순서로 가장 앞의 업종 하나로 연다. 없으면 null("전체")이다.
  const readSelectionFromAddress = () => {
    const raw = new URLSearchParams(window.location.search).get("industry") || "";
    const requestedIds = raw.split(",").map((value) => value.trim().toLowerCase());
    return industryIds.find((id) => requestedIds.includes(id)) || null;
  };

  // 다른 주소 값과 # 뒤 표기는 그대로 두고 industry 값만 바꾼다.
  const writeSelectionToAddress = () => {
    const queryParts = window.location.search
      .slice(1)
      .split("&")
      .filter((part) => part && part.split("=")[0] !== "industry");
    if (selectedId !== null) queryParts.push("industry=" + selectedId);

    const query = queryParts.length > 0 ? "?" + queryParts.join("&") : "";
    try {
      history.replaceState(history.state, "", window.location.pathname + query + window.location.hash);
    } catch (error) {
      console.warn("업종 선택을 주소에 남기지 못했습니다. 필터는 계속 동작합니다.", error);
    }
  };

  const render = () => {
    const isAll = selectedId === null;
    let visibleCount = 0;
    let visibleReferenceCount = 0;
    let visibleResultCount = 0;

    chips.forEach((chip) => {
      const id = chip.getAttribute("data-industry-chip");
      const isPressed = id === allChipId ? isAll : id === selectedId;
      chip.setAttribute("aria-pressed", String(isPressed));
    });

    cards.forEach((card) => {
      const isVisible = isAll || card.industryId === selectedId;
      card.element.hidden = !isVisible;
      if (!isVisible) return;
      visibleCount += 1;
      if (card.isReference) visibleReferenceCount += 1;
      else visibleResultCount += 1;
    });

    if (referenceGrid) referenceGrid.hidden = visibleReferenceCount === 0;
    if (resultsEmpty) resultsEmpty.hidden = visibleResultCount > 0;
    countLine.textContent = isAll
      ? `전체 ${cards.length}개 사례`
      : `${cards.length}개 중 ${visibleCount}개 사례`;

    // 숨겼다 다시 보인 슬라이더의 버튼·점 표시를 실제 위치에 맞춘다.
    sliderTracks.forEach((track) => track.dispatchEvent(new Event("scroll")));
  };

  // "전체"나 이미 선택된 업종을 누르면 "전체"로, 그 밖에는 누른 업종 하나로 바꾼다.
  const selectIndustry = (id) => {
    const nextId = id === allChipId || id === selectedId ? null : id;
    if (nextId === selectedId) return;
    selectedId = nextId;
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
    const chip = createChip(definition.id, definition.label, definition.count);
    chip.addEventListener("click", () => selectIndustry(definition.id));
    chipGroup.append(chip);
    chips.push(chip);
  });

  cards.forEach(labelTag);

  const initialId = readSelectionFromAddress();
  selectedId = initialId;
  render();
  filter.hidden = false;

  // 업종이 선택된 링크로 열면 레퍼런스 섹션에서 시작한다(# 이동이 있으면 그쪽을 따른다).
  if (initialId !== null && !window.location.hash) {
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
