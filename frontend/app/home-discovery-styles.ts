export const homeDiscoveryStyles = `
.tx2-home-page { background: radial-gradient(circle at 22% 0%, rgba(255,255,255,.98) 0 24%, transparent 42%), linear-gradient(180deg, #fbfaf6 0%, #f6f3ec 100%); }
.tx2-home-page .public-header { padding-top: 18px; padding-bottom: 18px; }
.tx2-hero-section { display: grid; grid-template-columns: minmax(0, .86fr) minmax(340px, 1fr); gap: 42px; align-items: center; padding: 30px 0 12px; }
.tx2-hero-copy h1 { margin: 0; max-width: 540px; color: var(--forest); font-size: clamp(44px, 5.1vw, 64px); line-height: 1.06; font-weight: 950; letter-spacing: 0; }
.tx2-hero-kicker { display: inline-flex; margin-bottom: 14px; border-radius: 999px; background: #e7f2eb; color: var(--forest); padding: 8px 12px; font-size: 12px; font-weight: 900; }
.tx2-hero-copy p { margin: 20px 0 26px; max-width: 480px; color: var(--muted); font-size: 18px; line-height: 1.72; }
.tx2-hero-actions, .tx2-section-header, .tx2-section-header a, .tx2-empty-card a, .tx2-final-cta { display: flex; align-items: center; }
.tx2-hero-actions { gap: 12px; flex-wrap: wrap; }
.tx2-hero-media { position: relative; min-height: 270px; max-height: 290px; overflow: hidden; border-radius: 24px; background: linear-gradient(180deg, #e5f1ef, #0f4f38); box-shadow: 0 24px 60px rgba(23,35,31,.12); }
.tx2-hero-media img { width: 100%; height: 100%; min-height: 270px; max-height: 290px; object-fit: cover; }
.tx2-hero-media:after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,.02), rgba(10,49,35,.38)); }
.tx2-hero-media span { position: absolute; z-index: 1; left: 24px; bottom: 22px; color: white; font-size: 12px; font-weight: 850; }
.tx2-actions-section { display: grid; grid-template-columns: 1fr; gap: 18px; margin-top: 18px; padding: 22px; border-radius: 24px; background: rgba(255,255,255,.72); box-shadow: 0 20px 54px rgba(23,35,31,.08); }
.tx2-journey-intro { display: flex; align-items: end; justify-content: space-between; gap: 24px; }
.tx2-journey-intro p, .tx2-section-header p, .tx2-map-copy p { margin: 0 0 8px; color: #c66f39; font-size: 12px; font-weight: 900; }
.tx2-journey-intro h2 { margin: 0; max-width: 620px; color: var(--forest); font-size: clamp(24px, 2.8vw, 34px); line-height: 1.18; letter-spacing: 0; }
.tx2-journey-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.tx2-journey-card, .tx2-today-card, .tx2-route-feature-card, .tx2-weekend-card, .tx2-place-mini-card { overflow: hidden; border: 1px solid var(--line); background: #fffefa; transition: transform .18s ease, box-shadow .18s ease; }
.tx2-journey-card:hover, .tx2-today-card:hover, .tx2-route-feature-card:hover, .tx2-weekend-card:hover, .tx2-place-mini-card:hover { transform: translateY(-2px); box-shadow: 0 18px 38px rgba(23,35,31,.10); }
.tx2-journey-card { position: relative; display: flex; min-height: 210px; flex-direction: column; border-radius: 18px; padding: 18px; }
.tx2-journey-card span { color: rgba(22,95,67,.5); font-size: 12px; font-weight: 950; letter-spacing: .04em; }
.tx2-journey-card i, .tx2-today-card span { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 13px; background: #e7f2eb; color: var(--forest); font-style: normal; }
.tx2-journey-card i { margin-top: 18px; }
.tx2-journey-card h3, .tx2-today-card h3, .tx2-weekend-card h3, .tx2-place-mini-card h3 { margin: 0; color: var(--slate); line-height: 1.24; }
.tx2-journey-card h3 { margin-top: 18px; font-size: 18px; }
.tx2-journey-card p, .tx2-today-card p { margin: 8px 0 0; color: var(--muted); font-size: 13px; line-height: 1.55; }
.tx2-journey-card b, .tx2-today-card b { display: inline-flex; align-items: center; gap: 7px; margin-top: auto; color: var(--forest); font-size: 13px; font-weight: 900; }
.tx2-section { padding-top: 46px; }
.tx2-section-header { justify-content: space-between; gap: 24px; margin-bottom: 18px; }
.tx2-section-header h2 { margin: 0; color: var(--forest); font-size: clamp(26px, 3.1vw, 36px); line-height: 1.18; letter-spacing: 0; }
.tx2-section-header span { display: block; margin-top: 8px; color: var(--muted); line-height: 1.6; }
.tx2-section-header a { gap: 8px; color: var(--forest); font-size: 14px; font-weight: 900; white-space: nowrap; }
.tx2-today-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.tx2-today-card { display: grid; grid-template-rows: 132px 1fr; border-radius: 16px; }
.tx2-today-card img { width: 100%; height: 132px; object-fit: cover; }
.tx2-today-card div { display: flex; min-height: 205px; flex-direction: column; padding: 18px; }
.tx2-today-card h3 { margin-top: 14px; font-size: 19px; }
.tx2-featured-routes-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.tx2-route-feature-card { position: relative; min-height: 210px; border-radius: 16px; color: white; }
.tx2-route-feature-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.tx2-route-feature-card:after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,49,35,.04) 10%, rgba(10,49,35,.86) 100%); }
.tx2-route-feature-card div { position: absolute; z-index: 1; left: 18px; right: 18px; bottom: 16px; }
.tx2-route-feature-card h3 { margin: 0; color: white; font-size: 20px; line-height: 1.24; }
.tx2-route-feature-card p { margin: 7px 0 8px; color: rgba(255,255,255,.86); font-size: 13px; line-height: 1.45; }
.tx2-route-feature-card span { color: rgba(255,255,255,.9); font-size: 12px; font-weight: 850; }
.tx2-map-section { position: relative; display: grid; grid-template-columns: minmax(0, .78fr) minmax(360px, 1.22fr); gap: 32px; align-items: stretch; margin-top: 36px; padding: 34px; border: 1px solid rgba(223,229,223,.82); border-radius: 24px; background: linear-gradient(135deg, #fffefa 0%, #eef5ec 100%); overflow: hidden; }
.tx2-map-copy { display: flex; min-width: 0; flex-direction: column; justify-content: center; }
.tx2-map-copy h2 { margin: 0; color: var(--forest); font-size: clamp(28px, 3.5vw, 40px); line-height: 1.14; }
.tx2-map-copy span { display: block; margin: 14px 0 0; color: var(--muted); line-height: 1.7; }
.tx2-map-data-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 16px; }
.tx2-map-data-chips span { margin: 0; border: 1px solid rgba(22,95,67,.14); border-radius: 999px; background: rgba(255,255,255,.82); color: var(--forest); padding: 8px 11px; font-size: 12px; font-weight: 900; line-height: 1; }
.tx2-map-flow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.tx2-map-flow span { display: inline-flex; align-items: center; gap: 7px; border-radius: 999px; background: rgba(22,95,67,.08); color: var(--forest); padding: 7px 10px; font-size: 12px; font-weight: 900; }
.tx2-map-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.tx2-thailand-map { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(170px, .72fr); gap: 16px; min-height: 420px; border-radius: 24px; background: radial-gradient(circle at 20% 20%, rgba(255,255,255,.92), transparent 28%), linear-gradient(145deg, #eaf4ed 0%, #d9e9df 54%, #f7f2e7 100%); padding: 22px; overflow: hidden; box-shadow: inset 0 0 0 1px rgba(22,95,67,.08); }
.tx2-map-canvas { position: relative; min-height: 366px; border-radius: 22px; background: radial-gradient(circle at 42% 18%, rgba(255,255,255,.86), transparent 20%), radial-gradient(circle at 58% 72%, rgba(255,255,255,.6), transparent 24%), rgba(255,255,255,.34); overflow: hidden; }
.tx2-map-canvas:before { content: "ประเทศไทย"; position: absolute; left: 18px; top: 16px; z-index: 4; border-radius: 999px; background: rgba(255,255,255,.82); color: var(--forest); padding: 7px 10px; font-size: 12px; font-weight: 950; }
.tx2-map-canvas:after { content: ""; position: absolute; inset: 18px; border: 1px dashed rgba(22,95,67,.13); border-radius: 20px; pointer-events: none; }
.tx2-thailand-inline-map { position: absolute; left: 50%; top: 50%; width: min(72%, 280px); height: 92%; transform: translate(-50%, -50%); filter: drop-shadow(0 18px 28px rgba(22,95,67,.16)); }
.tx2-thailand-inline-map .tx2-province-path { fill: #a9c4ad; stroke: #fffaf0; stroke-width: 1.35; stroke-linejoin: round; cursor: pointer; transition: fill .18s ease, opacity .18s ease, stroke .18s ease, filter .18s ease; }
.tx2-thailand-inline-map .tx2-province-path[data-featured="true"] { fill: #6f946f; }
.tx2-thailand-inline-map .tx2-province-path:hover, .tx2-thailand-inline-map .tx2-province-path:focus { fill: var(--forest); stroke: #fffaf0; filter: brightness(1.04); outline: none; }
.tx2-thailand-inline-map .tx2-province-path.is-selected { fill: #3f7f59; stroke: #f0c46e; stroke-width: 2.3; }
.tx2-map-selected-province { position: absolute; left: 18px; bottom: 16px; z-index: 7; border: 1px solid rgba(22,95,67,.14); border-radius: 999px; background: rgba(255,254,250,.88); color: var(--forest); padding: 7px 10px; font-size: 12px; font-weight: 900; box-shadow: 0 10px 22px rgba(23,35,31,.08); }
.tx2-map-label { position: absolute; z-index: 5; border: 1px solid rgba(22,95,67,.14); border-radius: 999px; background: rgba(255,254,250,.74); color: var(--forest); padding: 6px 9px; font-size: 11px; font-weight: 950; white-space: nowrap; pointer-events: none; box-shadow: 0 10px 22px rgba(23,35,31,.06); }
.tx2-map-label.label-north { left: 17%; top: 20%; }
.tx2-map-label.label-central { left: 14%; top: 48%; }
.tx2-map-label.label-northeast { right: 8%; top: 30%; }
.tx2-map-label.label-east { right: 12%; top: 58%; }
.tx2-map-label.label-south { left: 47%; bottom: 12%; }
.tx2-map-dot { position: absolute; z-index: 6; width: 13px; height: 13px; border: 3px solid #fffefa; border-radius: 999px; background: var(--forest); box-shadow: 0 8px 18px rgba(22,95,67,.22); }
.tx2-map-dot.dot-chiang-mai { left: 47%; top: 23%; } .tx2-map-dot.dot-bangkok { left: 49%; top: 55%; } .tx2-map-dot.dot-phuket { left: 54%; bottom: 11%; }
.tx2-region-cluster, .tx2-province-cluster, .tx2-map-planner-card { position: relative; z-index: 5; }
.tx2-region-cluster { display: grid; gap: 8px; align-content: start; }
.tx2-region-pill { display: inline-flex; align-items: center; justify-content: space-between; border: 1px solid rgba(22,95,67,.18); border-radius: 999px; background: rgba(255,255,255,.78); color: var(--forest); padding: 8px 11px; font-size: 12px; font-weight: 900; }
.tx2-region-pill:after { content: "→"; opacity: .58; }
.tx2-province-cluster { grid-column: 1 / 2; display: flex; flex-wrap: wrap; gap: 8px; align-self: end; }
.tx2-province-cluster a { border: 1px solid rgba(22,95,67,.14); border-radius: 999px; background: rgba(255,255,255,.82); color: var(--slate); padding: 7px 10px; font-size: 12px; font-weight: 850; }
.tx2-map-planner-card { grid-column: 2 / 3; align-self: end; border: 1px solid rgba(22,95,67,.12); border-radius: 18px; background: linear-gradient(180deg, rgba(255,254,250,.92), rgba(245,249,243,.86)); padding: 16px; box-shadow: 0 18px 36px rgba(23,35,31,.08); }
.tx2-map-planner-card span { color: #c66f39; font-size: 11px; font-weight: 950; }
.tx2-map-planner-card b { display: block; margin: 6px 0 8px; color: var(--forest); line-height: 1.35; }
.tx2-map-planner-card p { margin: 0 0 12px; color: var(--muted); font-size: 12px; line-height: 1.55; }
.tx2-map-preview-details { display: grid; gap: 7px; margin-bottom: 12px; }
.tx2-map-preview-details small { display: grid; gap: 2px; border-radius: 12px; background: rgba(231,242,235,.72); color: var(--slate); padding: 9px 10px; font-size: 12px; line-height: 1.35; }
.tx2-map-preview-details strong { color: var(--forest); font-size: 10px; font-weight: 950; text-transform: uppercase; letter-spacing: .02em; }
.tx2-map-style-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 12px; }
.tx2-map-style-chips em { border: 1px solid rgba(22,95,67,.14); border-radius: 999px; background: rgba(255,254,250,.82); color: var(--forest); padding: 6px 8px; font-size: 11px; font-style: normal; font-weight: 900; }
.tx2-map-preview-stats { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 12px; }
.tx2-map-preview-stats small { border-radius: 999px; background: #e7f2eb; color: var(--forest); padding: 6px 8px; font-size: 11px; font-weight: 900; }
.tx2-map-planner-card a { display: inline-flex; align-items: center; gap: 7px; color: var(--forest); font-size: 13px; font-weight: 900; }
.tx2-weekend-strip, .tx2-nature-list { display: grid; gap: 14px; }
.tx2-weekend-strip { grid-template-columns: repeat(6, minmax(0, 1fr)); }
.tx2-weekend-card, .tx2-place-mini-card { border-radius: 14px; }
.tx2-weekend-card img, .tx2-place-mini-card img { width: 100%; object-fit: cover; }
.tx2-weekend-card img { height: 118px; }
.tx2-weekend-card div, .tx2-place-mini-card div { padding: 12px; }
.tx2-weekend-card h3, .tx2-place-mini-card h3 { font-size: 14px; }
.tx2-weekend-card p, .tx2-place-mini-card p { margin: 7px 0 4px; color: var(--muted); font-size: 12px; }
.tx2-category-row { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; }
.tx2-category-tile { display: grid; gap: 9px; min-height: 106px; align-content: center; padding: 18px; border-radius: 14px; border: 1px solid rgba(223,229,223,.9); }
.tx2-category-tile.mint { background: #e7f2eb; color: var(--forest); }
.tx2-category-tile.sand { background: #f1eadb; color: #7a5b24; }
.tx2-category-tile.sky { background: #e7f0f1; color: #356475; }
.tx2-category-tile.rose { background: #efe7e1; color: #7a4d3f; }
.tx2-category-tile b { color: var(--slate); font-size: 14px; }
.tx2-category-tile span { color: var(--muted); font-size: 12px; }
.tx2-two-column-section { padding-top: 48px; }
.tx2-empty-card { min-height: 200px; padding: 28px; border: 1px solid var(--line); border-radius: 16px; background: #fffefa; }
.tx2-empty-card p { margin: 0; color: var(--forest); font-size: 20px; font-weight: 900; }
.tx2-empty-card span { display: block; margin: 10px 0 22px; max-width: 560px; color: var(--muted); line-height: 1.7; }
.tx2-empty-card a { gap: 8px; color: var(--forest); font-weight: 900; }
.tx2-nature-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.tx2-place-mini-card img { height: 140px; }
.tx2-final-cta { justify-content: space-between; gap: 26px; margin-top: 48px; padding: 34px; border-radius: 20px; background: radial-gradient(circle at 86% 20%, rgba(255,255,255,.16), transparent 30%), linear-gradient(90deg, rgba(12,67,47,.98), rgba(12,67,47,.82)); color: white; box-shadow: 0 24px 70px rgba(23,35,31,.16); }
.tx2-final-cta p { margin: 0 0 8px; font-size: 13px; font-weight: 900; color: rgba(255,255,255,.86); }
.tx2-final-cta h2 { margin: 0; max-width: 660px; font-size: clamp(24px, 3vw, 34px); line-height: 1.25; letter-spacing: 0; }
.tx2-final-cta .secondary-button { border: 0; background: white; color: var(--forest); box-shadow: none; }
@media (max-width: 1080px) { .tx2-weekend-strip, .tx2-category-row, .tx2-today-grid, .tx2-journey-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 860px) { .tx2-hero-section, .tx2-map-section { grid-template-columns: 1fr; } .tx2-featured-routes-grid, .tx2-nature-list, .tx2-journey-grid { grid-template-columns: 1fr; } .tx2-hero-media, .tx2-hero-media img { min-height: 245px; max-height: none; } .tx2-thailand-map { grid-template-columns: 1fr; min-height: 0; } .tx2-map-canvas { min-height: 330px; } .tx2-province-cluster, .tx2-map-planner-card { grid-column: auto; } .tx2-region-cluster { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .roava-shell { width: min(100% - 28px, 520px); } .tx2-home-page .public-header { padding-top: 14px; } .tx2-hero-section { gap: 24px; padding-top: 20px; } .tx2-hero-copy h1 { font-size: 40px; } .tx2-hero-copy p { font-size: 16px; } .tx2-actions-section { padding: 16px; } .tx2-section { padding-top: 38px; } .tx2-section-header, .tx2-journey-intro { align-items: flex-start; flex-direction: column; gap: 8px; } .tx2-weekend-strip, .tx2-category-row, .tx2-today-grid { grid-template-columns: 1fr; } .tx2-journey-card { min-height: 0; } .tx2-map-section { padding: 22px; } .tx2-map-flow, .tx2-map-actions { align-items: stretch; flex-direction: column; } .tx2-map-actions .primary-button, .tx2-map-actions .secondary-button { width: 100%; } .tx2-thailand-map { padding: 16px; } .tx2-map-canvas { min-height: 300px; } .tx2-region-cluster { grid-template-columns: 1fr; } .tx2-thailand-inline-map { width: min(80%, 260px); } .tx2-map-label { font-size: 11px; padding: 6px 8px; } .tx2-map-label.label-northeast { right: 2%; max-width: 136px; white-space: normal; line-height: 1.2; } .tx2-map-label.label-east { right: 5%; } .tx2-map-selected-province { max-width: calc(100% - 36px); } .tx2-final-cta { align-items: flex-start; flex-direction: column; padding: 24px; } .tx2-final-cta .secondary-button, .tx2-hero-actions .primary-button, .tx2-hero-actions .secondary-button { width: 100%; } }
`;
