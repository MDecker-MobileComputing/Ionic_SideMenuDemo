import {
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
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
  ɵɵproperty,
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

// src/app/seite3/seite3.page.ts
var _Seite3Page = class _Seite3Page {
};
_Seite3Page.\u0275fac = function Seite3Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3Page)();
};
_Seite3Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite3Page, selectors: [["app-seite3"]], standalone: false, decls: 10, vars: 1, consts: [[3, "translucent"], ["slot", "start"], [1, "ion-padding"], ["color", "secondary"]], template: function Seite3Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Seite 3");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-text", 3)(8, "h1");
    \u0275\u0275text(9, "Dies ist die dritte Seite.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
  }
}, dependencies: [IonButtons, IonContent, IonHeader, IonMenuButton, IonText, IonTitle, IonToolbar], styles: ["\n/*# sourceMappingURL=seite3.page.css.map */"] });
var Seite3Page = _Seite3Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3Page, [{
    type: Component,
    args: [{ selector: "app-seite3", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Seite 3</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <ion-text color="secondary">\r\n    <h1>Dies ist die dritte Seite.</h1>\r\n  </ion-text>\r\n\r\n</ion-content>\r\n\r\n\r\n', styles: ["/* src/app/seite3/seite3.page.scss */\n/*# sourceMappingURL=seite3.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite3Page, { className: "Seite3Page", filePath: "src/app/seite3/seite3.page.ts", lineNumber: 9 });
})();

// src/app/seite3/seite3-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite3Page
  }
];
var _Seite3PageRoutingModule = class _Seite3PageRoutingModule {
};
_Seite3PageRoutingModule.\u0275fac = function Seite3PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageRoutingModule)();
};
_Seite3PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageRoutingModule });
_Seite3PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite3PageRoutingModule = _Seite3PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite3/seite3.module.ts
var _Seite3PageModule = class _Seite3PageModule {
};
_Seite3PageModule.\u0275fac = function Seite3PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageModule)();
};
_Seite3PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageModule });
_Seite3PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite3PageRoutingModule
] });
var Seite3PageModule = _Seite3PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite3PageRoutingModule
      ],
      declarations: [Seite3Page]
    }]
  }], null, null);
})();
export {
  Seite3PageModule
};
//# debugId=699f86ca-b026-523b-ab68-518d1f0ab4cb
//# sourceMappingURL=chunk-L2LAKYYE.js.map
