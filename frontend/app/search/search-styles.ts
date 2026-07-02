export const searchStyles = `
.search-hero {
  padding-bottom: 18px;
}
.search-form {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
  max-width: 820px;
  padding: 12px 12px 12px 18px;
}
.search-form svg {
  color: var(--forest);
}
.search-form input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--slate);
  font-size: 18px;
  font-weight: 750;
}
.search-form input::placeholder {
  color: #9aa39d;
}
.search-count-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}
.search-count-strip b {
  border-radius: 999px;
  background: #e7f2eb;
  color: var(--forest);
  padding: 9px 13px;
  font-size: 12px;
}
.search-suggestions-section {
  padding-top: 18px;
}
.search-suggestions-panel {
  display: grid;
  grid-template-columns: minmax(260px, .45fr) minmax(0, 1fr);
  gap: 22px;
  padding: 24px;
}
.search-suggestions-copy p,
.search-results-summary p {
  margin: 0 0 8px;
  color: var(--forest);
  font-size: 12px;
  font-weight: 900;
}
.search-suggestions-copy h2,
.search-results-summary h2 {
  margin: 0;
  font-size: 28px;
  line-height: 1.18;
}
.search-suggestions-copy span {
  display: block;
  margin-top: 12px;
  color: var(--muted);
  line-height: 1.65;
}
.search-suggestion-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.search-suggestion-grid a {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  padding: 14px;
  transition: transform .18s ease, box-shadow .18s ease;
}
.search-suggestion-grid a:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(23,35,31,.10);
}
.search-suggestion-grid svg {
  color: var(--forest);
}
.search-suggestion-grid span {
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--slate);
  font-size: 14px;
  font-weight: 900;
  white-space: nowrap;
}
.search-suggestion-grid small {
  grid-column: 2;
  color: var(--muted);
  font-size: 11px;
  font-weight: 850;
}
.search-results-summary {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  padding-top: 24px;
}
.search-results-summary h2 {
  display: grid;
  gap: 4px;
}
.search-results-summary h2 span {
  color: var(--forest);
}
.search-result-section {
  padding-top: 34px;
}
.search-result-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.search-result-card {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  overflow: hidden;
  transition: transform .18s ease, box-shadow .18s ease;
}
.search-result-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(23,35,31,.10);
}
.search-result-card img,
.search-result-visual {
  width: 100%;
  height: 168px;
}
.search-result-card img {
  object-fit: cover;
}
.search-result-visual {
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 30% 34%, #e7f5d8 0 12%, transparent 13%), linear-gradient(135deg, #eef5ef, #dceff8);
  color: var(--forest);
}
.search-result-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px;
}
.search-result-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.search-result-kicker span,
.search-result-kicker small {
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
}
.search-result-kicker span {
  background: #e7f2eb;
  color: var(--forest);
  padding: 7px 10px;
}
.search-result-kicker small {
  background: #f8f7f2;
  color: var(--muted);
  padding: 6px 9px;
}
.search-result-card h3 {
  margin: 14px 0 0;
  font-size: 22px;
  line-height: 1.2;
}
.search-result-card p {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.6;
}
.search-result-subtitle {
  color: var(--forest) !important;
  font-weight: 850;
}
.search-result-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 16px;
}
.search-result-tags span {
  border-radius: 999px;
  background: #f8f7f2;
  color: var(--forest);
  padding: 8px 10px;
  font-size: 11px;
  font-weight: 850;
}
.search-result-card mark {
  border-radius: 4px;
  background: #fae8bd;
  color: inherit;
  padding: 0 2px;
}
.search-empty-state {
  padding: 34px;
  text-align: center;
}
.search-empty-state h2 {
  margin: 0;
  font-size: 28px;
}
.search-empty-state p {
  max-width: 560px;
  margin: 12px auto 22px;
  color: var(--muted);
  line-height: 1.65;
}
@media (max-width: 980px) {
  .search-suggestions-panel {
    grid-template-columns: 1fr;
  }
  .search-suggestion-grid,
  .search-result-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 680px) {
  .search-form {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .search-form .primary-button {
    grid-column: 1 / -1;
    width: 100%;
  }
  .search-results-summary {
    align-items: stretch;
    flex-direction: column;
  }
  .search-results-summary .secondary-button {
    width: 100%;
  }
  .search-suggestion-grid,
  .search-result-grid {
    grid-template-columns: 1fr;
  }
}
`;
