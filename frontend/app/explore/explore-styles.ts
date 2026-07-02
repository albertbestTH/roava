export const exploreStyles = `
.explore-hero {
  padding-bottom: 18px;
}
.explore-count-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}
.explore-count-strip b {
  border-radius: 999px;
  background: #e7f2eb;
  color: var(--forest);
  padding: 9px 13px;
  font-size: 12px;
}
.explore-filter-section {
  padding-top: 12px;
}
.explore-filter-panel {
  padding: 22px;
}
.explore-filter-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 20px;
}
.explore-filter-header p,
.explore-filter-group p {
  margin: 0 0 8px;
  color: var(--forest);
  font-size: 12px;
  font-weight: 900;
}
.explore-filter-header h2 {
  margin: 0;
  font-size: 26px;
  line-height: 1.18;
}
.explore-filter-groups {
  display: grid;
  gap: 18px;
}
.explore-filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}
.explore-filter-row a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: white;
  color: var(--muted);
  padding: 9px 13px;
  font-size: 12px;
  font-weight: 850;
}
.explore-filter-row a.active,
.explore-filter-row a:hover {
  border-color: rgba(22,95,67,.24);
  background: #e7f2eb;
  color: var(--forest);
}
.explore-filter-row small {
  border-radius: 999px;
  background: #f8f7f2;
  color: var(--forest);
  padding: 2px 7px;
  font-size: 10px;
}
.explore-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding-top: 24px;
}
.explore-summary article {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  padding: 18px;
}
.explore-summary span {
  display: block;
  color: var(--muted);
  font-size: 12px;
  font-weight: 850;
}
.explore-summary b {
  display: block;
  margin-top: 8px;
  color: var(--forest);
  font-size: 28px;
  line-height: 1;
}
.explore-results-section .routes-page-grid {
  margin-top: 0;
}
.explore-result-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.explore-result-grid.province {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.explore-result-card {
  display: flex;
  min-height: 210px;
  flex-direction: column;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  padding: 18px;
  transition: transform .18s ease, box-shadow .18s ease;
}
.explore-result-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(23,35,31,.10);
}
.explore-result-card-header {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}
.explore-result-card h3 {
  margin: 14px 0 0;
  font-size: 22px;
  line-height: 1.2;
}
.explore-result-card p {
  margin: 12px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.6;
}
.explore-result-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 18px;
}
.explore-result-meta span {
  border-radius: 999px;
  background: #f8f7f2;
  color: var(--forest);
  padding: 8px 10px;
  font-size: 11px;
  font-weight: 850;
}
@media (max-width: 980px) {
  .explore-result-grid,
  .explore-result-grid.province {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 680px) {
  .explore-filter-header {
    display: block;
  }
  .explore-filter-header .secondary-button {
    margin-top: 14px;
    width: 100%;
  }
  .explore-summary,
  .explore-result-grid,
  .explore-result-grid.province {
    grid-template-columns: 1fr;
  }
}
`;
