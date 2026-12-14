import {
  CommonModule,
  Component,
  FormsModule,
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonText,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-4YXL7XPK.js";
import "./chunk-MMCPGS75.js";
import "./chunk-ZS6M2BLQ.js";
import "./chunk-ERG3HCYP.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-HF6JBKCR.js";
import "./chunk-YSVYYULG.js";
import "./chunk-ZX5XFK7V.js";
import "./chunk-XZ42QGQA.js";
import "./chunk-PHQPVYV3.js";
import "./chunk-BKXYNPEL.js";
import "./chunk-TRKVHJEJ.js";
import "./chunk-4I5SGUR3.js";
import "./chunk-QQ5SYBVS.js";
import "./chunk-UMBN2T35.js";
import "./chunk-QHYK3LJO.js";
import "./chunk-G5UKHE6E.js";
import "./chunk-K5L3JRMJ.js";
import "./chunk-NZ66OLFN.js";
import "./chunk-PDSZTXAR.js";
import "./chunk-O3BR3EMV.js";
import "./chunk-PAXKX5KU.js";

// src/app/ergebnis/ergebnis.page.ts
var _ErgebnisPage = class _ErgebnisPage {
};
_ErgebnisPage.\u0275fac = function ErgebnisPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ErgebnisPage)();
};
_ErgebnisPage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ErgebnisPage, selectors: [["app-ergebnis"]], standalone: false, decls: 10, vars: 0, consts: [["slot", "start"], [1, "ion-padding"], ["color", "secondary"]], template: function ErgebnisPage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar")(2, "ion-title");
    \u0275\u0275text(3, "Ergebnis-Seite");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-buttons", 0);
    \u0275\u0275element(5, "ion-back-button");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 1)(7, "ion-text", 2)(8, "h1");
    \u0275\u0275text(9, "Dies ist die Ergebnis-Seite, die nicht \xFCber das Men\xFC angesprungen werden kann.");
    \u0275\u0275elementEnd()()();
  }
}, dependencies: [IonButtons, IonContent, IonHeader, IonText, IonTitle, IonToolbar, IonBackButton], styles: ["\n/*# sourceMappingURL=ergebnis.page.css.map */"] });
var ErgebnisPage = _ErgebnisPage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ErgebnisPage, [{
    type: Component,
    args: [{ selector: "app-ergebnis", standalone: false, template: '<ion-header>\r\n  <ion-toolbar>\r\n    <ion-title>Ergebnis-Seite</ion-title>\r\n    <ion-buttons slot="start">\r\n      <ion-back-button></ion-back-button>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <ion-text color="secondary">\r\n    <h1>Dies ist die Ergebnis-Seite, die nicht \xFCber das Men\xFC angesprungen werden kann.</h1>\r\n  </ion-text>\r\n\r\n</ion-content>', styles: ["/* src/app/ergebnis/ergebnis.page.scss */\n/*# sourceMappingURL=ergebnis.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ErgebnisPage, { className: "ErgebnisPage", filePath: "src/app/ergebnis/ergebnis.page.ts", lineNumber: 9 });
})();

// src/app/ergebnis/ergebnis-routing.module.ts
var routes = [
  {
    path: "",
    component: ErgebnisPage
  }
];
var _ErgebnisPageRoutingModule = class _ErgebnisPageRoutingModule {
};
_ErgebnisPageRoutingModule.\u0275fac = function ErgebnisPageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ErgebnisPageRoutingModule)();
};
_ErgebnisPageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ErgebnisPageRoutingModule });
_ErgebnisPageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var ErgebnisPageRoutingModule = _ErgebnisPageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ErgebnisPageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/ergebnis/ergebnis.module.ts
var _ErgebnisPageModule = class _ErgebnisPageModule {
};
_ErgebnisPageModule.\u0275fac = function ErgebnisPageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ErgebnisPageModule)();
};
_ErgebnisPageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ErgebnisPageModule });
_ErgebnisPageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  ErgebnisPageRoutingModule
] });
var ErgebnisPageModule = _ErgebnisPageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ErgebnisPageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        ErgebnisPageRoutingModule
      ],
      declarations: [ErgebnisPage]
    }]
  }], null, null);
})();
export {
  ErgebnisPageModule
};
//# debugId=dce49ff5-ca52-525e-b2da-cab45324cab3
//# sourceMappingURL=chunk-N2THHQJQ.js.map
