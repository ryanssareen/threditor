"use strict";
var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // ds-raw:__ds_raw__
  var require_ds_raw = __commonJS({
    "ds-raw:__ds_raw__"(exports, module) {
      init_define_import_meta_env();
      module.exports = window.ThreditorApp;
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function jsx2(t, p, k) {
        return R.createElement(t, k === void 0 ? p : Object.assign({ key: k }, p));
      }
      module.exports = R;
      module.exports.jsx = jsx2;
      module.exports.jsxs = jsx2;
      module.exports.jsxDEV = jsx2;
      module.exports.Fragment = R.Fragment;
    }
  });

  // .design-sync/previews/SkinCard.tsx
  var SkinCard_exports = {};
  __export(SkinCard_exports, {
    Default: () => Default,
    Grid: () => Grid,
    Liked: () => Liked
  });
  init_define_import_meta_env();

  // ds-shim:ds
  var ds_exports = {};
  __export(ds_exports, {
    default: () => ds_default
  });
  init_define_import_meta_env();
  __reExport(ds_exports, __toESM(require_ds_raw()));
  var g = window.ThreditorApp;
  var ds_default = "default" in g ? g.default : g;

  // .design-sync/previews/SkinCard.tsx
  var import_jsx_runtime = __toESM(require_react_shim(), 1);
  var thumb = (label, bg, fg) => `https://placehold.co/128x128/${bg}/${fg}.png?text=${encodeURIComponent(label)}`;
  var Default = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { background: "#0A0A0A", padding: 24, maxWidth: 240 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    ds_exports.SkinCard,
    {
      skin: {
        id: "sk1",
        name: "Forest Knight",
        ownerUsername: "pixelsmith",
        thumbnailUrl: thumb("FK", "14532d", "4ade80"),
        tags: ["knight", "green", "armor", "fantasy"],
        likeCount: 128
      }
    }
  ) });
  var Liked = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { background: "#0A0A0A", padding: 24, maxWidth: 240 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    ds_exports.SkinCard,
    {
      initialLiked: true,
      skin: {
        id: "sk2",
        name: "Redstone Wizard",
        ownerUsername: "glowstone",
        thumbnailUrl: thumb("RW", "3b0764", "00E5FF"),
        tags: ["wizard", "redstone", "robe"],
        likeCount: 342
      }
    }
  ) });
  var Grid = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      style: {
        background: "#0A0A0A",
        padding: 24,
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 16,
        maxWidth: 480
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          ds_exports.SkinCard,
          {
            skin: {
              id: "g1",
              name: "Lava Golem",
              ownerUsername: "obsidian",
              thumbnailUrl: thumb("LG", "1a1a1a", "f97316"),
              tags: ["golem", "lava", "obsidian"],
              likeCount: 57
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          ds_exports.SkinCard,
          {
            initialLiked: true,
            skin: {
              id: "g2",
              name: "Cyber Shogun",
              ownerUsername: "neon_edo",
              thumbnailUrl: thumb("CS", "0f172a", "00E5FF"),
              tags: ["cyber", "neon", "kimono"],
              likeCount: 891
            }
          }
        )
      ]
    }
  );
  return __toCommonJS(SkinCard_exports);
})();
