export const homeDiscoveryStyles = `
.hero-discovery-links {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 22px;
  max-width: 520px;
}
.hero-discovery-links a {
  border: 1px solid rgba(168, 196, 184, .72);
  border-radius: 14px;
  background: rgba(255,255,255,.88);
  padding: 13px 14px;
  box-shadow: 0 12px 28px rgba(23,35,31,.08);
}
.hero-discovery-links b,
.hero-discovery-links span {
  display: block;
}
.hero-discovery-links b {
  color: var(--forest);
  font-size: 24px;
  line-height: 1;
}
.hero-discovery-links span {
  margin-top: 6px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 850;
  line-height: 1.35;
}
.home-featured-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.home-featured-grid .route-card {
  grid-template-columns: 1fr;
  min-height: 0;
}
.home-featured-grid .route-card img {
  width: 100%;
  height: 210px;
}
.home-featured-grid .route-card div {
  padding: 16px;
}
.weekend-route-grid,
.home-region-grid,
.home-category-grid {
  display: grid;
  gap: 16px;
}
.weekend-route-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.weekend-route-card,
.home-region-card,
.home-category-card,
.home-final-cta,
.home-empty-state {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
}
.weekend-route-card,
.home-category-card {
  display: block;
  height: 100%;
  padding: 20px;
  transition: transform .18s ease, box-shadow .18s ease;
}
.weekend-route-card:hover,
.home-category-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(23,35,31,.10);
}
.weekend-route-card > span,
.home-region-card header span,
.home-category-card small,
.home-final-cta span,
.home-empty-state p {
  color: var(--forest);
  font-size: 12px;
  font-weight: 900;
}
.weekend-route-card h3 {
  margin: 10px 0 0;
  font-size: 22px;
  line-height: 1.2;
}
.weekend-route-card p,
.home-category-card p,
.home-final-cta p,
.home-empty-state span {
  color: var(--muted);
  line-height: 1.65;
}
.weekend-route-card p {
  margin: 12px 0 0;
  font-size: 13px;
}
.weekend-route-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}
.weekend-route-meta b {
  border-radius: 999px;
  background: #f8f7f2;
  color: var(--forest);
  padding: 8px 10px;
  font-size: 11px;
}
.home-region-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.home-region-card {
  padding: 20px;
}
.home-region-card header {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: flex-start;
}
.home-region-card header b {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.45;
  text-align: right;
}
.home-province-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.home-province-links a {
  border-radius: 999px;
  background: #f8f7f2;
  color: var(--slate);
  padding: 8px 11px;
  font-size: 12px;
  font-weight: 850;
}
.home-province-links a:hover {
  background: #e7f2eb;
  color: var(--forest);
}
.home-region-action {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  color: var(--forest);
  font-size: 13px;
  font-weight: 900;
}
.home-category-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.home-category-card span {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #e7f2eb;
  color: var(--forest);
  margin-bottom: 16px;
}
.home-category-card b {
  display: block;
  font-size: 17px;
  line-height: 1.25;
}
.home-category-card small {
  display: block;
  margin-top: 7px;
}
.home-category-card p {
  margin: 12px 0 0;
  font-size: 13px;
}
.home-final-cta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 26px;
  align-items: center;
  padding: 30px;
  box-shadow: 0 24px 70px rgba(23,35,31,.10);
}
.home-final-cta span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.home-final-cta h2 {
  margin: 10px 0 0;
  font-size: clamp(30px, 4vw, 44px);
  line-height: 1.12;
}
.home-final-cta p {
  margin: 14px 0 0;
  max-width: 720px;
}
.home-final-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}
.home-empty-state {
  padding: 30px;
  text-align: center;
}
.home-empty-state p {
  margin: 0 0 8px;
}
.home-empty-state span {
  display: block;
  max-width: 520px;
  margin: 0 auto 18px;
}
@media (max-width: 980px) {
  .home-featured-grid,
  .weekend-route-grid,
  .home-category-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .home-final-cta {
    grid-template-columns: 1fr;
  }
  .home-final-actions {
    justify-content: flex-start;
  }
}
@media (max-width: 680px) {
  .hero-discovery-links,
  .home-featured-grid,
  .weekend-route-grid,
  .home-region-grid,
  .home-category-grid {
    grid-template-columns: 1fr;
  }
  .hero-discovery-links {
    max-width: 100%;
  }
  .home-region-card header {
    display: block;
  }
  .home-region-card header b {
    display: block;
    margin-top: 7px;
    text-align: left;
  }
  .home-final-cta {
    padding: 24px;
  }
  .home-final-actions .primary-button,
  .home-final-actions .secondary-button {
    width: 100%;
  }
}
`;
