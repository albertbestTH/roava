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
.tx2-map-section { display: grid; grid-template-columns: .78fr 1.22fr; gap: 32px; align-items: center; margin-top: 36px; padding: 34px; border: 1px solid rgba(223,229,223,.82); border-radius: 24px; background: linear-gradient(135deg, #fffefa 0%, #eef5ec 100%); overflow: hidden; }
.tx2-map-copy h2 { margin: 0; color: var(--forest); font-size: clamp(28px, 3.5vw, 40px); line-height: 1.14; }
.tx2-map-copy span { display: block; margin: 14px 0 22px; color: var(--muted); line-height: 1.7; }
.tx2-thailand-map { position: relative; min-height: 330px; border-radius: 24px; background: radial-gradient(circle at 28% 24%, rgba(22,95,67,.12), transparent 20%), radial-gradient(circle at 70% 66%, rgba(22,95,67,.12), transparent 22%), #edf5eb; overflow: hidden; }
.tx2-map-shape { position: absolute; border-radius: 46% 54% 48% 52%; background: rgba(83,139,106,.58); border: 1px solid rgba(255,255,255,.85); }
.tx2-map-shape.one { width: 155px; height: 130px; left: 44%; top: 38px; transform: rotate(20deg); }
.tx2-map-shape.two { width: 120px; height: 150px; left: 48%; top: 150px; transform: rotate(-12deg); }
.tx2-map-shape.three { width: 72px; height: 205px; left: 55%; top: 246px; transform: rotate(-8deg); }
.tx2-map-shape.four { width: 48px; height: 46px; left: 76%; top: 210px; }
.tx2-region-pill { position: absolute; z-index: 2; border: 1px solid rgba(22,95,67,.25); border-radius: 999px; background: rgba(255,255,255,.78); color: var(--forest); padding: 8px 12px; font-size: 12px; font-weight: 900; }
.region-1 { left: 34%; top: 36px; } .region-2 { left: 58%; top: 74px; } .region-3 { left: 29%; top: 164px; } .region-4 { left: 65%; top: 180px; } .region-5 { left: 39%; top: 256px; } .region-6 { left: 61%; top: 288px; }
.tx2-map-stats { position: absolute; left: 24px; bottom: 22px; display: flex; flex-wrap: wrap; gap: 8px; }
.tx2-map-stats span { border-radius: 999px; background: white; color: var(--forest); padding: 8px 11px; font-size: 12px; font-weight: 850; }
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
@media (max-width: 860px) { .tx2-hero-section, .tx2-map-section { grid-template-columns: 1fr; } .tx2-featured-routes-grid, .tx2-nature-list, .tx2-journey-grid { grid-template-columns: 1fr; } .tx2-hero-media, .tx2-hero-media img { min-height: 245px; max-height: none; } }
@media (max-width: 640px) { .roava-shell { width: min(100% - 28px, 520px); } .tx2-home-page .public-header { padding-top: 14px; } .tx2-hero-section { gap: 24px; padding-top: 20px; } .tx2-hero-copy h1 { font-size: 40px; } .tx2-hero-copy p { font-size: 16px; } .tx2-actions-section { padding: 16px; } .tx2-section { padding-top: 38px; } .tx2-section-header, .tx2-journey-intro { align-items: flex-start; flex-direction: column; gap: 8px; } .tx2-weekend-strip, .tx2-category-row, .tx2-today-grid { grid-template-columns: 1fr; } .tx2-journey-card { min-height: 0; } .tx2-map-section { padding: 22px; } .tx2-thailand-map { min-height: 300px; } .tx2-final-cta { align-items: flex-start; flex-direction: column; padding: 24px; } .tx2-final-cta .secondary-button, .tx2-hero-actions .primary-button, .tx2-hero-actions .secondary-button { width: 100%; } }
`;