import {
  focusFirstDescendant,
  focusLastDescendant
} from "./chunk-QQ5SYBVS.js";
import {
  h
} from "./chunk-O3BR3EMV.js";

// node_modules/@ionic/core/dist/esm/overlay-focus-boundary-C04QMmsL.js
var onBoundaryFocus = (overlay, ev, edge) => {
  const container = overlay.shadowRoot ? overlay : overlay.querySelector(".ion-overlay-wrapper");
  if (!container) {
    return;
  }
  const from = ev.relatedTarget;
  const fromInside = from !== null && from !== overlay && (overlay.contains(from) || overlay.shadowRoot?.contains(from) === true);
  const focusFirst = edge === "start" ? !fromInside : fromInside;
  if (focusFirst) {
    focusFirstDescendant(container, overlay);
  } else {
    focusLastDescendant(container, overlay);
  }
};
var OverlayFocusBoundary = ({ overlay, edge }) => h("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (ev) => onBoundaryFocus(overlay, ev, edge) });

export {
  OverlayFocusBoundary
};
//# debugId=42e00126-dd07-5358-9885-9e7e7b60b3cf
//# sourceMappingURL=chunk-RKC654A5.js.map
