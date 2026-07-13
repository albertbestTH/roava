export const plannerStyles = `
.planner-hero {
  padding-bottom: 18px;
}
.planner-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 24px;
  align-items: start;
  padding-top: 24px;
}
.planner-main {
  display: grid;
  gap: 24px;
  min-width: 0;
}
.planner-control-panel,
.planner-catalog-panel,
.planner-summary-panel,
.planner-ready-panel {
  padding: 20px;
}
.planner-panel-header {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: flex-start;
  margin-bottom: 18px;
}
.planner-panel-header p,
.planner-summary-panel > p,
.planner-ready-panel > p {
  margin: 0 0 8px;
  color: var(--forest);
  font-size: 12px;
  font-weight: 900;
}
.planner-panel-header h2,
.planner-summary-panel h2,
.planner-ready-panel h2 {
  margin: 0;
  font-size: 26px;
  line-height: 1.18;
}
.planner-save-state {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border-radius: 999px;
  background: #e7f2eb;
  color: var(--forest);
  padding: 8px 11px;
  font-size: 11px;
  font-weight: 900;
  white-space: nowrap;
}
.planner-save-state.saving {
  background: #fff1d8;
  color: #9b6800;
}
.planner-form-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr) minmax(150px, .55fr) minmax(150px, .55fr);
  gap: 14px;
}
.planner-label {
  display: block;
  margin-bottom: 8px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 850;
}
.planner-page input,
.planner-page select {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: white;
  color: var(--slate);
  padding: 12px 13px;
  font-size: 14px;
  font-weight: 750;
}
.planner-notice,
.planner-migration-state {
  margin: 16px 0 0;
  border-radius: 14px;
  background: #f8f7f2;
  color: var(--muted);
  padding: 14px;
  font-size: 13px;
  line-height: 1.55;
}
.planner-migration-state {
  background: #e7f2eb;
  color: var(--forest);
  font-weight: 850;
}
.planner-picker-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.planner-picker-card {
  display: grid;
  gap: 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #f8f7f2;
  padding: 16px;
}
.planner-picker-card p {
  margin: 0;
  color: var(--forest);
  font-size: 13px;
  font-weight: 900;
}
.planner-picker-card div > span {
  display: block;
  margin-top: 7px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
}
.planner-page button:disabled {
  cursor: not-allowed;
  opacity: .56;
}
.planner-selected-section {
  min-width: 0;
}
.planner-selected-section .section-heading {
  align-items: center;
}
.planner-selected-section .section-heading button {
  border: 0;
}
.planner-day-list {
  display: grid;
  gap: 16px;
}
.planner-day-card {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  overflow: hidden;
}
.planner-day-header {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: center;
  border-bottom: 1px solid var(--line);
  background: #f8f7f2;
  padding: 16px;
}
.planner-day-header p {
  margin: 0 0 5px;
  color: var(--forest);
  font-size: 11px;
  font-weight: 900;
}
.planner-day-header h3 {
  margin: 0;
  font-size: 22px;
  line-height: 1.2;
}
.planner-day-header > span {
  border-radius: 999px;
  background: white;
  color: var(--forest);
  padding: 7px 10px;
  font-size: 11px;
  font-weight: 900;
  white-space: nowrap;
}
.planner-day-items {
  display: grid;
  gap: 12px;
  padding: 14px;
}
.planner-day-empty {
  padding: 24px;
  color: var(--muted);
}
.planner-day-empty p {
  margin: 0;
  color: var(--slate);
  font-size: 16px;
  font-weight: 900;
}
.planner-day-empty span {
  display: block;
  margin-top: 7px;
  font-size: 13px;
  line-height: 1.55;
}
.planner-day-item-card,
.planner-item-card {
  display: grid;
  grid-template-columns: 126px minmax(0, 1fr) auto 138px;
  gap: 14px;
  align-items: stretch;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  overflow: hidden;
}
.planner-day-item-card img,
.planner-item-card img,
.planner-item-fallback {
  width: 126px;
  height: 100%;
  min-height: 132px;
  object-fit: cover;
}
.planner-item-fallback {
  background: radial-gradient(circle at 36% 34%, #e7f5d8 0 18%, transparent 19%), linear-gradient(135deg, #eef5ef, #dceff8);
}
.planner-item-body {
  min-width: 0;
  padding: 16px 0;
}
.planner-item-body span {
  color: var(--forest);
  font-size: 11px;
  font-weight: 900;
}
.planner-item-body h3 {
  margin: 7px 0 0;
  font-size: 20px;
  line-height: 1.25;
}
.planner-item-body p {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 13px;
}
.planner-item-body a {
  display: inline-flex;
  margin-top: 12px;
  color: var(--forest);
  font-size: 13px;
  font-weight: 850;
}
.planner-item-actions {
  display: grid;
  gap: 7px;
  align-content: center;
  padding: 12px;
  border-left: 1px solid var(--line);
}
.planner-item-actions button {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: white;
  color: var(--forest);
}
.planner-day-transfer {
  display: grid;
  align-content: center;
  padding: 12px;
  border-left: 1px solid var(--line);
}
.planner-empty-state {
  padding: 42px;
  margin-bottom: 16px;
  text-align: center;
}
.planner-empty-state h2 {
  margin: 0;
  font-size: 30px;
}
.planner-empty-state p {
  max-width: 560px;
  margin: 12px auto 22px;
  color: var(--muted);
  line-height: 1.65;
}
.planner-empty-state div {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}
.planner-sidebar {
  position: sticky;
  top: 110px;
  align-self: start;
  display: grid;
  gap: 12px;
  max-height: calc(100vh - 126px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.planner-starting-point {
  display: block;
  margin-top: 8px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
}
.planner-summary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 14px 0;
}
.planner-summary-grid article {
  border-radius: 14px;
  background: #f8f7f2;
  padding: 14px;
}
.planner-summary-grid span {
  display: block;
  color: var(--muted);
  font-size: 11px;
  font-weight: 850;
}
.planner-summary-grid b {
  display: block;
  margin-top: 7px;
  color: var(--forest);
  font-size: 22px;
  line-height: 1;
}
.planner-summary-note {
  display: block;
  margin-bottom: 14px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
}
.planner-ready-panel h2 {
  margin-bottom: 14px;
  font-size: 22px;
}
.planner-ready-panel .primary-button {
  width: 100%;
}
.planner-loading {
  padding-top: 24px;
}
.planner-loading-panel {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 28px;
}
.planner-loading-panel svg {
  color: var(--forest);
}
.planner-loading-panel h2 {
  margin: 0;
  font-size: 24px;
}
.planner-loading-panel p {
  margin: 8px 0 0;
  color: var(--muted);
}
.planner-assisted-panel {
  padding: 24px;
}
.planner-assisted-panel .planner-panel-header svg {
  color: var(--forest);
  flex: 0 0 auto;
}
.planner-assisted-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(180px, .85fr) minmax(150px, .55fr) minmax(150px, .55fr);
  gap: 14px;
}
.planner-style-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 16px;
}
.planner-style-option {
  min-height: 96px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #f8f7f2;
  color: var(--slate);
  padding: 14px;
  text-align: left;
}
.planner-style-option.active {
  border-color: rgba(15, 99, 63, .38);
  background: #e7f2eb;
  color: var(--forest);
}
.planner-style-option b {
  display: block;
  font-size: 13px;
  line-height: 1.35;
}
.planner-style-option span {
  display: block;
  margin-top: 7px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.45;
}
.planner-assisted-results {
  margin-top: 18px;
  border-top: 1px solid var(--line);
  padding-top: 18px;
}
.planner-assisted-heading {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: center;
  margin-bottom: 14px;
}
.planner-assisted-heading p {
  margin: 0 0 6px;
  color: var(--forest);
  font-size: 12px;
  font-weight: 900;
}
.planner-assisted-heading h3 {
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
}
.planner-suggestion-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.planner-suggestion-card {
  display: grid;
  grid-template-columns: 118px minmax(0, 1fr);
  gap: 12px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  overflow: hidden;
  padding: 0 12px 12px 0;
}
.planner-suggestion-card img,
.planner-suggestion-card .planner-item-fallback {
  width: 118px;
  height: 100%;
  min-height: 150px;
  object-fit: cover;
}
.planner-suggestion-card div {
  min-width: 0;
  padding-top: 13px;
}
.planner-suggestion-card span,
.planner-suggestion-card small {
  display: block;
  color: var(--muted);
  font-size: 11px;
  font-weight: 850;
  line-height: 1.45;
}
.planner-suggestion-card h4 {
  margin: 7px 0 0;
  font-size: 18px;
  line-height: 1.25;
}
.planner-suggestion-card p {
  display: -webkit-box;
  margin: 8px 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.planner-suggestion-card button {
  grid-column: 2;
  justify-self: start;
}
.planner-assisted-empty {
  border-radius: 14px;
  background: #f8f7f2;
  padding: 18px;
}
.planner-assisted-empty p {
  margin: 0;
  color: var(--slate);
  font-weight: 900;
}
.planner-assisted-empty span {
  display: block;
  margin-top: 7px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.55;
}
.planner-route-preview {
  display: grid;
  gap: 14px;
  margin-top: 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: white;
  padding: 18px;
}
.planner-route-preview-header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
}
.planner-route-preview-header p {
  margin: 0 0 6px;
  color: var(--forest);
  font-size: 12px;
  font-weight: 900;
}
.planner-route-preview-header h3 {
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
}
.planner-route-preview-header span,
.planner-route-preview-meta span,
.planner-route-preview-day > div span,
.planner-route-preview-stops span {
  display: block;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}
.planner-route-preview-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.planner-route-preview-meta span {
  border-radius: 999px;
  background: #f8f7f2;
  color: var(--forest);
  padding: 7px 10px;
  font-weight: 900;
}
.planner-route-preview-warning {
  margin: 0;
  border-radius: 14px;
  background: #fff1d8;
  color: #8a5a00;
  padding: 12px;
  font-size: 13px;
  font-weight: 850;
  line-height: 1.55;
}
.planner-route-preview-days {
  display: grid;
  gap: 12px;
}
.planner-route-preview-day {
  display: grid;
  gap: 10px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #f8f7f2;
  padding: 14px;
}
.planner-route-preview-day h4 {
  margin: 0 0 6px;
  font-size: 17px;
  line-height: 1.3;
}
.planner-route-preview-stops {
  display: grid;
  gap: 8px;
  margin: 0;
  padding-left: 20px;
}
.planner-route-preview-stops li {
  color: var(--forest);
}
.planner-route-preview-stops b {
  display: block;
  color: var(--slate);
  font-size: 13px;
  line-height: 1.35;
}
.planner-route-preview-empty {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}
@media (max-width: 1120px) {
  .planner-day-item-card,
  .planner-item-card {
    grid-template-columns: 112px minmax(0, 1fr) auto;
  }
  .planner-day-transfer {
    grid-column: 2 / 4;
    border-left: 0;
    border-top: 1px solid var(--line);
    padding-top: 0;
  }
  .planner-style-grid,
  .planner-suggestion-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 980px) {
  .planner-layout {
    grid-template-columns: 1fr;
  }
  .planner-sidebar {
    position: static;
    max-height: none;
    overflow: visible;
  }
}
@media (max-width: 760px) {
  .planner-form-grid,
  .planner-picker-grid,
  .planner-assisted-grid,
  .planner-style-grid,
  .planner-suggestion-grid {
    grid-template-columns: 1fr;
  }
  .planner-panel-header,
  .planner-assisted-heading,
  .planner-selected-section .section-heading {
    display: block;
  }
  .planner-save-state,
  .planner-selected-section .section-heading .secondary-button {
    margin-top: 14px;
  }
  .planner-selected-section .section-heading .secondary-button {
    width: 100%;
  }
  .planner-day-item-card,
  .planner-item-card {
    grid-template-columns: 1fr;
  }
  .planner-day-item-card img,
  .planner-item-card img,
  .planner-item-fallback {
    width: 100%;
    height: 176px;
  }
  .planner-item-body {
    padding: 0 16px 16px;
  }
  .planner-item-actions {
    grid-template-columns: repeat(3, 1fr);
    border-left: 0;
    border-top: 1px solid var(--line);
  }
  .planner-item-actions button {
    width: 100%;
  }
  .planner-day-transfer {
    grid-column: auto;
    border-top: 1px solid var(--line);
    padding: 12px;
  }
  .planner-assisted-heading .secondary-button,
  .planner-route-preview-header .primary-button {
    width: 100%;
    margin-top: 12px;
  }
  .planner-route-preview-header {
    display: block;
  }
  .planner-suggestion-card {
    grid-template-columns: 1fr;
    padding: 0 0 14px;
  }
  .planner-suggestion-card img,
  .planner-suggestion-card .planner-item-fallback {
    width: 100%;
    height: 172px;
  }
  .planner-suggestion-card div,
  .planner-suggestion-card button {
    margin-inline: 14px;
  }
  .planner-suggestion-card button {
    grid-column: auto;
    width: calc(100% - 28px);
  }
}
`;
