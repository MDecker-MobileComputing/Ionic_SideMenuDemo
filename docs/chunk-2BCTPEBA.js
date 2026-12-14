import {
  CommonModule,
  Component,
  FormsModule,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonText,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgModule,
  RouterLink,
  RouterLinkDelegateDirective,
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

// src/app/seite2/seite2.page.ts
var _Seite2Page = class _Seite2Page {
};
_Seite2Page.\u0275fac = function Seite2Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2Page)();
};
_Seite2Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite2Page, selectors: [["app-seite2"]], standalone: false, decls: 12, vars: 1, consts: [[3, "translucent"], ["slot", "start"], [1, "ion-padding"], ["color", "secondary"], ["routerLink", "/ergebnis", "routerDirection", "forward"]], template: function Seite2Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Seite 2");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-text", 3)(8, "h1");
    \u0275\u0275text(9, "Diese ist Seite 2.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "ion-button", 4);
    \u0275\u0275text(11, "Gehe zu Ergebnis-Seite");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
  }
}, dependencies: [IonButton, IonButtons, IonContent, IonHeader, IonMenuButton, IonText, IonTitle, IonToolbar, RouterLinkDelegateDirective, RouterLink], styles: ["\n/*# sourceMappingURL=seite2.page.css.map */"] });
var Seite2Page = _Seite2Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2Page, [{
    type: Component,
    args: [{ selector: "app-seite2", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Seite 2</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <ion-text color="secondary">\r\n    <h1>Diese ist Seite 2.</h1>\r\n  </ion-text>\r\n\r\n  <ion-button routerLink="/ergebnis"\r\n              routerDirection="forward">Gehe zu Ergebnis-Seite</ion-button>\r\n\r\n</ion-content>\r\n\r\n\r\n', styles: ["/* src/app/seite2/seite2.page.scss */\n/*# sourceMappingURL=seite2.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite2Page, { className: "Seite2Page", filePath: "src/app/seite2/seite2.page.ts", lineNumber: 9 });
})();

// src/app/seite2/seite2-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite2Page
  }
];
var _Seite2PageRoutingModule = class _Seite2PageRoutingModule {
};
_Seite2PageRoutingModule.\u0275fac = function Seite2PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2PageRoutingModule)();
};
_Seite2PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite2PageRoutingModule });
_Seite2PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite2PageRoutingModule = _Seite2PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite2/seite2.module.ts
var _Seite2PageModule = class _Seite2PageModule {
};
_Seite2PageModule.\u0275fac = function Seite2PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2PageModule)();
};
_Seite2PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite2PageModule });
_Seite2PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite2PageRoutingModule
] });
var Seite2PageModule = _Seite2PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite2PageRoutingModule
      ],
      declarations: [Seite2Page]
    }]
  }], null, null);
})();
export {
  Seite2PageModule
};
//# debugId=2cc21e86-fe5d-5568-90ea-0d38c33e9ed0
//# sourceMappingURL=chunk-2BCTPEBA.js.map
