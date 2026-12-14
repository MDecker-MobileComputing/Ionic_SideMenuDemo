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

// src/app/seite1/seite1.page.ts
var _Seite1Page = class _Seite1Page {
};
_Seite1Page.\u0275fac = function Seite1Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite1Page)();
};
_Seite1Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite1Page, selectors: [["app-seite1"]], standalone: false, decls: 10, vars: 1, consts: [[3, "translucent"], ["slot", "start"], [1, "ion-padding"], ["color", "secondary"]], template: function Seite1Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Seite 1");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-text", 3)(8, "h1");
    \u0275\u0275text(9, "Diese ist Seite 1.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
  }
}, dependencies: [IonButtons, IonContent, IonHeader, IonMenuButton, IonText, IonTitle, IonToolbar], styles: ["\n/*# sourceMappingURL=seite1.page.css.map */"] });
var Seite1Page = _Seite1Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite1Page, [{
    type: Component,
    args: [{ selector: "app-seite1", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Seite 1</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <ion-text color="secondary">\r\n    <h1>Diese ist Seite 1.</h1>\r\n  </ion-text>\r\n\r\n</ion-content>\r\n\r\n\r\n', styles: ["/* src/app/seite1/seite1.page.scss */\n/*# sourceMappingURL=seite1.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite1Page, { className: "Seite1Page", filePath: "src/app/seite1/seite1.page.ts", lineNumber: 9 });
})();

// src/app/seite1/seite1-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite1Page
  }
];
var _Seite1PageRoutingModule = class _Seite1PageRoutingModule {
};
_Seite1PageRoutingModule.\u0275fac = function Seite1PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite1PageRoutingModule)();
};
_Seite1PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite1PageRoutingModule });
_Seite1PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite1PageRoutingModule = _Seite1PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite1PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite1/seite1.module.ts
var _Seite1PageModule = class _Seite1PageModule {
};
_Seite1PageModule.\u0275fac = function Seite1PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite1PageModule)();
};
_Seite1PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite1PageModule });
_Seite1PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite1PageRoutingModule
] });
var Seite1PageModule = _Seite1PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite1PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite1PageRoutingModule
      ],
      declarations: [Seite1Page]
    }]
  }], null, null);
})();
export {
  Seite1PageModule
};
//# debugId=8094b47a-d262-5c3c-a400-0e1f01203685
//# sourceMappingURL=chunk-LWZTAFC3.js.map
