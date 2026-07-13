export const routeDetailStyles = `
.route-ready-sidebar {
  position: sticky;
  top: 110px;
  align-self: start;
  max-height: calc(100vh - 126px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.route-ready-sidebar .ready-to-go-panel {
  position: static;
  top: auto;
}

@media (max-width: 980px) {
  .route-ready-sidebar {
    position: static;
    max-height: none;
    overflow: visible;
  }
}
`;
