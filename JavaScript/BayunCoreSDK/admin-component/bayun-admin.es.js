import it, { useState as E, useCallback as Rr, useEffect as he, createContext as po, useContext as go, createElement as yo, useRef as ke, useLayoutEffect as ho, Fragment as Rt, useTransition as fo, useMemo as Tt, Suspense as bo } from "react";
import { createPortal as Ao } from "react-dom";
var hr = { exports: {} }, qt = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ln;
function wo() {
  if (ln) return qt;
  ln = 1;
  var a = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function r(s, n, i) {
    var o = null;
    if (i !== void 0 && (o = "" + i), n.key !== void 0 && (o = "" + n.key), "key" in n) {
      i = {};
      for (var c in n)
        c !== "key" && (i[c] = n[c]);
    } else i = n;
    return n = i.ref, {
      $$typeof: a,
      type: s,
      key: o,
      ref: n !== void 0 ? n : null,
      props: i
    };
  }
  return qt.Fragment = t, qt.jsx = r, qt.jsxs = r, qt;
}
var Xt = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dn;
function vo() {
  return dn || (dn = 1, process.env.NODE_ENV !== "production" && (function() {
    function a(d) {
      if (d == null) return null;
      if (typeof d == "function")
        return d.$$typeof === W ? null : d.displayName || d.name || null;
      if (typeof d == "string") return d;
      switch (d) {
        case f:
          return "Fragment";
        case x:
          return "Profiler";
        case h:
          return "StrictMode";
        case R:
          return "Suspense";
        case j:
          return "SuspenseList";
        case G:
          return "Activity";
      }
      if (typeof d == "object")
        switch (typeof d.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), d.$$typeof) {
          case A:
            return "Portal";
          case S:
            return d.displayName || "Context";
          case M:
            return (d._context.displayName || "Context") + ".Consumer";
          case K:
            var v = d.render;
            return d = d.displayName, d || (d = v.displayName || v.name || "", d = d !== "" ? "ForwardRef(" + d + ")" : "ForwardRef"), d;
          case L:
            return v = d.displayName || null, v !== null ? v : a(d.type) || "Memo";
          case I:
            v = d._payload, d = d._init;
            try {
              return a(d(v));
            } catch {
            }
        }
      return null;
    }
    function t(d) {
      return "" + d;
    }
    function r(d) {
      try {
        t(d);
        var v = !1;
      } catch {
        v = !0;
      }
      if (v) {
        v = console;
        var b = v.error, C = typeof Symbol == "function" && Symbol.toStringTag && d[Symbol.toStringTag] || d.constructor.name || "Object";
        return b.call(
          v,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          C
        ), t(d);
      }
    }
    function s(d) {
      if (d === f) return "<>";
      if (typeof d == "object" && d !== null && d.$$typeof === I)
        return "<...>";
      try {
        var v = a(d);
        return v ? "<" + v + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function n() {
      var d = z.A;
      return d === null ? null : d.getOwner();
    }
    function i() {
      return Error("react-stack-top-frame");
    }
    function o(d) {
      if (U.call(d, "key")) {
        var v = Object.getOwnPropertyDescriptor(d, "key").get;
        if (v && v.isReactWarning) return !1;
      }
      return d.key !== void 0;
    }
    function c(d, v) {
      function b() {
        q || (q = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          v
        ));
      }
      b.isReactWarning = !0, Object.defineProperty(d, "key", {
        get: b,
        configurable: !0
      });
    }
    function l() {
      var d = a(this.type);
      return ne[d] || (ne[d] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), d = this.props.ref, d !== void 0 ? d : null;
    }
    function u(d, v, b, C, _, Q) {
      var O = b.ref;
      return d = {
        $$typeof: p,
        type: d,
        key: v,
        props: b,
        _owner: C
      }, (O !== void 0 ? O : null) !== null ? Object.defineProperty(d, "ref", {
        enumerable: !1,
        get: l
      }) : Object.defineProperty(d, "ref", { enumerable: !1, value: null }), d._store = {}, Object.defineProperty(d._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(d, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(d, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: _
      }), Object.defineProperty(d, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Q
      }), Object.freeze && (Object.freeze(d.props), Object.freeze(d)), d;
    }
    function m(d, v, b, C, _, Q) {
      var O = v.children;
      if (O !== void 0)
        if (C)
          if (X(O)) {
            for (C = 0; C < O.length; C++)
              g(O[C]);
            Object.freeze && Object.freeze(O);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else g(O);
      if (U.call(v, "key")) {
        O = a(d);
        var F = Object.keys(v).filter(function($) {
          return $ !== "key";
        });
        C = 0 < F.length ? "{key: someKey, " + F.join(": ..., ") + ": ...}" : "{key: someKey}", D[O + C] || (F = 0 < F.length ? "{" + F.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          C,
          O,
          F,
          O
        ), D[O + C] = !0);
      }
      if (O = null, b !== void 0 && (r(b), O = "" + b), o(v) && (r(v.key), O = "" + v.key), "key" in v) {
        b = {};
        for (var Y in v)
          Y !== "key" && (b[Y] = v[Y]);
      } else b = v;
      return O && c(
        b,
        typeof d == "function" ? d.displayName || d.name || "Unknown" : d
      ), u(
        d,
        O,
        b,
        n(),
        _,
        Q
      );
    }
    function g(d) {
      w(d) ? d._store && (d._store.validated = 1) : typeof d == "object" && d !== null && d.$$typeof === I && (d._payload.status === "fulfilled" ? w(d._payload.value) && d._payload.value._store && (d._payload.value._store.validated = 1) : d._store && (d._store.validated = 1));
    }
    function w(d) {
      return typeof d == "object" && d !== null && d.$$typeof === p;
    }
    var y = it, p = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), M = Symbol.for("react.consumer"), S = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), R = Symbol.for("react.suspense"), j = Symbol.for("react.suspense_list"), L = Symbol.for("react.memo"), I = Symbol.for("react.lazy"), G = Symbol.for("react.activity"), W = Symbol.for("react.client.reference"), z = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = Object.prototype.hasOwnProperty, X = Array.isArray, J = console.createTask ? console.createTask : function() {
      return null;
    };
    y = {
      react_stack_bottom_frame: function(d) {
        return d();
      }
    };
    var q, ne = {}, ee = y.react_stack_bottom_frame.bind(
      y,
      i
    )(), ie = J(s(i)), D = {};
    Xt.Fragment = f, Xt.jsx = function(d, v, b) {
      var C = 1e4 > z.recentlyCreatedOwnerStacks++;
      return m(
        d,
        v,
        b,
        !1,
        C ? Error("react-stack-top-frame") : ee,
        C ? J(s(d)) : ie
      );
    }, Xt.jsxs = function(d, v, b) {
      var C = 1e4 > z.recentlyCreatedOwnerStacks++;
      return m(
        d,
        v,
        b,
        !0,
        C ? Error("react-stack-top-frame") : ee,
        C ? J(s(d)) : ie
      );
    };
  })()), Xt;
}
var un;
function Eo() {
  return un || (un = 1, process.env.NODE_ENV === "production" ? hr.exports = wo() : hr.exports = vo()), hr.exports;
}
var e = Eo();
const da = "bayun-admin-reload", xo = "bayun-admin-member-status-changed";
function Dt() {
  window.dispatchEvent(new Event(da));
}
function Mo() {
  const a = new CustomEvent(xo, {
    cancelable: !0
  });
  !window.dispatchEvent(a) || Dt();
}
function ns() {
  const [a, t] = E(0), r = Rr(() => t((s) => s + 1), []);
  return he(() => (window.addEventListener(da, r), () => window.removeEventListener(da, r)), [r]), [a, r];
}
function Po(a) {
  return function(r) {
    const [s] = ns();
    return /* @__PURE__ */ e.jsx(a, { ...r }, s);
  };
}
var Z = /* @__PURE__ */ ((a) => (a.IN_PROGRESS = "InProgress", a.APPROVED = "Approved", a.COMPLETED = "Completed", a.DECLINED = "Declined", a))(Z || {}), be = /* @__PURE__ */ ((a) => (a.PROMOTE_ADMIN = "PromoteAdmin", a.DEMOTE_SECURITY_ADMIN = "DemoteSecurityAdmin", a.TRANSFER_LOCK_BOX = "TransferLockBox", a.EDIT_MINIMUM_APPROVAL_COUNT = "EditMinimumApprovalCount", a.ADD_GROUP_PARTICIPANT = "AddGroupParticipant", a.RECOVER_USER = "RecoverUser", a))(be || {}), ge = /* @__PURE__ */ ((a) => (a.REGISTERED = "Registered", a.APPROVED = "Approved", a.CANCELLED = "Cancelled", a.ADMIN = "Admin", a.SECURITY_ADMIN = "SecurityAdmin", a.AUTO_APPROVED = "AutoApproved", a.AUTH_PENDING = "AuthPending", a))(ge || {}), ht = /* @__PURE__ */ ((a) => (a.MEMBER_LOCK_BOX = "memberLockBox", a.ADD_TO_GROUP = "addToGroup", a.ACTIVATE_MEMBER = "activateMember", a.TRANSACTION = "transaction", a.GROUP_OPERATION = "groupOperation", a.RECOVER_USER = "recoverUser", a))(ht || {});
const So = "transactionStatus", jo = "transactionLabel", No = "transactionEncryptionKeyKek", Io = "adminTemporaryPassphraseKek", To = "transferredMemberPrivateKeyKek", ko = "transferredMemberSigningPrivateKeyKek", Ko = "memberPrivateKeyInnerKek", Co = "memberPrivateKeyOuterKek", $t = "Failed to Approve members. Please try again.", at = "$", Pe = "#", Ie = {
  MembersList: "Members",
  Analytics: "Analytics",
  Applications: "Applications",
  Transactions: "Transactions",
  Groups: "Groups",
  LockboxRequests: "Lockbox Requests",
  TransferLockbox: "Transfer Lockbox",
  RecoverUser: "User Account Recovery",
  OrgSettings: "Org Settings",
  SecuritySettings: "Security Settings",
  Notifications: "Notifications"
}, Pr = "AdminSigningPublicKeyTag", Ro = "memberPublicKey", ss = "memberAppPublicKey", Zr = "withoutPasscode";
var st = /* @__PURE__ */ ((a) => (a.SINGLE_FA_WITH_PASSCODE = "SingleFAWithPasscode", a.SINGLE_FA_WITH_SECURITY_QUESTIONS = "SingleFAWithSecurityQuestions", a.SINGLE_FA_WITH_SECURITY_QUESTIONS_AND_PASSPHRASE = "SingleFAWithSecurityQuestionsAndPassphrase", a.TWO_FACTOR_AUTHENTICATION_WITHOUT_PASSPHRASE = "TwoFactorAuthenticationWithoutPassphrase", a.TWO_FACTOR_AUTHENTICATION_WITH_PASSPHRASE = "TwoFactorAuthenticationWithPassphrase", a))(st || {});
function Do() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-apps",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M14 7l6 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M17 4l0 6" })
      ]
    }
  ) });
}
function Oo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-users",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" }),
        /* @__PURE__ */ e.jsx("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }),
        /* @__PURE__ */ e.jsx("path", { d: "M21 21v-2a4 4 0 0 0 -3 -3.85" })
      ]
    }
  ) });
}
function Bo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-transform",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M3 6a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M21 11v-3a2 2 0 0 0 -2 -2h-6l3 3m0 -6l-3 3" }),
        /* @__PURE__ */ e.jsx("path", { d: "M3 13v3a2 2 0 0 0 2 2h6l-3 -3m0 6l3 -3" }),
        /* @__PURE__ */ e.jsx("path", { d: "M15 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" })
      ]
    }
  ) });
}
function Lo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-affiliate",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M5.931 6.936l1.275 4.249m5.607 5.609l4.251 1.275" }),
        /* @__PURE__ */ e.jsx("path", { d: "M11.683 12.317l5.759 -5.759" }),
        /* @__PURE__ */ e.jsx("path", { d: "M5.5 5.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M18.5 5.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M18.5 18.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M8.5 15.5m-4.5 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0" })
      ]
    }
  ) });
}
function Go() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-chart-bar-popular",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M9 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M15 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 20h14" })
      ]
    }
  ) });
}
function Fo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-lock-access",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" }),
        /* @__PURE__ */ e.jsx("path", { d: "M9 17v1a3 3 0 0 0 6 0v-1" })
      ]
    }
  ) });
}
function Uo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-replace-user",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M21 11v-3c0 -.53 -.211 -1.039 -.586 -1.414c-.375 -.375 -.884 -.586 -1.414 -.586h-6m0 0l3 3m-3 -3l3 -3" }),
        /* @__PURE__ */ e.jsx("path", { d: "M3 13.013v3c0 .53 .211 1.039 .586 1.414c.375 .375 .884 .586 1.414 .586h6m0 0l-3 -3m3 3l-3 3" }),
        /* @__PURE__ */ e.jsx("path", { d: "M16 16.502c0 .53 .211 1.039 .586 1.414c.375 .375 .884 .586 1.414 .586c.53 0 1.039 -.211 1.414 -.586c.375 -.375 .586 -.884 .586 -1.414c0 -.53 -.211 -1.039 -.586 -1.414c-.375 -.375 -.884 -.586 -1.414 -.586c-.53 0 -1.039 .211 -1.414 .586c-.375 .375 -.586 .884 -.586 1.414z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 4.502c0 .53 .211 1.039 .586 1.414c.375 .375 .884 .586 1.414 .586c.53 0 1.039 -.211 1.414 -.586c.375 -.375 .586 -.884 .586 -1.414c0 -.53 -.211 -1.039 -.586 -1.414c-.375 -.375 -.884 -.586 -1.414 -.586c-.53 0 -1.039 .211 -1.414 .586c-.375 .375 -.586 .884 -.586 1.414z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M21 21.499c0 -.53 -.211 -1.039 -.586 -1.414c-.375 -.375 -.884 -.586 -1.414 -.586h-2c-.53 0 -1.039 .211 -1.414 .586c-.375 .375 -.586 .884 -.586 1.414" }),
        /* @__PURE__ */ e.jsx("path", { d: "M9 9.499c0 -.53 -.211 -1.039 -.586 -1.414c-.375 -.375 -.884 -.586 -1.414 -.586h-2c-.53 0 -1.039 .211 -1.414 .586c-.375 .375 -.586 .884 -.586 1.414" })
      ]
    }
  ) });
}
function Yo() {
  return /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-user-key",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M6 21v-2a4 4 0 0 1 4 -4h5" }),
        /* @__PURE__ */ e.jsx("path", { d: "M18.5 18.5l-3.5 3.5l-1.5 -1.5" }),
        /* @__PURE__ */ e.jsx("path", { d: "M18.554 18.414a2 2 0 1 1 2.828 -2.828a2 2 0 0 1 -2.828 2.828" }),
        /* @__PURE__ */ e.jsx("path", { d: "M16 19l1 1" })
      ]
    }
  );
}
function Ho() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-settings",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" })
      ]
    }
  ) });
}
function Qo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-bell",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" }),
        /* @__PURE__ */ e.jsx("path", { d: "M9 17v1a3 3 0 0 0 6 0v-1" })
      ]
    }
  ) });
}
function is({ children: a }) {
  const [t, r] = ns();
  return /* @__PURE__ */ e.jsxs("div", { className: "reload-wrapper-container", children: [
    /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        onClick: r,
        className: "reload-wrapper-button",
        children: "⟳"
      }
    ),
    /* @__PURE__ */ e.jsx("div", { children: a }, t)
  ] });
}
const P = {
  MEMBER_APP_PRIVATE_KEY: "memberAppPrivateKey",
  APP_ID: "appId",
  ECC_CURVE: "eccCurve",
  ECC_SIGNING_CURVE: "eccSigningCurve",
  APP_SECRET: "appSecret",
  MEMBER_PUBLIC_KEY: "memberPublicKey",
  MEMBER_PRIVATE_KEY: "memberPrivateKey",
  ORG_KEY: "orgKey",
  MEMBER_KEY: "memberKey",
  MEMBER_AUTH_SALT: "memberAuthSalt",
  ORG_MEMBER_ID: "orgMemberId",
  ORG_NAME: "orgName",
  BACKDOOR_PUBLIC_KEY: "backdoorPublicKey",
  ORG_ID: "orgId",
  MEMBER_ID: "memberId",
  JOINED_GROUP_KEYS: "joinedGroupKeys",
  UNJOINED_GROUP_KEYS: "unjoinedGroupKeys",
  ORG_SIGNING_PRIVATE_KEY: "orgSigningPrivateKey",
  ORG_SIGNING_PUBLIC_KEY: "orgSigningPublicKey",
  MEMBER_SIGNING_PRIVATE_KEY: "memberSigningPrivateKey",
  MEMBER_SIGNING_PUBLIC_KEY: "memberSigningPublicKey",
  MEMBER_STATUS: "memberStatus",
  USER_AUTH_SALT: "userAuthSalt",
  MEMBER_APP_ID: "memberAppId",
  ANSWER_AUTH_SALT: "authAnswerSalt",
  IS_PASSPHRASE_ACTIVE: "isPassphraseActive",
  USER_PRIVATE_KEY: "userPrivateKey",
  USER_ID: "userId",
  DEFAULT_ENCRYPTION_POLICY: "defaultEncryptionPolicy",
  DEFAULT_ENCRYPTION_MODE: "defaultEncryptionMode",
  DEFAULT_KEY_GENERATION_POLICY: "defaultKeyGenerationPolicy",
  ADMIN_PUBLIC_KEY: "adminPublicKey",
  MEMBER_APP_PUBLIC_KEY: "memberAppPublicKey",
  CREATION_APP_PUBLIC_KEY: "creationAppPublicKey",
  AUTHORIZATION_APP_PUBLIC_KEY: "authorizationAppPublicKey",
  GHOST_MEMBER_PUBLIC_KEY: "ghostMemberPublicKey",
  GHOST_MEMBER_PUBLIC_KEY_WITH_SIGNATURES: "ghostMemberPublicKeyWithSignatures",
  USER_PUBLIC_KEY: "userPublicKey",
  APP_SECRET_SALT: "appSecretSalt",
  APP_KEY_PAIR_ID: "appKeyPairId",
  ACCESS_APP_PRIVATE_KEY: "accessAppPrivateKey",
  ACCESS_APP_KEY_PAIR_ID: "accessAppPrivateKeyPairId",
  CREATION_APP_PRIVATE_KEY: "creationAppPrivateKey",
  CREATION_APP_KEY_PAIR_ID: "creationAppPrivateKeyPairId",
  AUTHORISATION_APP_PRIVATE_KEY: "authorizationAppPrivateKey",
  AUTHORISATION_APP_KEY_PAIR_ID: "authorizationAppPrivateKeyPairId",
  GHOST_MEMBER_ID: "ghostMemberId",
  IS_TWO_FA_ENABLED: "isTwoFaEnabled",
  HALF_SIGNED_MEMBER_PUBLIC_KEY: "halfSignedMemberPublicKey",
  ENCRYPTION_TYPE: "encryptionType",
  IS_CREATE_ORG_REQUEST: "isCreateOrgRequest",
  IS_VALIDATE_2FA_FOR_CREATE_MEMBER_APP: "isValidate2FAForCreateMemberApp",
  IS_VALIDATE_2FA_FOR_CREATE_MEMBER: "isValidate2FAForCreateMember",
  EMAIL_ADDRESS: "emailId",
  DECRYPTED_CHALLENGE: "decryptedChallenge",
  IS_ENCRYPTION_ENABLED: "isEncryptionEnabled",
  LAST_CHAIN_OBJECT_FOR: "lastChainObjectFor",
  CHAIN_KGP_OBJECTS_LIST: "chainKgpObjectsList",
  STATS_SYNC_TIME_DURATION: "statsSyncTimeDuration",
  STATS_SYNC_EXPIRY_TIME: "statsSyncExpiryTime",
  STATISTICS_KEY: "statisticsKey",
  ENCRYPTION_COUNT: "encryptionCount",
  DECRYPTION_COUNT: "decryptionCount",
  LOCAL_STORAGE_ENCRYPTION_KEY: "localStorageEncryptionKey",
  LOCAL_STORAGE_ENCRYPTION_HASH: "localStorageEncryptionHash",
  AUTHENTICATION_SALT: "authenticationSalt",
  LOCAL_STORAGE_ENCRYPTION_MODE: "localStorageEncryptionMode",
  SECURITY_QUESTIONS: "securityQuestions",
  LAST_LOGIN_TIME: "lastLoginTime",
  LOCAL_ENCRYPTION_VERIFICATION_STRING: "localEncryptionVerificationString",
  IS_APP_CREATED_WITH_PWD: "isAppCreatedWithPasscode",
  ENABLE_FACE_RECOGNITION: "enableFaceRecognition",
  FR_ENCRYPTION_KEY: "frEncryptionKey",
  FR_DECRYPTION_KEY: "frDecryptionKey",
  REGISTER_FACE_ID: "registerFaceId",
  VISHWAM_SECRET: "vishwamSecret",
  AUTH_PASSCODE_KEY: "authPasscodeKey",
  MEMBER_KEY_SALT: "memberKeySalt",
  LOCK_UNLOCK_EXPIRY_TIME: "lockAndUnlockExpiryTime",
  GROUP_PUBLIC_KEY: "groupPublicKey",
  MEMBER_APP_STATUS: "appStatus",
  BAYUN_SERVER_PUBLIC_KEY: "bayunServerPublicKey",
  USER_STATUS: "userStatus",
  MULTI_FACTOR_AUTH: "multiFactorAuth",
  LMS_TRANSACTION_KEY: "lmsTransactionKey",
  IS_PASSCODE_AUTH: "isPasscodeAuth",
  IS_DEVELOPER: "isDeveloper",
  DEVELOPER_KEY: "developerKey",
  DEVELOPER_KEY_KEK: "developerKeyKek",
  IS_USER: "isUser",
  IS_ADMIN: "isAdmin",
  IS_SECURITY_ADMIN: "isSecurityAdmin",
  ADMIN_PRIVATE_KEY_KEK: "adminPrivateKey_kek",
  BACKDOOR_PRIVATE_KEY_PART_KEK: "backdoorPrivateKeyPart_kek",
  IS_NEW_USER: "isNewUser",
  KEY_VALIDATION_POLICY: "keyValidationPolicy",
  ADMIN_PRIVATE_KEY: "adminPrivateKey",
  FIRST_TIME_LOG_IN: "firstTimeLogIn",
  VALIDATION_SECRET_DATA_REQUEST: "validationSecretDataRequest",
  MINIMUM_CORRECT_QUESTIONS: "minimumCorrectQuestions",
  USER_SIGNING_PUBLIC_KEY: "userSigningPublicKey",
  USER_SIGNING_PRIVATE_KEY: "userSigningPrivateKey",
  ADMIN_SIGNING_PUBLIC_KEY: "adminSigningPublicKey",
  ADMIN_SIGNING_PRIVATE_KEY: "adminSigningPrivateKey",
  BACKDOOR_SIGNING_PUBLIC_KEY: "backdoorSigningPublicKey",
  BACKDOOR_SIGNING_PRIVATE_KEY: "backdoorSigningPrivateKey",
  MEMBER_APP_SIGNING_PUBLIC_KEY: "memberAppSigningPublicKey",
  MEMBER_APP_SIGNING_PRIVATE_KEY: "memberAppSigningPrivateKey",
  SETTING_LAST_UPDATED_AT: "settingLastUpdatedAt"
}, os = {
  __isBayunAdmin: !0,
  __receiveInternal(a) {
    this.internal = a;
  }
};
var Mr, as;
typeof window < "u" && ((as = (Mr = window.BayunCore) == null ? void 0 : Mr.__grantInternalAccess) == null || as.call(Mr, os));
function se() {
  return os.internal;
}
function Vo() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-settings",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 8h4v4h-4z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M6 4l0 4" }),
        /* @__PURE__ */ e.jsx("path", { d: "M6 12l0 8" }),
        /* @__PURE__ */ e.jsx("path", { d: "M10 14h4v4h-4z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M12 4l0 10" }),
        /* @__PURE__ */ e.jsx("path", { d: "M12 18l0 2" }),
        /* @__PURE__ */ e.jsx("path", { d: "M16 5h4v4h-4z" }),
        /* @__PURE__ */ e.jsx("path", { d: "M18 4l0 1" }),
        /* @__PURE__ */ e.jsx("path", { d: "M18 9l0 11" }),
        " "
      ]
    }
  ) });
}
const _r = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAArIAAAFqCAYAAADm/LlfAAAQAElEQVR4Aez9B6AlR3kljp+vqsPN4eX83uRRDuRgbLDB2BiwjTEmB9uYaCyCMQY8whnjxftn196V12kd96f1GhswNiYMUSaIJAkkEKCcRpNevPd2qPqfr+97o5EQWUIzo+7X51Z1dXWF011Vp77qe59BuZUMlAyUDJQMlAzciwx472X/fh/87rtvGX/l//7Cea/9h68+47fedfD1r3/nbX/1in/42iXP/7Mrrn/2n162/Lw/u2rw7D//svvZP/mi/4k/utw/8sL/9Oe97iP+9Av2+z2v+pDf88qP+Z0XfMTvuOASv/uVxAUf9nsv+CD9Q+x65Yf9EB+k+0G/81fe57f/8nv8zpe925/5yn/3D/+Nj/knvPUy/4z/dY1//v++xr/gr77kn/fnl/vn/Oln/LMv+rR/wZ99xr/kb69wr/m/X+69/p+/cuuF77r2C2/9wC3v+m8fvO0333jxZ37wd//pylGth9bnXqSrTLpkoGTgO2CgFLLfAVll1JKBkoGSAaDk4FsxoELv3e++Or74Ct94G8Xrq/7687ve/tXLfuTIysbPV5udV4XVxi/3cvcLvV7ypH6anZ9k+XwyyFv9JI0Gg0SSNEeWOeQecM7ByzBHL/QXXrqbYW7TZdTizPBjOLR5qCvF9Y5+lqtIt58k6A9yrG0k2OhlBXr9nG7OsExW1tPKyno2mWVm9223rz5ytZc/ozs+9yofhS/599suf+yF7/jqjr+77Gj34ktuqF58sbfDPMvPkoGSgfuCAW3l90W+ZZ4lAyUDJQMlA6cIAxSIctGll4Z/vP9A4y3/9JWJF/23j5z2f75402P+bf+nnnHlLUd/xcXdN5ju+Os3fPTiW1d7T75pZfVBB1Z7SweXe92jK4OYohGK5bUBltcSrPYSbAxSDChoVczm8HDeF2yJqHJVv4JBnsOYgkIVhIrXAmLgFRomARwsqF2LdFfXelheJdZyHF0H87ZY2ZAhVoHDKw4Hj2a46fZ+cHDFtW860NtxzU2rjz2yFr7Eme6bjiy7C//zU9e/7N8++bUnvefGDzzgt//58vm3ffxQSzlgicq9ZKBk4K4M3IvH7AHuxdTLpEsGSgZKBkoGTjkG9u3z5oKLL6lecPEVI7/yl1cuPeX3P/TAv/n7a3707f9x6dPf97nrX3b1gfT1a7bz+jXTfPXNq/kLrrz+4E9efvVND/3SjQcWbji42rjuwBHzlRtuxY0HlnHLoTUcOtrDEQrLIysDHF3ewMpKH6vrPaS5K+A2TbKFo1ZZ4wF1BdCwY8BxG8WtULyKDQCxhXWXll+s9wZYWVvHYSrY5dUEy6spljdyhjmWweH2lQS3HR7gtkN9XH/zUVx36wquuekIrrlxufK1m45OXXvz8gNuOrjx0zct5y9bCUbfeMOgduHHrlp91Tve+7nn/sXffeXHH7PvHef/wv/6+Nyv/vlVzRdedGmoIh/lVjJQMnCvMVAK2XuN2jLhkoGSgfuQgTLre5iBfRdfEf3a313Wfe5Fl+/4uHn/D37wY7c+9T0fve6F//bZ619z5S2D37hlo7bvumX5tWuX3S/dsOKedNWNKw/59Jdu2nXVDYembji43rzh4Fpw7S1H8NUbD+LaGw/h+lsP45aDKzh0pEcxSUG5ntEaO8DKeoJVis21foIky0EtC908RStoVxXZFLGbFlo9B1pd4XU4EzjZAs9YA2MMVMx6xhlkHuu09C6v93F0bQOH1/o4wvwO0xJ8hJZgxaHlPm4/uoFbDq/hwNE+bj64imtvW8b1t6/gS9fdjs9ddb354jW3Vr9229rEZ7968PQv3rrxw1+4deO5XzvsX3vYjFx4y2r4G5+++sgF+7/4pRd89eYDT37Wf/vYQ176Z59ZfPnffrylwpalKveSgZKBe5ABcw+mVSZVMlAyUDJQMnCKMLBv3/7ghRe9t/28P9q/9OTffd8PfOBz1/7sx75y4EXX3n70tcsufiMa469LwvorjgzwjEMDPOZg351z45HettuWBxOH1/PGzYdWg7W+5zL9gBbONRymQFzrOfRTgzSzGNBd0/dTud6/ngJ9isxBbgo3yYA897iTJZa80roJhRpkAceQb7ZLcdKLhYjQcmvgeEmaOebt0EuzQign6hK9PGNYig1mvq5Ic6wMeJwJBW8Ptx1ZxUovReIt1ljma2+6HUfXM1kbmOjg0UHnlkOrs4dW0jMPrmePvW0lff6Ki199JAnfeOPR/DeuPrD+2i9+beVF1x88+pSn/9EnHvb8P/7k/DPf9vHWvv37aS4uill+lAycAAycnEUohezJed/KUpcMlAyUDNyjDKi18Bm/967u0373fbsf+1vvf9w/Lx96wX9+efDKy2/1b7i5H7+xH3Ve13PxLx9dz5+2st5/+OrGxu7Muyln0DFRUIvrlbDerEmtUUVcrSCMI1gbIggiVKMqanENkY1hKARBwWp8AGMj+EDdAEOrqYCBBcQEFK1CEWppS6UYpcVVjoFVd7TMFmKW6lRdUdczfQ3fApgG/byOVxS7iICJwtBSyx0S8JrA0CWswNA/hMAZh1xy2DhEo9NCyLol4oAoQqfbhfgUVQu0ajGa9RoqURiExtZYr66Eldlebs842vOPPrieP/NoL7jg4Jr99a8d7u+77MbVN15x7W2veO8H+s96/Js//MNPevNH9zzj9z7S3bfvuIKi3EoGSga+HQbMtxOpjFMyUDJQMnBvMFCmed8xoKLpSW/+l+YTf+s9237it/c/8ss3Hn7uZbdlv/6JG5bffNWt/d865Fq/diipvvS6lfTnbjqSPOrgSr6Hy+6TXJZvZRniMIhVC6JWj1BvxHQraDSrqNYqqFD4tZp1tBo11KsxKpUKqvEdqFXqqNfriCoxwiiCDS2MJQJTuJZ+a0PqTfkGBBnomTvgKCrBMMcPRzGLYhOKXeMLL0QEWmARi2H6FsY6GIrVwqXfqqiNAKMIDWxkUaV4jVh+WPCEYZlZD5Zdz411W2hUAzQrETq1GgVtHY1aHZUoBg28kqZi1/pZZXkjax3tu8lDG+nptxzZ+KEDK4Nn0Fr7iusOJq+/6oajv/O5625982duuf2NH3DvfcGP/PZ7H/oTv/3O2Rde+M4acyz3koGSgW/BgPkW58vTJQMlAyUDJQOnCAMqXp+5792tn/it/9h1ZftTT+jnY7+6Ypp/cFti3nKgH71u1dV/YcO0nrDqKg9YSYLF9SwYySSu952JN5LMprmIQC2lHnmaIhSPinEIXFK4lUAYliFiWEhLJnwCa3LCQ5AXMLRoWgLeFcdQPyFUnMYCCtDC6n1OS6yAWRDm62BoCuYlvDOuAO2nTM8xHsHrDXEsTP2e0bjrO7aGtdB86MAIivIFTMwqWBYLT93qEfKkz9KiTMV1LF8YWTifgZob4lJETDtmISO9luGhGATWQkSQ5zlcbpDlgiQRGWTGpi6IEx/UB5kdGeSyfWPgHpjl4Y9v5MELbl/LXnd0zb11Nav94fVR5ZVP+S8f+vEfe8Pbdzx138WNfftKay3KTRkocRcGzF2Oy8OSgZKBkoGSgVOAAe+9XHTRpeELaHV91Mv+ett5L//7H3xP/30v/VK/8l9vXq/8ry8fTP/o9nV5+aF1/1OrA/vQvgu25zbu2IDG1jC2UVQxQRBIaANEhKWF1HC5X8TCS0D5RpmYebiMYo3I0ww5RV+eZXB5Sn9CrUq/y+gmFH93IKPgyylyVax6Ls+DqSmGx/md2BcRiMidwqgZj4Wpf3jSFc4wpoNQKBcBd/pwxZGI8HzhLT68p8ql9VYPqEkBHmvYEIzLc/p+rX7zTH/XVl2fO3jW29H0mlOwFvXPPQo/jzV+wRc5M+RLggBBEMISgY0RhJHEUd0EUc3asBbCVNqpC7evp/ZhRzbkabev2lffcCR729G8/mc3JI23vrf3Ly96wC9f/MhHvPYdC8/+68/X9+33gZa3RMnA/Z2BUsje35+Asv4lA9+KgfL8ScXA2959dfxrf/eR7pPf+H93/9+bbn3cl1drv7xamfjDZT/yX796qP/a647mT71l3f7AShbvOLSWtNc3EpskGdSCWeGIUAsF7cgfQzMCGoGgZg1U0BoKWqEQM7YKD0tBGAIuIHixvv9Kw6FnahBLeZofQ/HPDGjtVNfZFJ6WWicUuYzhKHYVlMZQMDFy7qCicQtexaVjsBd+KAxtvL5AcU7P+5waNAc/NqH+40HBynjDNMGyy53gKUQVcAKFsC5bMJv+LResozMhMiFMgIzIaY1VaN0VwjBjDKy15G4TYYA4UoSoxRXUK3UeVxFFFcBGGJDL9QRytIf2wTW348aV9FHXH0qffv1R/7ojrvJHh7Po9z/3xQMv/Nf3vOuRT/7tf57fd/EVjfKfMqDc7scMsOe5H9e+rHrJQMlAycApwMBFl14a/slHruv+6t98fs9/fOqqx33qy6u/uBaMvmE5r/3mcmpfdttq/mNHe/k5G6mZ9WGt0cucOXh0lYZFykaaDlUICi2Y1KsIKQ0rcIiRoGZcgdB6BFZgjYEKM7XIQtQfwUhE8UkxS0EHBBCxkAICHHMFHtyEYQbwdBWa1vEQEYgMoeFiDRQqBE1gUbgsAxQ8Z+jqeUPBeMylvwjnua9zheXT8GNuBGYAYa3VNazLEAGsxmGdRCyEMLAADIWvKVz1g+HOMJyu+o+HiEDkDmhZFAEvj1iGkNdZa1kVA3XBcnuxZN4i5YQgcQbrAyBFZHJTaaxnwdyhtfwBRzbw5ERqr7b16d9eNdOv+eAVNz71Tz7/zgc9648+PH3hO2+u8V4KC1ju9zEDZfbfPwbM9y+rMqeSgZKBkoGSgXuKAbXC7Xv7NZ1n/6/LT/ur/3fbj/7Vv13xCx/9yqF9t6fNC3vByMsP9oMnryTmHAqhqSiuV2u1msShRURpVA0dRhoh9B1XK4byjDJTrZk5TYE5raWpKqgUyBIig2QEl9DVajq0ZjpaSwFqX3DVHR5S+IfHwjCCYWDKCsc8FDnDHIFNCM8rNI7C8xgUczAWXgy9Q8AIIIQFVE8KFbdYnqP4k7vCqlgl7s7VsOOgeYB5KdS/BT1WaH2OBwsFAfMlIIaSH5wMeGS08h4PikkosLkJ5SnIbwGXAwoe62sIel3KyYQjkUwGxzgQQRAEgBemIqhWqxjpdKRerdayQTZz8MjqQ2843H/mmh177Uow9hufv3H1V9794U//zE/9wQce9Ir/9fFJ/RUKlFvJwP2AAXM/qGNZxZKB+wEDZRXvLwzs3++DV//15yf+8dr3PvTdn/zic6647vBrjwyCfQfXzQU3Hew/+eYjG+ceXMnmuDzdTHJrB6kHrOESdgXj3XbxLftYcrh0A2FgYDetggV/FE2ecBRpipyyLYcvRJkKM2FSwoiWEk4Ieo/tIjxjjh0WHr1G0xMn2ILPBD5jmkSWASnLl2WObl5AX3NI05T+FIPBAD2iT/SSAdRdH/Sx0ethrd+jhQW5/gAAEABJREFUxTLBRj+5i9tHj2H9/qbbS4bHdPX6QT8t0kkGGfpZikGao5cmhavHKQuVaP50c4pNtwlPMarQY3VBhSsUoNZTehKWNd6CMK4CvFbheV6hftDvfAadFOix0K+S2DC8AEnm7ULA+1KrVlCvVVGv13jfasW9cswTFL3WhjZHOHLrkfXdtx7uPWbNVX9+VWq/dvWtya9/6MpbXvyl6295/Ev+4pPz+qoJi1buJQOnLAN36XZO2XqWFSsZKBkoGTipGbjwoktrP/9nl+z8n1/4xBM+d+PKy2/uV16XB41X9NP8p/qJOydJ3VSa+VqaeLO+1keWeopHVjl3CFSY0tIK0NLqE9QqgnajBsMRwPBDhBLMRije+TQV5LZaIOPSukLDPa2iliIroIANxdGam/F6gnLKbMIaB4WRnDZLilcP8BLASQFPEYvcwGe2QE4xm+YeCYXs8RhQXOpxP8koMDP0KTT7FLK9pIc+MXQpbBnWT1IK04Thd7i9hOJ1kKJw1U/0KU63MKBIVX9KK3OSDZDmyTEk6ncpUiLzGfLj4Fh3hX4pDT5FSOt2JBnuimMcsPKGUFGroOTltID1L9gBCi6RMZ0MVlIEhn7JEfIa/RUFuIz85YztoNcHvAehNdA0PUV4sr6MCvRFDx+vrK6P3n6kt3stDx47CEdetGa7v37Z9b1Xv+PSa5/y1P/60T2c/NRRbndmoDw6JRgwp0QtykqUDJQMlAycigx4Ly/+k3d1n/NHH3zYe66+9qWXXnnwN754/cobrjuUvPDgOh6z3vdLSZK3TBCEQilkbYharYEwDGHpBzcRA7XuFZY8oLB0ZhRyvf46NKyAp0zKqTW9oVRDsVSeeo8MhhDkFFaOxzlygEKLKhQejmBcCDzz2MJQcjGM8cGNl1KMMdRDY8LQoqhWTNCiaY1BwGstz1hGDOAxRE43R0SBHJscIQVeTIT0VyiiI5YhovCLeRwZz3gOEf2xzRDTjehGvFbjKGIK7GgTsRXGBdQNKEQDCtHjYZl2wLgKoVhVwSrKAssrhGEZoZtaoAvXg7RtQuCo2TWYlBYxvR5oXLEAhahi65xj+p7CWa2zQsGs6WPTiisuhyIQkAvmSlGb87558iciEBFUwwBaNlYJzXodtUbTOolqG6lMriX2AQfW/XNuXM5ee/VNR37jQ5/78ot/4DUX/+DT/3D/2L59WmItWImSgZOfAXPyV6GsQcnAScNAWdCSgW+LgYsv9vY5b33/7JN+//0/+uUDtVd/6dbsd46m9QuW183PLC8n5w428vHeer+a5qlRYWSsRYVL0LVarRCxcRhBrXdWAhhKnTSjKDIBnLcIwgocLDzPeVVUjGFEYCgq6UBhjMASgAcYWwVsTqGVU2QltFQmFGAJBVUvA3qZwXoiBTYGDv3U0boJ0BAM7ynyKDz1Hw4EYQ6ulFNoo0CzJmhULDr1CGPtGia6TYx31K1jeqRB1DBLd36kjqXxFnZMtLBzso2dU03smm5h91SrCN823kCBiQa20388lhh3+0wb26fbWJpqY3asjslOxPxijLciTLermG1VMUN3ulWBYqIZY7QWol21GKlX0K5XWc4K9J88hEFAngKAnOXOIKG7kQs5AOvvsDbI6OYF+rSI98n7gEQkzoOHyBwKeLEwAe+BNXChoQgWOAF4mmmj4I3amXMGoY7mPcjBCYCB5f1TGAYpbBQiYJmiKEKBIEQYBRCWa5Bm4UY/a68PcMbhDfzkwX7wigODYN9Vt6296kN432N+7HffPc77Iyi3koGTnAFzkpe/LH7JQMlAycApwYCKCn2f8af3/eP2f7jug0+9LYn2HepXf/tIFr/4SBb+wHoWTA1cUE2cDaghxVOECgWLo2zB5sY0KIJyyk8HiKfoAmGgmlRwxyYUUgUopKCKaFNCiQhE5FjEIDDQd2hFhmEZrYQZ1VjKZfpjGCRc2t/AoLeKQX8D2WCD4msAuD4tqTkq1qNRNRilQBzvVDA+UsUEMd6tYHqsgsXJBnbNj2DPwij2Lo1h70IXexZHcNrSKM7cPolzdk7j/N0zOH/vHB502iwedPoCHnw6/Xvn8bAz5vEQQt2HnT706/FDN/0apnEVD9w7g/N2T+PMHRM4fWEEu+c6xCh2L4xhz8Ik9i5OYdfCBHbMjmJ+so25sTamunWiQZFdZ/mraMVBUR/9JxBxKDCg0PQemb660O+jTwwGAyQ8VuR5XvyubGH1pkVV7w+J4T3iNQ68TxSztLd6TiqgMBS1mqryzXsjIhAR4Nj9scWxcCKi8HwGFBqDtxtCwczZCoxew3POiaS5tUlmq73czm7k8aPWXOUXj/rK76xkrV//4Tf+22Of+rsfHt+3zxucsFtZsJKBb85A+fB+c37KsyUDJQMlA/cqAxQ38pa//nz9Ca//+3P+9ZLPv+j2JPij245mv33LkcGzD/ezB6wkeZeWv8BZKqcwhIljSBwBtL55iQEJKXMC5Cpc4On3FEoUs7SegjbDArSgesdUuDRtNiEUpUL14ylkPa2mhUu/holIIZgM9Y2laFIYhAglQmAiRKZKQRejHlKkBgkaNkUjIMIMzThHp+rRrQnadEcbBlPtCmZH61igQFya6mBpkphqYsdkFXvnazhzWwvn7hjFOTvGcNb2kQLn8PgBeybxwNOm8aAzZvDQs+bwsHMWCjzk7EU89NwFPPzMeTySeMSdMIdHMu4jzpzDD5y9gEcx7g+cNY9HMM7DKGYfvHMCD9jexVlLIxTL4zht+wzO2DmHM3fN47Qds9hNQbtzfgxLs10s0pK7bbaDJbqz43VajEOM1Q1GWLfRmsVEo4aRShXtIELDWNTFoE7reINW0loYIDZSIBSQO5C7ISx5NwC8VACpAeRTCn8IsQZiiMDBmaxALjl4R5F5x/tshoDA0CqskFwAR3gPw+dA75uBRRzERIQwiCUMq2JsZJ03o/2+e/DRdfeLR/L6/++qAyt/8J61tz/9sW/4x137/vKaij6PKLeSgZOIAXMSlbUsasnA94WBMpOSge8HA/r6wJs/envzZ37vP/Z88Npbn7mO7puOptVfuW3FPfaWo70dK31XWetlXKr3FDMGAQVTpV5DXKsijCIEUQhQzAiXm1W4CIUMRUghYqlqeCqDo/wp/PRZeIgIVOAIBapek2UJ0nSAQZYiSftQK6JiMOjRwrpeWFgT+n2aq90QkVCsBQEalRitasgl+AATLYu5boT58SqWJurYrmJ1ooEFYgf926Y7WFKXS/vbJlvYNtUl2thJQbtjiseTTWyfaDKsXkDDtlPkLk20sJ3nlqbqWJqIsTgREBYL46Zwl8YsXfUb5qUIsDROTIQ8DrFEd3HS0hUsTgLbJgRLkxVsm9T0GtjG8unrBotTLB/zW5hq8HyH4rVVuNtY3iWWfVHLSP+Owm1h23QD22ea2MH4i0xL01lgvRfHauSggZluDePtGGONGJ2KRTOyqAZmKGTVKpvlcCl5pyU77afkOCfS4otpwy+35ejnKVJOODyF8DFYAfRYAE/BzA/e66FF2FO8qjWW+hhDOKhYDkOLmBOfarWGaqWOOKrzGQgxSByWN5L6kY1875FEnrLmG29Yzeq/8R+fu+Rnn/+29+58y3s+X9/nvUG5lQycBAyUD+pJcJPKIpYMlAycOgyogH3rxTeM/J+vfuj8t//zx3/uqIy8/vZ+5TVHssqPrLn60loeVvs+xlo/B/UGrW++qLwYWtsoZMQ4FKB1LuCZIAeobahxPEUMz1G06n/N8qpotIcnTGBhwohxAl4bwJqYCGFMABELkaEgyl0KR3HrkgHFVh+SJxSvORqRQaceY7xTw/RYBzPjbah1dedcC2csdnHuzik8+LQFPOysbXjIWUt44BkLeMBp8ziPy/9n75zGGdvGsXOui22bonEobjvYPj2CudEGJlsxxmoRxhsR9B3VceY1WgvRqghaIdAMgJoAsQcqGCLiccXQb+9AFADUjcdQfFGK8dTVcGpLtOoBupofxeYEMdY0YBEwVgfzBq3HMebGqlAhvo1idWmigaXJGnbMtnDm9nGcs2sK5+6ewtm7JnD+nnHWc4wW4wk8+OwZPPD0aZyzexJnLE1g99wIdsyNYX6yi6lOAyOchDSiGFVjEPKemdxDJwgu5YSDohW5w9ZmJIA3nHoQsAGE909o6TXWQgpBSyKMwLFuw2v0WkdrrIPAg6cKV/0FGE+EPp7IKXr1lyJS5re20Wc+UfPIRrb7yCB48qA6/pqvHQ5e9c4P3/ST1/7xx07b97dXt4bpf8vPMkLJwH3GgLnPci4zLhkoGSgZuB8xsI8Wrgv+7JKRv77qXQ9+x2e+8Pyv3NZ7fT8Yec31B9aefKQvOxOp1FZ7DpV6F61Ot/jyThyEiCh8rPeACsysTzeFviZgKWRNnsPS6mqdQ3FMsSJC1bLJa8bwjH5H8ZJ5IKWfxlXQKIjMCQyvDo1FRLFUCSwUEYVSlSpRxWsjFrRrBmOtADOj1cJaqUvtu5bGsHtpHGdtn8JZu2ZwHkXsA8/cgQedtYgHnjmHB5w+y7BZLtlPcvl+ArvmRikGW7RYVjE7UmFaMWZowZzo1jDSrFEoW9QCoKZ5h8JyGMQWrJOnmAby1CMdeCR9T0sx0XdIBo6WRY9+4jEY0IqZ5JtuyvCU4UQ/wUY/Q5/XJYyX5x6BAbkNaKGMQO2MRgjmN4Qet6vASCOgpTmiAK1gqhuzvDUsTjaxc7bL+kzi9G0ERe3Ze8Zw/mkTeOBZc3jwWQt40JnzrPcMztZ3cSnud8+P85oRLEx1mEYdk50KxpoVdOsh9MtkrSpQj4CqBe+BsM4GURBwgmFodjWFts1Y5gIuR0roT4J53nseAXDgbTwGb8mXyQHJKGQzOJcUyPncZHkfOS29eo0NDeI4RLvdhOczVG+2DMJK82hfTrvhaPq025LgtZ+9Zu217/zMF57+5N9/71kvvOjSGsqtZOAEZcCcoOUqi1Uy8M0ZKM+WDJxEDFxw8SXVm/7HJ878wi29Zx4cNF5z68C89Ggijz24vLHz6EqvSRsa+r0EtVoNFVpOe6srxfJ9JQQq7KVDnyPwGSyXpm2e0a/HKd0UluGB5BSlnrLUQ0QAb+F4lDtL0SqgzuPSdV5gg9a/HsVLQjXriMCBQsqiGVcwyvynu03MjXewNDOC7TNdokU0sW26hqWpKhanImybjLCd/rnJOuZpylRROjViQL1GsQZMtIHxJkBjJGjAxQj9nTqgwo06Do0YqBFRCFA/g4UHtXaBLWEGMRRyQsHtoeJbkVCNF6AiTzLBepJtwg1dWjfXacbeQi8D+qlDjxevs669HEiYmePkwFA000CJQDwi3AH9IpeK6mqAQmRqWbXM7RpAajDKuo11BJMdU9SLVGFqxGJ61GJmLMAsMTce0hJbxcJkhahSBNfIX4NW3TZ2zrWxa75TuNtnmjwfY3IkwmjDoMmbXdVyOQ9XiPecAiqRtUQAABAASURBVD7HgGJ8MEiRJH2k2YC89OB9CmccVLzSFEsOPbzwZvLOez4TCuEkB3w2hPHU9ay9mAxBCMSRKZ6fDq3fAa/Tn2SDjW3iw85tR9MzDvTlJw+mlQu+fCD71S/eePAnn/3fPrFNv4yIcisZOMEYMCdYecrilAyUDJQMnFIM/Pwf79/5qc/c+vSrbk9efdtG9JJVX3nsWhYsuqBSo6ASSzWXUJx6Wl0dBcjqylF0W7SUUbBYCk7DMEtBEpCVkGrP0hpnaKUTih3PcMDzjC8ErC5HwxsIqFR8ABHL0xaO8XOmleUJLXAUQD5heELxatGhYhtrVTA72sLidBc7aUU8Y8cszto5hwecsYhz987jrF3T2Ls0XgjaRS6zz43FFG8RBWuMkWaMds0W4pRGPsQGiCxQIWggpFDEHQAovAHVVQoeglVSzcpAHgmLpQ7doaBlDdVPxanfZ9qC47GeF1qSjQkwdCMI/cUxXfAcYOBUEHthwkZTJgDhoYKakTH8naHneC8CIad0tQ53RQAUdarQ+hmznqQQ1VAofA3FukWXFt3xFkXteA0Lk42Ct92LbZy+YxRn75nEOXuncP7eaZytryHsmMDuhQ6WptqYHanT+l1hGiHqYQBw0uEJdZGlxb0TWmVVlLJa8MoDS+8MC0G/VsyLCloc2wyPDYW71lXfmyWjAC31wudIRIp4aZqiEsXob2wgDEMEQWjEVpqZj3YmqD7p6CB4zVW3rL7qHZ+49gnPfPP+OVpow+LC8qNk4ARgwJwAZSiLUDJQMlAycMox8PK//Xjrca//l0dddv36r6pl69aV7CePprJrJckbCGNj4pBL3CFqNLuGVEqqW0ChWa0EFBSrlCceoNgABavC5w7Gg1rFFsghUAGTMjADkFOsFGG0xubewJoIoYlhKFYCnq9SXaoVNA5zWnsdxtoBpjoRZkerWBprYmmijh1TreLdzjO3TVBkzeDMnZOFgN0x28HSVAP6pSaNr68ajKgFsRpQABkYCuqcls+Uy/+Dvke/5zAgUi7/ZzQHZ7SS5lmOjGI6pxDzCtaNegoqTlVnOo5Gx7tMFGJRQCuufhMIFOpXWAHuDMPjIQIxCCjwQiIKDEJGpKPJgtquoBbk0zPe8SjoJrc5PY7IybvLHLR+GS27aZIjYZ2Sfo7BBjBY90g2HHLWWzKPkOlVeTPr5KYRC0ZaFrPjMZZmatg518DuxQbO2NnGuaeNk99RnLbUxZ75Dq21TXLcxNxYFZOtkGKY13KCoL8MUQ089P7FNF9H1iJknbz3MKK/VgE4CEgM3YCPigGKZ8DzmM+FA7QenuSKPhewMODG45y+bHPCkyYJ6nwWg3yAThygRpFesWIZt5X64MyVgXnGTSvutZcfTF992XVrP/JTv/u+0X37mCCTKveSgfuSAT6j92X2Zd6nNgNl7UoG7n8MXHzxxfYpv/Ufu75ybe8Fy779hpWk8nOrPdm72suagzS1KcWcp/g0RmDYA1sKLFUL1CYYbh4iMvTyUwULNR+G4sRAuBAOwtuQC8UUUd5joKBQ7HOpfWMw4HL0AFm/R6uhA/UU2lWLsXqA6U6FYrRWLHNvn25w+bvG4yrmJ2LMT9a5BF4fiik9HjOYGwdm6U51LUabAbrVsLDiNgJBbAFWgeXxLJuj1TdDRstemibIkxSFy7oWlmAK14yCMFdBSKg/Y1hOa7NzGYXW1yPjOVCKOaESuxuX1BS74eddwaBCrG65wiIKhZsULo6do+4Ei8Oy45jrclpxc+bMbPPCku15TpFDy69lV1eRpYKcyBLQBesPgNdqPmo5r3NS0iBRLfLWrYXoksOJdohJTiAmyek8RevCeAOLEy3ehzrB+0Errlq9t/H+bJ9pYWm6zXvTwXS3gfF2Hd16hfc0QMh7nvJeD3p99NY3sLHRR9JLkGmFYHhfwk0EgOpNilsoWC9/rF4GKXlxBEvO58XwvlpCUKFoVoiI1itY72edIxv5+QfW3LMP9PCGry3jpR9K//ns0jqLcruPGTD3cf5l9iUDJQMlA6cEA/u8N8/+Hx+b+K+XVn/qsLTfdCRrvqKXRz+UpNLIUxegeFUgowTNKBgyiowMKl5V1HoyUEAAT+HgeNbT2uZMACcRchsTIXJaWTMJ4eh6hqe0uKYUtCnjJs5TPGYUUg4Wjkv7Hi1qmIlagPmRGNspVPUXBh7MZe2HnjGLB54xg3P3jOO0nSPYudjB4kwNsxMVTHYDjNSBZhVMA4gNEG0ipBtQJFnmZyViPQwMKyHCExAWfuh6sfBU6XdyGQbG3YKe4xVMzeuVanT9xi6FmCGE2HLFg9cI87wDypsCRUoMv5MLxr8D2NyYDJwwGR6rewwsmSuYpLAt/AE8Ajj6vZjCD3VZJk84z0SYn/C8pRvwWs5X+CkEEIggZhRFxQCcW6AeAiO8PxOdKicNTU4wWti92MVZuydw3ulTxZfI9Atk5+6dwWnbprBjZpTxRjDWaKAWRBSzOSTPoL8ykQ8SCnIeu2Huhs+JIIDwiduC8RHLUiEPMcNDGMaB3hfCg3XytOJ6kAyBTqDoK1xH07l3Ig4mcJBumvuHrKV40Zo0Lrz8ulue+pjXv3N2X2mdVbpK3AcMmPsgzzLLkoGSgZKBU4YBDvjyK3+5v/PuV/3do79wzcq+I672m9fe3v/powO/lOQmNEEolTjksm3M5WGDiGZMtdaBlkjvc1oj3aZYAFQMOVrNHIWio0hyoHCi6yEAw0AhOIwjhaACNxE953hxDutTCs8M7QrQrQmteCHmaeHbNtnE7tk2zlgcwzm7ZnHennmcu2sau5cmsG1+hAK2jklaa9t1Q/Gaw7Bsrp+hv5Zx6TxDv5dzGd1h0HdIi9cENDsPaLm84aeFYfmstbAmxJZrjCnCC5d+HAcNE8oqxsDQtV/nbolW44VWVMHxLhgb3JywLJvgIbRUdwc9R5ag8dVfgNcpfZrUllv4eZKnNosrdIcArefGWDAA6hd6g4BeutagCMbm5lmIPAUttR5Z4jF8FcGhv+5pQXXYWPVI+4ycATHTbdcijPMezE+2sHthBGfsmOB9msS5e6d5r2Zx+vYJ6H8g2zYzgoXxFqZ4k9uRoBU61K1DbDJKVodQPOAd880gLKACMMzIQHgMPl/CY1FOWWl9hxbc+BzTmCwYWqlZZmdoreUJPoPGhojjuPgyYq1SlTi01phw+sBq9mPr0vqd2zbwe/+68f8e/8O/8y+T+vNyelWJkoHvFwPm+5VRmc8Jy0BZsJKBkoHvkoG/3H9N5YK///K2y29IfnbDNV97uC9PWx5gT98jXl5Zg+NfYIQCNkQtihCr0ANlBbWGUABSOUCorHIIY5oCnmJDAVpjc8YtQNGRUxnlXKrXb60nVEBZ0kcgORqhYJTLzdMjNSxQBOm34ncvdLGXlr1dc00o9DdQi3dcx5uYG61hqgNQC6HbELSrAZpcAq/FBtXQIgwEFtyYHwgVOE6XollmOlBkLHuWC5IM0OV3Gux4gUDkDgCil39TWMaxFFaFq/67QLkxrLswb0Pc1VVhymAcDyfA3aGIw3Pqbl3H4uLuAAMoHCPfCQzWax0ETv0CkAZQ8w2hxwxXMZhqBB57jcs6ONYzyw3SjLwldBOB8qb5h8YgCixqseW9EFppBeMNFPdppgvMjQkWJ2tYmqpjx3QLO2Y72L0wir2LHZy2NEqBO4Lt0x3MjtUx0gpp6fWwJkPG5yQd9JGmA2RZUkAnT3pPFeJSiL7CwQkVuHmtNK20uQnh+fw5ieA4QQGPgyDk82sQm7z4tQMqZdigFt16eGPpcN8/eS2v/9aBQ3jpWz7xT+e/4M0fbe7z3jDJci8ZuNcZKB+0e53iMoOSgZKBU42Bffv3B6/4+8sn/+LfPvf4D3/+K686sCKvSG3tkUluRvu9gcmTAYKAwpQiwYuDCEULPIWLg/egeDAUA5ayQYpzltLRMk5A0SAyDAO3gOImNAaBAePm8BQeWbqBNFmnjthAlQKkExnMjVSxd2Ec5+2dw4PPWiIW8KAz5lB8WWtxHNtmOpgZa2CkWaFYBQUwAAewaLRy0i3KxDzoWgjMZhlEBBADGEuwDixLLmZTvAl0ExFwV28Brd8WioBv8lGIdJ7X+OpX904QnvwWu7DMx0dRwXv8sfq3wjSuQsOKpHmt533Z3NXB8flrvGMoLtg6Grqelk+nRA4Pi88tLtTdEtTqL0AaQTpJIYR+lXoK3n5YFswwc8P7QgMrIroBJwoVlrERAdSomO6GmJ+sYs/iCM7ePYlHnLuT2I4Hn71Iy+0sdjJ8aqyKViNEhZbaPF1Hmm8gLX5HNmX9mKjmYwX6ow5Cv4jA8L4qRAT6YBSfVNm2OAY58cNnN3d8Zjx4mVajCIcJIKbS2kjlnNRWn9+T6msvP3j4KZ/6vXfvfN5f7q8wwXIvGbhXGWCTulfTLxMvGSgZKBk4pRi48J2X1j7/sbXzP/ixy3/pcFb59bWs+nPrCfYO+llVv9wzNdZEux5QLCasd0aZ46E+ilykzsL5kOEBQJVjYPknhKcw8ACFqRCea9KK4vUDLvPDJxSzrhAnDVpQu1Q2E60YkxQss50Y2yhSd021cfr8CM5YHKWobWMnrbHbZtuYofAZ71bQaVQQxwbUShTCALV24TIr5BRMeUahmhv6CZbNUWEpcloTM0qgIYDC+mgBnoa1wnqC5R9CHAphrMLR4g4/vd9w90KRJEyPYLZKy9eBRSjCjnc1Qc3DsmxbYBJQWFJ5PIRxFLqMrijie0/Oc8Z3dD3F2SaYsKahsAY4BgEF350hJMHwapaeV3loXRRbJKjIVeRwUDjW1ZMcbwE+CiDtSD2g1nb9jlZOoZinObIB4/d5ZT/nrc8Q5h58pNCMHUZoRZ8eC7Bzvom929pEF6dtH8WupTaWeL9nJ5sYH43R7SoqaLWrqNVDRDFgwhywKZwM+BwmzN8XeSuvLBECltJy8mU4YbI5S8eHwxTHOfkB62eQC2OZCJ5WWn03V7981m42yU1g13v5jAsaP3o0kQu+cnP/5Z/5zA2PfdLvvG9y3z4SRYbKvWTg3mCAzfTeSLZM855moEyvZKBk4L5lQAfjl//Fh8cv+fQtj7tp2b3cNCZ+cSMLz1tdT0dgI1Op1lEs/acJLNWPtRYiFo5CR+HpgsfGGIoCR/WSwdKiZ4iiZhRWnnA5kFK4JFmG9fVV9PqryLMBQknRqBhMdCLMT7SwnWvOe+a72Dvbxc7pJpYmG5gvXhuIMN6yGGkGXKYGapFFhSZdGwiEGeU500+H4Gozl5+LohQCl9kzBnfqDtHysqxFeUUoXAR0cNdNr6HxDgr1K+4a5xsdexmeKcQfPNQ9HpROjOChAlD9KnQZwGP9VHh+OPJJh7uBZ6nvDmC4Ywww7tAFhi51JdRv+DncNc1NH71anzvgydMd2OKjuG8koPhSFCPrsaag3JFCiDUEoPX14ugyYfiCTxGNyXNnps+2AAAQAElEQVS8jkkg573XXx5IkhRZRlFLYev1oeBzYpAjkAzVCGjWwHsM6M+ozdAiPzvOZ2CqgR0Us/oPF/bMjxZ+fS70tZMOlXBMda9W/cFgA+sbGxjwWU00Dz5rmrcTwzJZWLoBJynCfIX5WiNgEM/xOSCT1NvInEetWoXQzTgrqlRq8BKaforG4Q13emprT1tz9Quuue3gM6+I/2P3Uy++2A5rWn6WDNyzDJh7NrkytZKBkoGSgVOPgbdefEP1w+6fz/vg5279+dvT5isG4fiPHx3ITJpnQRCC4iNHn4LAmwhOKsh8BNga/REHfx2/VWLlgEsgeR8WKazV4wECa3js4byHsSEkDJGL0FIGCgPL6wURDbjtRgwVKztnR3Dm9gmcf9oMHrBnEqfNtzA/FmOS4rXTsKhHQGhBuQEmAAgAR8DrB2AEBYSHhvHEAApwU6GooI5F4fIaFgvihUZGAgCjU4APXT1XxGOgXrMFDTsevOxud2H6wrS/EVCUXoBjLo5tmr5nuGfh1XX03wW487Epjrfiq+tYmztw9/kcy5Ceu5aTQcUuLIMhmVYsUzQFNC4zJPlM1zGak4JHIUl6TmEYrFC/pgGmYWwACQIgipCpCqY/Z4qO1xk+bIENILyO+hLUmaCRHZEFWpysTDdj7Bxr4Gw+Iw/cPoaH7p7CedvGcNpsB0vjLQrfKmLG1evBNFU0O6bmJKB11iBzFo6WVm+ZNyy8EUAcPJ9Xx2dXAZ9DRGC0bBhuhscqZiOWP09TVOJGMMjsWGIbDx2E3V/82lF5xVcuMY9+5ts+3hpeUX6WDNxzDGgbuudSK1MqGSgZKBk4xRjQL678f5/81ONuXpZXusrkC1d68rBDK/1uENVMRLERUjUGFBF20wILCEUp9YsDPM1c3oMiEKCBC5YfwrhiDUSEQsFS63jklArUc/zMKU4yCsUcEU2FtcijVTUYbYbQ3x+dHa0Wlti9SxM4jdg+N4b56Q4mRxpoUcGqSGEiUEtrkgDUFAVocKPYZnlYFnBj1hQi9Nxl13DFXYKLQ+G1d0Vx4j78oDYkfwJ1v3UxpIjiMIyvLui/A7iXtmG+KPICt61jYItPHLdpXQpofBPAiz4jppjYqDVd76XeV73HgwGg91ly8HkRtCsxLfZVLOqX/mbHcPriJPYuTGAn/QuTHcyNNmjBraJDk26DD0s1BCLrEFCsWpZBhNzwPtPIynz5vEgRCDDcULiKCL0EyB7jqeV5Cypm1YobUmgX7SKuSBDWqhuJ3bmamaf1fPy6q6675bk//tv/ugivTzvKrWTgHmHA3COplIkMGSg/SwZKBk4ZBjhAy0/se8fC5w7c+vRVF7xyZT17wqHbDy0mvY24ZrxEHPxDitIgCCgKDSxViSkG+AzWKRJY7wtQHlAAWDgxFK0GiRcMYLGRGaxScK4nOZd5cxq7MlRoqR1tBFgYq2HndIsW1xGcPj+G3bNd7JhqY4kiZX6sgqkuMNIRtFohajWLMBTmAVA7U7T6ArpErXBUJiwK9QOKONQkUFCXFMdbLsrthGJA75FC78/W/dN7qfd0CPA+D++5iMCEQKUCNBpAty0YHbGYHK1idqKDbTMj2Dk/ij2LE9i9MIKdcx0sTTQw3YxQD3KEwgcx7SHtb2BAhZxyhcHxOXXeUtRSKhjLZ8ViazMQPmuOz5TnRM0x2EG0DRgg5IRNBW1VXz0QCfr9QWe9nz5yI/EvPXBo8Iofeu07HnDBWy+p8qJyLxn4nhkw33MKZQIlAyUDJQOnEAMqYJ944Ttr57/i/zzm2lX3xuU0em0ujUdU651WpVIzMa1kVtd11SzmfDGQQ92cAznXeoufNAL9BTJa3VzBDjUBQwwta5bLuJaC1tIFl3NzipGcspYiNnRQEbudgvXM7ZN42Jk78MhzduIR5+3EA/YsYg+ta7NcOm5UAMNkmR3UQqdQAavQzESEQlVh6BqICIECOMG2sjjfHgO8hcX9E5HinqqF1BgAguIZdJw86asC+iwo+DjC8ByNrxjrWCzNtHDWrhk89KztePi5u4mdOGfHNHYwfLIdohVmCJHweU2h79EyG8BaOAEcDAEKWgw3fd69Z9a2OM7pE4Y5fQB9DvDBFLrrq2tMwiKKqwITRSmCXQNEzzvUS37nkptufvZDXv63c08t351FuX1vDJjv7fLy6pKBkoGSgVOHgYsu9eGTL3zHjsN5+IJ+2P3NDd/42bUk3L7R9zaK61KttxHHNCR5U4hPX6hTjvQctIVDvX5xy/KwcOGhrqdkpTiGQsf5XAd8ylYJLOJKhEY9xkgrxninipmRChYmatg13aQltsul4VGcttjF7rkqlqYiTHQCNGIUVt4szYtlZRUtmq4Cm1shQuhXoaPYOmZQsXsPlgfQ8LsDyu2EYGDrPh1fGL1fek8VYlDcQ6hiJfQZy/Icaeagz0eWeD5pQC0ExprA/BiwcybAGYsNnLk0wmesg1209G+jZXZ2pIoJotuI+EyG0H/iETCzIk0K0zz3fGbujCJfsSwDn34WxhTPFePow8hrIq5YiAjCMEal3oQ3VbM68N21xPzgSlp51VHTfs01n2089Nlv+Xwd5VYy8F0yYL7L607iy8qilwyUDJQM3JkBDtby5o9e1fz3973vIben0UsOr8tLNlz44OW1tGVsBSaIoQI0GaQQtcjGFRphbTGAiwjdO/yguBWRIgNjDM8JBUBOy2mGdNBDMujDpQnFaI5OzWC6U6FVrIvTFkZx2tIU9nD5d2myXYSPNww6VaARApEFDFMVigW1fOkvJOQ0uykcxTFPfd1+d0Lo6yJtBmzFVXczqHROUAb0Hin0WdAi6pK+iADi4Cgih89GhjxLaBzls8bJVMDTMZ+hZgTwkcMon6uZboxtE3Xs4jO3a3ESO+fGsTjVwWirgmrk4bINZMkG+hvrGPDZ1XT5eMMEYQHPJ1KBTTHrjaVwluKZFwBxGCEwnPRlfGgN/XENQdyAi+rxaiY7VvPw6bet5K+67NZrf/TpF106pu2Ql5V7ycB3xID5jmKXkUsGSgZKBk4xBvRfaj7rD/5p9m//+kNPPJKEr0yD1s+5oLbb5SZoNhoI4JFTfIY2QBCFSDlC97xBFoZwtEIVdAgDOZjrQK7IIZQOFLAc2MFzIgLRFwl8yoE+QY0ioVsHFkdinD5Tx9nbx3De7hmcu3OKVtgJzI/XaUELUa9QDASgEB7CAciFH4GFjSN67rwzGyi2QlXsHI+t8C33m53bilO45ccJwcDx90v9eq8NS6aC1kDgHcETFIQaCmsNAj4rhtZa6wHDByigGxugxueqXQ8wOVLD9jlOonZM46xdczh9+zS2TbUx2QrRjFG8sx3wuTUE4JiLZYsQgM9+DoYI86SghViI0G/UZSaMu7q6DC2LtbYQ2D1OBFO2HdgqMuHUTMLxsNr84STovOLzV9769Ie85v8u7du3P2Cy5V4y8G0zwMf5245bRiwZKBkoGTilGLjoUh/+v5vet/vaI/L0sDPzsutvW/2RI2vpZD9xHHsDCJdpG9Uq6rUYghx9WqWSnJYuHZgNB2eO5DpQe88BnAO7o+zNPcPV5RUpLaVqIdNrI/a2tUDQqVhM0OI1161hx2QNu2caOH1hBHvnu7TM1jA7VsFIK0a1EtAiltESpshBDQCuGBfwqhMA2NBQqBhYKzBMnzoCx296fDyOP/fN/Jq+4pvFKc99/xk4/l4Wfgc1wqqMhIjwGeCzYEJYIrARwwyFJKCW1CRJMOgPMOilSPoJsrQPPmJo1SNM8FlcmGhC/4HGDlpnt890oMf6KxmTfBbbNUE1FPBxg2aoz/QgzSloDRyffce8PUtRgA8OjcLM16NWqxWhWTrgZR7WWhgbIIyqiKMKKpUKy5S2UmcfnAX1ly5ntZf8W2/l3Je/++oY5VYy8G0yYL7NeN/vaGV+JQMlAyUD9yoDL7zo0vB9H9x/9oHV8Hmraf25R9bl/IGPmoPUGxGDgAN0hQOv5Fya9RlFZR9RFIAjMzIe5xytGRNFgFjanwwyHiUC9L3DIPMUnykyXi8+pxXWYJrWL/1ppB1TzeL9xB0zTSyMVTHdiTHaRPH+a7UCDvRgep4wyFkOFbBp7uCcx1A4g+7dg0X4nnfqEii+54TKBO41BvR9VD5qUIDPiDjNSo+Eh8Jnh88HLLzCGZ60yJ0g4zOUcyIkfGZFBAEnQVXKxlYD0PdoJ1sRFsab2DM/htOXxrFrfgTbp0cwxWe3EvL5cwmFcVY811mWQQVyxgmftgXHcijAdD0bistT6IOqeeh/VAuNhTWGQR5hECBwGepxhMEgraz18p19Fz9zeRC+5LJPXfeoF/z5R9kiWOxyLxn4FgyYb3G+PF0yUDJQMnDKMaCD5OevuuLRB3t46XLfPK3vg925qcQwIcRQrPrhYDusuKMYGAKiUtXBUjUI12lFBDDCcVtQuIGFpfg1xsBQINAMhYhmrGbNYrxdwdJkB6ctTOCMpQnsnhvD7EgdI80qarR26dKv86BIKMZ+eKadi2G6FCN0RYTFcczb097rYWn50iVlBm7upXN/ZECfAX0y7lR3zyPC0VFALIUtn2m6Hhbg8+Qh8HxOdWLEk8VrB3wMi8nUZCummG3gzJ2zOGvPPM7YNYulmTHou7M1ilkrKYSTOUs1zUeeYtjAbj73wvZjCBEtFZ9fJl7kwcmcp3DVB3zLhT7DPF/8XFcYWgTxZM8FT7z5SPqyL31t/UnPf9uHx1FuJQPfggF9yr5FlPJ0yUDJQMnAqcPAU9/67yPX3LD2RNTmXnlwxf/kIMnnnDdhYCOKzgqCIIIxAcQGyDnQZxz4ddB3pEC851GKwCcFDAdhR8tsRstUnmbI0wQ+5xUUumHgCoHarYeY7NQxP9HEtrkR7Fkcx67ZkeJ4vNtGvVFlfkBKMxlXfNGnVk4cwEOAPbQXQETo9YWADSgIFBZ5EYZyKxnwmxSoq9g85GNT+GiIBR8iwnKCZPnUBnT5fPM5y/igpalDmnrwsUUtAEbbQfGKy8JElRbZUexdnMKO2S7DGphox+jWAzQjj9hkbA8JkA24YqGW2hwZVyNyQsWrCB9ePqWGx9CNzy4bCAzbkR7masmlP2C02AKxNdyC0fV+9kPXH1x/8WU3rj/1h3/nfZMat0TJwDdiwHyjE99OeBmnZKBkoGTgZGLg5//w/YtHluWFt6y6Vx5Y94/eSFxnkHkLDraFRYk+NaQa9oyeg7BaSJ0Y5BJw8B/W1HBQthyQ1SKqccUDuUuRJX3kgw1YN0AjAiaaFeycH8VZtGqdd9oi3Xnsnp/AwmQL4x2Ldg0IQ+bMfHKPQsjm9FAXw+W0ylJkaNqaq+GHZTwDYUkJlkFffUC53e8Z8HIcBepXbAbRYAo+NgW4yDAM1fMEHzkaRIXwBXKKSpflED7pkQGqfIYbFWCsBcxNxdi5MIkz+Cyfu0ef5SnsWhzjMx6hFQmFaUItu4E068HR8drTOQAAEABJREFU6ioigGFjEgsRgeeqheEzK8K44iHMQ0HVCinibIYxTmgN55BRM0X0gFtW0l+68eaN5z30196+tG+fNyi3koG7YaB8MO6GlDKoZKBk4NRiQH+Z4Olv+bezP3/jkddcd2TwSz5qn4egGjkJOKwO6+o5ABtCKEpBeORQS5bj4OspHyEhPO1P4HiqrwFYDrqG50Q8B3JHa1aCiJbaRphhphVh+2QTZy1N4tzdczh/zzT2LnUxMxajUQNCA/AyULcWcOC4T/VsrYA7LM8XAKB5UdbSd/xOcc3SHB9S+u9fDDgZPhWe1b6TmOUxT2ELKma3wMeVZ+/Y9dhaiy0YPoOeiTnO4KhrweYAy+j66wXTY5bP8BjO2TWDs3ZM47S5UWybbmOyW6V1VhBIwnaQw+qDzXSE6To+o0X5vC/akopZJsey6RMPSKBtygDavnIHlwxYqRxREEsQ1So+qJ3Rt5WXHd6ovP4fD138sOf95X5Ka0Yv95KB4xjQJ+i4w9JbMlAyUDJwajFwwcWXVP/LR//6YdccchccSoKnrA6w0OsnRd9n9DUCDqYqRiEZDAWspRg1yCggcxLhORSDg7DajyyPA1qveKmqCCJJEuRZhoBKoRkbdJsRptoVzI3VsTQxxMJYBTNdoNsAaiGYLtPjNWmaoxALDjqMMw0UUCFrGKYCVl3DEhiKC2bO3fLIIhfLMrE8x8J5qtzvdwzwEeRzwOdJhrgzAXx2KSD5wFI44hjAjdGHx1SZqjtV0BrDUHocnzD9QliapugP+hj0BsgzoMrHTb8MNj8eYGm8xue7Af2ZrsWJDqZ5YqRZRTW20C91qXU3oXVXX5fRtByfU33VgFlDxaz6FbrykHE251hOEebPCJYlC7lUEccx6rWWHWRmbrmfPSW3jTd87tLbfvSFF11aY7Ryv18x8M0ra7756fJsyUDJQMnAyckAB0rZ9/ZrOpd86rYfMGO7X7wRjPx4HrYmxMYm6/coKB1XPwMKgQAcfaGdoTV5YVkKkNDNGCfjsOoBCkeFk4C6IIRzAXKqCB3shUqgUYsxMzmO3QvT0PcJd86OYBstsgujdYypgGUW1LmILBASltaqwvpFheALNeuZF2A4shuKXMvwgH5BXlhuwc2xJDndTASJguKARWBIud9fGeCTSdmJAndw4PksKxzdLegx4cGniM8ZXUPoO7F8mMHHbMuB41X61CvA56x4xnxWPLf6jznaFXCyFmJhooGlqS52zPG5X5zB0twUJkY6qFRithEPbRv6rmzO59QTYBtyYqAQESYtzJbx+Jx7hkMnlIQ3FpbtQ3/hIM8SMDEtW/foevIIV+m88pLLv/bER/7au7ravlFuJQNkwBDlXjJQMlAycEoxoIPca/7msvH3feLKH3WViZceWfePP7KajDlvTBjGCIwtBkt9HzXz0IGS4+WmBQuAePopJoWs6IDPGMXAy0N4BuaQIn5Ms2m7IpjsVLBttoM9S1PYTeyYGcX8ZBftmkXF8OoMyFMP1aw5PDJmrFAxq7Ac2BmLOwvDTEQEGo67bJq3Y5iCDlPSzxIlA4A+G3flge2gCBK/+cRw0mUwfMb0BJsBRITPMq/fCubzXVhnTYCAKxaBGPARBthQMj7Dngi5VNCIBbOjFLNcbti1MAZ9/3tuooXRRoBa5BEWKxw5J2IE8xCxMBJAn2uFiNAPbo75s72J4eSQ2eQe+uXJjBZhYTupVitoNpuwYdi87ejGAxGP/MqhDXnK4y587zTrJ0yg3O/nDJj7ef3L6pcMlAycggy8+K8/P/PRz9/ypF7eeuHqqn90f2MwYr031ciiVolQqdWRcGD2uYN+acpygBUCPoQXWpQQwTszZMbnHF0z5NkAcCkgOUzgEYUOI5UU20Yj7J6uY8dEEztmO7RQtTE5GqNeNQisXpojSVIMshR9InEejie8mmaNASDg2E0IYHgB4RieASyLyg6hFYsH3IXQKwK6lgfc6Sv3+ysDev+PYUuI8nlyBfjsUDw6qGswDOOzpOd4kSP0udNwz4dKeKw8qkO9C32+DONa4dOWG6SJK5Cw3eRUzXEcolkF9FWDnbN17JxqQP/Bx7aJGuY7EaZaFbQrbG+BAdiGMrYBtdLSAAtFnqcsWYYw0hxdIV7BvIyEPC8QkaI5RAEQhoK4UkFYqdUOrQ/O2XDVX7r+qP+ZR1/4b7P79mnpUW73PQP3WQnMfZZzmXHJQMlAycC9wMDP//ePLX7qiluevS61X1hJ3EPS3DUNBPoTPxwh4Wlp9RzFRYQDqQ7zDrppWE7x6nRcpJiUsAIjQwtSwFHdcnnVuR7EJahzgB7v1nD6zhmctWsap22fxuJ0G+OtCI0YiCOgGgIqHziKg9lBxMAzXQ+GCD++bt8UGbiLe5e4eriFr0uiDCgZOMbA1lMyfJ6OBX+bHtEHtYir6bAFURQLAT7VgEC3mM94hWhWwFWJiBO5EZy+MIHTuCqxd3ECC+MtjLYqbAuWVzmufDjkXJagDoa1vFAT2YSIgDv0nMcwLudz8D4nPM8JLcQBTFCpcJJ3Rs/Z5x7shz/3/sG/LumXOTeTKZ37IQPmfljnssolAyUDpwIDd1OH5/2P/1z6zNW3/sLKWvq85Y21c5OsV3eSIKD11AYcDHmN/sQVlyRh6RfkEKQEh0bh4ClAxqN8U3SmtJ7SaMuBNIfh+ZBithF6TLZibJsZwek7ZrF31wK2L41garyCWhWMB6gI4HjN6zzA9CwMdDM8NPQb1c4KDSxRMnCCMuD5vGrRVGCqq9jyaxvKGEGfcw2v1yzmJuvYvX0SZ+yYxunbp7B9roOZsRpU6EY2g2dby9mGtE05TuoAClNvICJMwkEoYLVNQl1tRJwBUsfC0Qps2GKjIEQlMhIYX3EuOf3g4ZXnLefuuX962dt379u/P2Ai5X4/ZMDcD+tcVrlkoGTgFGTgJX/8yfkvffnQcwZ5/Wk+qOxI0jwWC5iQCCystRARjpEcnTkADwfNDODACg6coMoUC6hFKKGA7XPpM+UaaO5U6Do0IsFYM8bsSB1Lky3snO5idqKFyZEIIw2gEgDUuhx0HbIkQ5oybdyxsQQqYQloVgV0rL4jRukrGThxGdCmo7ijhIIsdRjwWc/5rBsBVyqAiTYwO1bB4mRj81cNmpgbb2K0W0OTyxTGAhnbnFpmcwpUrw1uM1FPoasQNgxjUEwEneNKhrdsuxaWVtwwMAisE+YXh1Fld78vz1hNw+d87P1HdpWWWXzL7VSMYE7FSpV1KhkoGbh/MfAiWmI/e+2B52+Y5tP7Utm20suCsFaBCQPoF0uUjWLAPGb9GVqHOFTC0yrrKGTFsDsMLXIOyAkFbD9JGJrDSI5aZDDeqdHCNILTto1z+XSMQrbNQTuG/mg8x1YOtEBgcliaW4WiWMMAgy0IhDYlgGP0ECi3koGThwEVsYrjSyycHGr7EhEEnMWFPKlfbuxWgcm2weIU28x8F7uXRrFzfhxT4y22l4CtIkOS9DEYsI1RzBptGwZsq8IUfNEm6aGQ5bEXTvoCiLMAJ5jafrSNsWkL8w4SZ7cdWPNPv30Q/Px/v5SW2X1s5Ci3+xMDfHTuT9Ut61oyUDLw/WXg3s1tn/fmGf/z47s+/ZXbf2k9rz53uZ/v6mUuqDTrMLTeiAi8A/JMCA6QHBRBU44KTYDHOk7CQIO5igldLlUYOIpSQN+LrYaCbjPCzEQb+s3sM7bP0B2lNbaKRmwYh+kPWM8sA5OGiMBCYEyAYtPEFcUBOCgT9FPr8rPcSwZOXgb4qEPEwEAoNB18mhIJAj9A3TqMt2LMTzSK/wq2c34US1zFmOTyRSO2bAcpwTbohzBsPMYACmVEXwESpmzYjkQs26agsOLmOa8DQpp2DUSMjWzi48UjveBZR/Lar/77kb8/r7TM4n61mftVbcvKlgyUDJwyDOhgdcNfXLbriq8cfO7RNHhKYuzCSn/D6qsErU5nWE+vv/vKQZDLk46GmqGepLIFB09akDwtSo4DpaP01IFTv1XN9VJwnEWrajHarmB6rFW8D7tteoQD8QgWJuuYYPKdCkCNi5yDdzroFd+6VhGs0G91ay4OAhXIihzgYMwP7mpVolPuJQMnDQPe3/H8bhWaCxfQiaIeF/8NLKOFNRlA8gQGCWoBMFK3mB6JMT/Zgf4s3c65ESxNtTDFFY5mNUDIOI7iNB2kcA4QYYCwzQqg7XUIimRtryyEti9wExFUw4jXB5AgxgDVycNp9IRlM/rLb/v028/ct5+Nn/FOyr0s9HfEgPmOYpeRSwZKBkoGTgAGVMR+9PDntn/m8uufnknzKZkEi8tr60G1XoEJDdZXlxHHVQ6KFkZCCAdGEY6MLPtwYAQcDCAxUPzUFgdOLnH6JAOVKao0l3YrFtumutCBd8fsGAfiNsYobIdfXEExgAtT8bmDvutnITC0EglFMZi2MHkGwYNxCd2d6CdBd7M4PCj3koETk4Fv9oxundPHPODDHvDZtyYELIUl25sxho+/QxQALU76xpshZsYa2EGr7A62q22TLbSbASqBgafwTQd96Lvl8AbWhtC0VLQq2MLYjlTMAiICYyK6FsM8LCeRjMHJaiaV8eUsePyaa/7Shz/wrjMuuvRSFgjldoozYE7x+pXVKxkoGfjWDJxUMTiwyfuOfHr2P79y4GfW0vipqxvp9iz3UVSNoNYd8SkHRgeX5VSQFKhUrsVP+FB0crhD4aflx9Fgk+Uc50wNgqC4JvA5asZhlFakxYk2dtIKu2tujGJ2FHPjFbTqgBGA2hU5rUhZ5iBiEUUxrI3gcuGAKxBGSh3AEkDFq0IFLbht+T1j8rDcSwZOWAZoAP2GZdNzWwJC/Y4C1MMCnDjmtKrmFJYeBo5zQ8eGUA2AqXaAHZNtnLEwgtOXxrGDbWukHSEyOWN6BLxOeL3ntU7YjgLL9sO2LB7CpFW4Om+R5kDO9uuYp3MOtShEoxIyDQ03E4cG5kmHe/Ev/H9vv+W8t7376hjldkozsPUcntKVLCtXMlAycOow8Cv/cMXEJ6+85YmrqD6ll8n2nCJWRBBag5hKNuKIZ3VAzTn4ec+KOwjFqUgOaz2CIIIJKjC0xmapR8IlzSxJQCmLFkfb6U4dKmK3T7WxS9/ro0tNiy1LLJxHmiYYEPACr3lxcHVQP7Pj7oQfd9k1jNGLUMeB2RW+8qNk4NRhwLMt5GxJOUJO4kL0k7ywlrL5IbYAFzQw3jZYGG9g18wIts12oT9jNzPeRrsWA1S8SX+AdJAUE0UVqZ5thScoXD0cW5uyJUzf+xCps4CxnMBaVKwUk1D9vejE2enDif3JW/vBz7/zP69+4L7911T0unsWZWonCgPmRClIWY6SgZKBkoFvxcCv/OVnO5+87IYnrJnqMw73ktMpDCtGAGpYWDEY/lkIT4DKUbyD/v6rNykPE2rQvMjCuwCgNdbTqponPfgsQT0ymO42ioF119w4di+MY1pqXJMAABAASURBVG60gokmeA4IBUyXl3EwdUw/Z/o6cIN+6Ob141tDB+atS7517DJGycCJy4Bh0RSO7ha0GfhiUidsb5YrIAbCtsMWV7ShZgSMNkJMjVSwh21s7/Yp7Fqc5nED1cAA+r45J4nCtllcZwRimcHWO7Iw0PQdJ48pTzhacQPK5tgnqG6+lxuIN4kz00cH0RNu6oU//x/v+NRD9v1lKWbJ4im586k5JetVVqpk4JRj4P5eoZf88f7GJy677sdX0/D5/VzOC6KwGtcqiOMQ1loOmLTbZB6eWlU8iuGuUJ5wpI62HJ5QCw9XIiEUoeCap3EJIknRqhhMdKtYmOli2+woFiY7mBmpgeMtQl7NcRJ5BtD6y3w8B2bDPIszerbIQT2ar7rGA18HPXEcvMhxR6W3ZOAkZmDzUfab7lZNrBWYTZXhOKnM2T5zroIIMlTYfKZHDLZNtaC/aLA43cV4J0Y1BmLJ4Nk2VaAKG5JhW/GebZsQGWaix/DDxD0bZ5b22K5TcD6KOIoQhFXrw/rU7Wv541d8/QUfueqyB5evGeCU3IZPwSlZtbJSJQMlA6cKAy9/29Xx5devP6IXNJ93aHXwoCzLqoZCNIoNwtDC0CoDFacUmypSC5uNARzjeKpQEQtrY1ih4M0dXJ5y0BtwObKHkYbD3GQFO+ZGiFHMTXUwygG1UQUiDrZqJBIKUyamCfI6geeILbBFlg7cdGzdxKaDu7qMtblvndk8LJ2SgZOUAW1yiqL4fKy1nRwPU5y448PBI6egZYNFwIalv2ow1gAWuOyxY26Uk8gu5ibqaNYtYrbbNOnDDVL4LGdrs9AJq66+sAUCnm2YgpgNEk7TZUPM2U4NlXNkbfGqUa83sDnCyQ0fPO5IHr7gXz5y+fnlF8Bwym3mlKtRWaGSgZKBU4qBF150afi5G6586EY08ksH17JH5hLGrVodTn/mx9FKI4CIhXCoE5HCAiTFaJoBOsRxpBUEsKYC7yySJEEy2ODguI6RlsXiVAN7liaxa2kC89MdjI9U0eAIG1jACiCeeRDY3DzTw6YlqAhinMLlB41HUBG9BcvrCr8H0xmCYy6OAeVWMnAyM8AH+/iHmW1BRcUWRE+zemwGbImGAHIxyLSdavvi+UYAjDfZDqfb2Lttgu1wErPjLbQaMdt4n211gDx1bFeW4jSAClXQYitcSbFIYXWlRQy8DeE4Wc3FQq21hkK3EgjCwJjMxxPLff/4lTT8pX+4+Npz9FdPWKxyP0UY0OftFKlKWY2SgROAgbII9ygDF198sf3sF6580IE0eunBjfyxiQkrnU4H6PfQrtBmwwHO5RzEvMAXgxlFJ20w3nJpEgmCULs4nncRfE7ou7FOEIce3XaAbTNt7Nk+gdN3TWH7fBdj3ZAiVjhgUmt6IM9zZC6HDoygeBVYiAgHVYCGHxy/MRcIcgpW9/WAL1410PiiHyVKBk56BtjWhLZQAgp9xgl9vrdg6NHJHZsMz7A9iUHKg4QtKOEkVNi+Qrr1EJgcibBjcQx7d89hGyeW05Nditka4oAn2WZ9xvxyDFdTfAb9L3qBH8C4FKB4zYIqElvBwIdst47hDiP1GDTu6usGJnMyeXRgf+JgL3j5W/7z/+1lm2bpUG6nAAPmFKhDWYWSgZKBU5CB/ft98E83zJ2dhmPPXfPBDw4gtSiORX8xQK0yoQkoMIXSEXR1kMugrxIIBzkPDm7kRETgKHIzCl7vHO2yHo1IMNGp0hLb4pJmA9tphV2cqmOsDXDcA404vNLxuhye1woHScMBWIUrk+M55ieFc9yHL/yMXrhbH3c93gov3ZKBU5cBbQtbuKOW2n4U2oaK5sPGwSZJ0ZnDiof+aMHkKNgua1iabGF2tIapdg2tOELkmR4nlFmWISUybfUW0PTAaz2FsSJnmpkb5mkFyPrrqEUh4oh9BePkJh7dkOpjjybxcx974TvnSzE75Opk/yyF7Ml+B8vylwycggzs278/+NNP7N9zxfWHn7nsa4+DqYy4jCZRn0Pfk0NUwQYHLMeRjIMRBWcOMTkCLl6Kd2o3hdGlRg5sEljkkmCQHEVkB5gZq+PMbVN40O5tOHfHLOY7HCwDoE7EHPx0ADQc9AQWXoymiBwo4HjeG0BdDWPw5i5wUJjiGs/r7gQ9x2s3I/MIBVBuJQMnLQNCDWkKQBsFn2htA57uHRi2laKKHowLWLoBoZZa59nGOCEFNz2OGD5SAXZMN/CAPTM4d+ccdk6NoFONgCRBv78BLsDAUdym2vbDmO2OaVARGwrdQNg/gDJXv/zFYxMGyNgfqPiN2GfkTD/30XRim0+/8WjwrMf+2v+d37evKDxLUO4nKwPmZC14We6Sge+egfLKE5mBfd6bqz7VW7zs5kNPW/XhT2QSzkoQBpE1UJEpFLMOtMAKoCLWcuAU4QilYd5zYBPkHCCz3CHlyJXrF7v0fbkQGGmFmBtvYmmyg+Jb0q06mpUA1gH5AEgTwGXfCztS5O9YpjuBZf1eUi2vLRk4MRnQB3sLwxI6Hh6PYejwU5vpMTCI80y2F9Aq65GnA7a/PixXUzpVg2lOMLfNdDE/2cTESBXtRogo4EUUqfrrIznbWJrlDAC0/QvzNWz/FkDAjiIIgqJ/0LgMAnUvwiAGZ8LgAs3c6sA856aVytMvjz4yqedLnLwMmJO36GXJSwZKBk5FBm78o/d0rvjKLY9PMvvkJHdL8HkY0VwTc80/FNaYlhb9uR1D4WopavV3Yo2OYhA4Wne8WmLFQv/bbEoxm+c5B0eHemwx0W1ibrKL2akupsYDtNsGFQpZjn9IObrljK/iWI+ZU7mXDJQMbDFwb7hUIEMxazjpBHwqXAsJUK8G6HYN22kD87NtLMx2MD1ZR6cewooD+hncwCHPMuhmVKUyXEVrzn5hmKaHY0N2XEsRymVdydF35q1lz8F+I8nS7YkJfvamo0d+TH+fWtMpcXIyYE7OYpelLhkoGTgVGdi33wdfun75/CzqPDGPGjvhTSxcGtRv/9O+wkFOLa+bNecgJVxGVIADledZ2AiwVeTCJUXHuBS9EdcyG1WK2E4V02MNTI7W0KlbVEJGlWFaqoNFBCJbYIpueK78LBkoGbh3GGATLhJms4ORiIgBL0WYoVOrAeOjEbYvdrBzaQxzU2104ggB26YfpMWrCuAkt9CxQrnKa4YTUQ8VteovEuMHzzK+Q2AAy8TF2mDg/Z71PPy5y6658dH7Lr6iwWjlfhIywFt6Epa6LPL9gYGyjvdDBj57yftPd53pp7m4e14mcdUEIQwEkicQilIdjIx4hnAko3gNyBHtK1xC1DOC3BvkXNdMueLocs9rHWqRwWS7Bv0nBwuTbUx1YzQiB8M4XKWEc0yEu+HgpuB4yPQYUO4lAyUD9yoDYjaT94Bhw+POdg7kKZBlDnHkMTYSYtt8C7u2jWH77BimRxpohyFitnPLnkDFqopWTckYA7HsEUT08E7QOLlL2bZzxFzaqVar4qJKbQ3RA2864p/z3k9d+fDyv3/dibKT5sCcNCUtC1oyUDJwSjPw1D/416kD/eC5Nx5NHhvUu2MpFWloA6gl1qvapOo0HPCUBBGB5VglFLXgpoOZ58CWcvBL05SDoYe+itCILcZaFcxNtDBPETtDi+xIM0Yl9rzeUcR6DmwoNrUObYHJQ1GcKD9KBk4aBk6ughbtl+14q92B7fuYn+09CjwaVYORTojp0SrbcBOLU6OYHW9jtFUD56gUvSn6gw2k6YCVdzAqZsXCawM2FgIL3VTIKuBzWmUtokqMqFaXxATt1Sx4xJH14GmfuvqLe8vfmMVJt5mTrsRlgUsGSgZOOQaeuu/ixrUH858+sJo9Oax25lfX+sZaCxpOaKmh6IQv6pxzWPJeKD55rK4Y2mUFou/GGlpk8xx5lqBiaclp1rBtqovdM2PYOTdKi2yzELVxJEzTIeeV2Ny8Jqcfm8elUzJQMnBvM8BGxzboOBllUy4y0yboHfRtAVhjwMZMGZojZpxmxWCWE9G9SxM4bWkSO2idbTVihGzrOSevTs24TIVRmaqmbXi0tRuICPScTnqLUAraJOlTAOcmdXbMR93H3b6aP+lzy1eMFefLj5OGAXPSlLQs6AnJQFmokoHvlQH9z103rIU/MEDzWYlEO267/QglqUMlCCAckgxHNhGBN7SygMK1GPUMjylcPShxDcQaGA58xmUwLkE9AsZbEXZRxO6Y7UJ/pWCqU9/8ZwceoGm3SIaFd87DqcWXfhEwHXq466BKp9xLBkoG7gUGtP0NRaUDmzY4F4W2PwjbNBsfmyhc5uGzHOJy9geCcVpmt882sWtxFEuzbYy0q6jHIS2zHpYX68RXRCCaeJEQ+wlh/wALkSEM/dreNV3D/kV7lXq9KRuJm0Z17Kn/+eWbn/xrf3dZ916ocpnkvcSAuZfSLZMtGSgZKBn4lgxcdNGl4bW3LD9oOQt/YeDs2fpeXC22iFWe5gkKYSqA42CUOYOMQtbbAOCg5Lwg5aCUEUmWcdDrQ/9j11gzxvxIFTumWwW2T7exOFFBp2FgaIVxCqaTOQ6STNtQNlvLc3TBjWMoPwHhOZRbycA9z0CZ4iYDIsNG5tno2BwBHmqQtklBAGGb97mFSzyQO4pWYIwSc2Gqgl1Lo9g2N4aZ8REK2kYhdJNBD8nGOsVvxrYOGGOZZACdp3on9OuxZeunyyQj9jO10MBzAlytNu1GbnZev5I+62Ofu/YxF150aQ3ldlIwYE6KUpaFLBk4yRjYt88bFWlve/fV8b6/3F+58J2X1vRbsfv+9urWvrd/tvO6//2J0Vf8/eWTtEYuPOuPP73zWX/yqT1P/2+X7n3eRZfufQH9eqz+5zFM/c/575/Y/fN/fMnOl/7ZZxZf/refn9NrX/dPV46q5WDf3368pWlfcPElVc1P89V/7XqiU6YcvfvQ0V03HOk/cz0LH544qVp4WlcEgXEIWQG1ytBhqIHjCOc5BIHDESg6vTBMv9zl9V1Xh0A82kxhqh1hnkuQS+NNTHQidOsWtQBMl1cyDVAAC68VimGGoNxKBkoGvv8MsLkel6mj37ON0zlutyZEKCEsEcKwjYN+cMKaoV0XLE2PQn9Ob7xTR4OWWauT1DylMNX0ABHhVQKhoAUMPNs+uKlwFrqWU2N9z5ZSF/qaQZLbCqLWuQeT4Jn7r7n5DMbTaIxZ7icyA6WQPZHvzj1VtjKde42BfRSsL6dYffVff75OMTny2ouvWLjgrz53xteaH3z4uw/c8th//c8rnvyxr6397H9+6sAzL7ny5ude8rUbfuEjnzv4og9defBlH/n0ta/c/4VbXveRq27+jQ9dccubPnrlzW/6wBW3vukDVx74zY9eedtvfuCym37rA1fe9JsfuuLGN33oypv3feCqA298/xdu/fUPf+G21/znVQcv+NjlB17+ia/c8qJLrj3yC/951Q3P+fwVh37unz9+xU/Bdg9PAAAQAElEQVT/4w3X/djFX23+wPP/58dPf8lffnLqtRdf2laRu2///uBE6pgPL35k9Es3Lv/Y4YF5TIpgLHfehIFFNRSwoPB5VgxEaqnxmwOQyOa4QgHr6c/BwY/mFnEJ4sBhrEURO9nCtukm5iZqmGjHaMYGlj0dxzjkeQ6uVtK4Y+C83GvPRZlwyUDJwLdiQNufwdZklesuvIDt+TiFyyYOzlNpjQWts4yRAZ4NOLIUsg2LxakmVMzOj3cw2oxQDQAVs/ApI1LMOg/dRATg5Ff92pfoJFhEIJlDyElzlVZZwGFtsI6eR3NDqj9wILU/84QL3z2p15Q4sRkwJ3bxytKVDJxYDDz14ovtC7nk9FJaVH/pf35819UjH/vBay6/7me+fOvhX/j8NYd++eqb11573dH0jbf07b4jWe3CZd+4cMXVf+Owq71hJav++nJW+dUjWfVVy3n1Fctp/EtHevLM5b756dWBPHF5ID+x3MMTj/bxxCN0lwfmCUcS/xMrfZ7rmyevDsxTlhN5+kpPnrc8sL90eCAvX0f9lSt5/TWHs8rrln39jRvSvXDNtt90az+68MbD6Ru/dmDwmsu+uvyiK7+y8YzPfCJ7ws+99YMPee7bPrbj+X/xmfGX/PEVDYrv6L5gWC3HX7lh7YFJ0HicRLVFJybwLufyoEUc0T5C1ZnyOOdgw3Pw4ihqAeFgA24qYAFDy63w0yOUHG0K1umROge3DmZokdVfJ6jFoIj1FLBASmHsnXBgFAjHN8PUUG4lA9+AgTL4+8GAMBOzCTps5/wEm+kQOeWlA9sswTbrM8ClKYTqtxoLaIjFZLeKmYkmJkca6LYqqLMfUCurToTzLIXjRJcTeE22gNcsCx/Yd1hkg5zpAVFs4ZBjwH4CYXUsrI3+1OEMP/ni8n3ZTbZOXEefoBO3dGXJSgbuQwYoWMMXvPmjzWf90Yenn/7fP3nGU//7px5702Wt53zuuiMv/czXBq+9/LZk3w2r5jcOboSvv309fM2t6/Kym47mz7p5OX3i4b48at1Vzz/aD/YeHciOoxtYOLKBmaM9N7nWl7H1gemy/2zHoW1WratXrdRqQYFq1aJKP2GqdRtUa6GpEYxj6rGgGcK1TJZ08iwbWV5Lx46suamj636OAnfbSmp3rSTx2Yf69mG3rLonHdqwLzg0iC5YTqLXH+qFF964Kr959W0bb7ryy7e97pPXX/vL7/ns9c/9wTe9/8d+/M37H/iE33vv9p/63feNXvDWS6r79vl7rW/Yt98H/3HpV/fetmGf7IPKOdaGsfGO4jKH/kasDjoZmH0QIZcAnn4VnpYflgOdcDTTOJ5i1/BsZB0aHIS6zQjTo3VaYluYGNVBLUIQMIYAKYcop+nYgBYYUyxRBgxnkii3koGSgfuGAW1/4oVtX2HYmgGdtHrxdOlnN1D0RJblo18Fbk6vhUVsDfRLnWNNixm2exWzU6NNjFLdqoXVuBRZlsBRmHq2f+hWWGUdfQ6enzaIkaYe/SSBsB+p1gJUKIS9y7C62lvqDaJnfuFzX3vcq//683WU2wnLgDlhS3a/K1hZ4fuagX379gfP+L13dX9y39uXfmLfOx555Veue+6XV1Z//aqbN37/imsOv+UL1x79nZuO+jccWJdX37aGX7x1GT9123Ly8MPrfs/RgZ853HOjh1bT1sGVpHZ0PY1WernNRG2FQ0GWi874LbwxCOIY1UodlShGrVpFlahV6MYVFC6PK5UK6tUaatUGNCzmuZjiTjQd9sVZ6pDlhl10BC8xch8iSUV6iTeDzESDPKgdWcs6FLmTRzb80nJPzlrekB9cTsKfWkmjF6zmlQuuX/Wv//LB/u9cduPam6+8tff7XznUe9PHDhx+5UfMvz/tp3/73Q999u+/d+EFb/6XJjxHG3zvGwWofPp975q86fDgSX1f/REHGaN4NRUu7UWBhXMZB5acdbGgVYRC1iKDMGPHoSuHoYjlyFTEc85RmmZocOAZa1ehg9gUrTKjnSraXHYkXXC8NIOHY/EdeedhkRpXE6FgwuVeMlAycF8x4Jmxgg6GLRPDzdHx7CvpGIBNFyL0cxeEVLghuySATR/NCjDWrhTtf2ayg8mxNhr1CoQNPCAAx7gqfzVNx3S4KsO0tEvL2WfCVqAZ5Ox7ICmqFYEVoNfrBUdWB+fevp7/3Kcv/8q55e/L4oTd+IicsGUrC1YycK8z8GNve3f8U295z8SP/vb7H/xBk/3izUl132E78l9uyxtvWQtHXn80rbz4UB8/e3gj++Hbj26c10/c0tpGf3x9vddZ3+jVVjZUsKZmvZfLRt9xZu+QZNiE4zKYg8/YieYOyDJ4LoupK3kO9pUIKGSDsIowqhWwcQ0mqsKGNZ6rQ48VQdSAZThoQfAmhCsslRR+TFtocQA7YUfrQzbIkLAAg0GKAf0Dit31XkrrQiKHVzbsoaPr0ZGVXm15PW2vrfsx5+KF/sCcvd6TH1jrB09aTaPnL2eVC44MqhfeMqj9wQ0D+wfX9Oq/9vjfee/PPeH33vOAH9938ZRy9t3emNf8zWW161fWf3gV9af0nFkUz2GEg40K2ZgmUhWnmQdSoSj3AbKinlJwZShILS2yJBQaz1HUxhTA490mti1MYefiLKYnu2jVQh2XkDOd3AGpN4TwapA3wDNcT4oKYfV/t5Upr7vvGShLcGowcKwdSlEfR8exrefI4Ywv2q22Z8d4nr2B48RUX4MF23clyNFtRJiZHMHS3BQW5yYxOd5Gq1FhnxrABryCHY1Okp2mR4AXep0GOwsJKvAmQso+2bsElgnHJkccUM76oO5s/ZEHk+Bn/ummD84XhSs/TjgGzAlXorJAJQP3AgPee9H3W7lGVH/Iy//X3MNf8bcPevAFFz/j0IHqm756KPrTW9fMn6755r5D/fhFh/v2yQdXswevp3ZxbeBbmbcVG1SiIIiCaqVuQmslNBZhGCKkhdTQQsquEs4DIgbWWhiaECwEIgIjnqCfy+dwOfTdLXWFx/rlozT3KFyecxRXx0PDt8DTUGHG6GA0CjKmDU0XEAZaMYijCNUoRmQDiAiKctBvwgBBVEEUVxHSNTaEWoadGGG9bBBVwyCsxDmiWi81I8s9t+tQzz3iYN/+zJE8fNXtefUPb10P/+zGrP3n19+Qv3nXr/zjC/e85H8/+od+5X8s/dC+v6yotUI5xjfZ9u3fH3z2yi+fb6vtp1Gs7lxd3wh4DetBUU/y8swV9QoMeSWHmQp/T1KZphcHkaGfhxB9rSBL0YmB2dEqdnLw2rYwjsnRGNUKhykHDPq5RuXBHddZhpAWgIOjcsPDci8ZKBk4oRgw2jyLErGZwhZTUF98aiC7VvYFKOSo9hGWgc0aMN012DZdx/aZLmbHmxhtR6hQxAaBxgC8GHgvjA32H2BADmEG2t/m2n/aiP1nnWlbZEnCviiDjUJZ3si6tjr6Y9fcOnjyCy/aP8Yry/0EY8CcYOU50YtTlu8kYmCf9+Zt7/bxU9/67yOP+tX/77xbPxc//Yjp/PZGMHnRrUntT29dD3739iO9F6+sDZ641svOWVnuTdKKGSf9zFJMGZd5CYwVXf5XNOs1dnQB1K1VY1D6oRIEFE4VRBS11UoFFboBO8w4CBFYuQNGEAXmGCxFmVCMqZg1tA4IUbhFWA5mvgn150WnS3MuBBkMPKxBgYD5i1hYClOWGXAUbd4zX4vQgvkJ4tAgioICQcVAEdUC1OohGrWQ9YlovYhRrbEjj0OEEUtnRHLnTW+Q2ZX1JD58tDdzYDU59+By9uO3r7oXrSTRb26Y1h/fbmf+xJvZX/9vl73riY96zT+c9cI/3D928SU3VC/23uK4bd9+H3zmA4f2LA/MU3NnHhRFQV3LBVo+nLDY5AysWcDLjA4qaYKqWlxprQXdjNaSAVV84jigsYq1uILJdh1L3QBLIyHmx6rg2MW6AoyKNPXg/WPCHqEAEcvCMQ3gtfTCcTRMGa5563GJkoGSgfuAAbZBbIHZs1uEUGyKNzCEumAj1TDD80bjsg2zG4BX1wRIMg8NZ3eGUTb0hbbBrskq5jnBHe9W2CcIHDy071CjgWf6AY8DSmGhBdaIo1hmSB4hTSwGCXtY9g+c18OyP6w1W3aQhkuZbzz181fc/kMXXlT+vixvxQm167NxQhWoLEzJwPfCgFoG3/KeW+svvOjS6Uve8I7z/+UT//bEGw/Lq2138Q/Xbee3bl3DC5az6HED2zx3LY8W1/q+1R94Q7ADc0gzIMsFztMO4NlBskMzhIhAXSObYcdchjOeJQwB3dgxMgX1ARSmhdWRnWbOzpN9cuHTk+pX93gwWXbkx4fc2S8iEBHwgztd6Ob4MYRnfkJLL9h1D9MahhseKyyEnfYQNEZwAPAFtLwFeL2afYWFc85QFAoSKj5FlhvyY5HkQTxI7eRGHp+26ms/dtTVfgWNqf8STSz90VfX0tf9r3/77NP+6g3veMTL/+rSHb/z79dOP2nff8x8+D/e8ZCDSeV59ZGZJ+Vix1dW1mBYlq0aeHDjwAVCeKB8CvkKFAYQERbLI01TcH6Abq2KOS4fLk53MTNWQ6tqEVswTRSbiPB+BcUxL6fLejItbG7M4rijzcDSuZcYKJMtGfhOGRD2g8KLtkDv3e1syGIDiAPY/NkH5OjUDCY7NSxMtjHWraFR5Xn2f+zUi37ESlD0DcN+JsOwv9TEDYSpiFgIUfT3Aa8lktzH631/5sDHT7yxl+3c59lRodxOFAbMiVKQshwlA98LA2+9+Ibqi976/tk/+/T/ecjb//29P/ulr938mjxs/W5q2r+VoPLCIxv5o5bXsyVnqi0TNgIEFZioAsuldoki+CCAsxa5UDARGQuTi4GnBNLZvIKGQoopQF3HWX0hUH0KoZVUO0PRzlKFoMtpLRjCUdwOwbO8priOaWraQz/z5fEwn2F+6t+CxlEMjxnXW+bCtJhrTjjkcJIegy7BKwDHGigMO+otBAy2d4KlWN2CyYXn5Lj4hiWzCNjxBxLCEoGNEREx+YtMDO8s1jbS5uHlje1rffxQFrV+KQnabzrUN2/5wjXLv/uu91/++ptXNt6Y2Pavp7bxzOUNtyhBHVGlgSCIAI4HhoORcukMy8sDLT81M0gXxx5hPUyBjFZalwxoYc0w2q1jcX4KSwtzmBgbR52WZtJB4Q04JqPpKXhhuZcMlAycQgyIdgmb9dG+Fexvc3bKSaINX1DlpHZ8tIHZmUnMjo+hU48Qi6OFdwDDuOwh2IcL+xftV8A+zrHP43n244b9qWHfWRgsmJHPc/YpOdb7Paz01htruXvoNQdu/4GVP//PzmYRSucEYGB4J0+AgtyTRSjTuv8w8Mf7r2i84m8+v+eDV1/x5CtuOvzLhwfxhQN033ioHzz/poP9xxxY7u89tJyMHllNrDdVVGttdmIW8AFazQ6qjToq9Qaiag0Bl6ttEMFYC6EVFlyv5VDmawAAEABJREFUyuEZ30NFUfEulXf05+zqNCxnOkN4pEM/z9yVfRVkCsf0hgjhjC2gcY3XT3aom+7waPgpwg6X1+kRjaTqMAc2W0/wSEWfF5aF/mIXVzjHPhwTLSCAuiwu+2pd0YfnUr3LcijUr+etMzCwsMJPIqCIDW2IKIhRCSuoRDFqtQbq1QYHjDoCE8LyfI9L+TfddtRcf8vR+m3LycLBvnnwV29b/elDg+gFG9J6znoePS4ztekNxktYEc9iCdM3LCiLz8/hzlPwhnVmcRkFGfkuzrDsOghFkqNdizAzWsfi9CgmJ1poNyIEIavH2cfmOMWBCTj+nVqUW8lAycApyYCIFGJzkKSFq103F2ww3q5xtaaF6ZEmJtpVtCohIna2Lk+RsaNw7OnAflhEIMZtwsOwjxGPog8xEvA4gA0D+DCwNqrNrzvz+K/edPici6+4IkK5nRAMmBOiFGUhSga+Awb09YHf+7vLuq/5m8+f/y8fvunZl1176LWH09prk3ji+T00H3X7hlk6uOY6R/ve3nxoDQOKM0gEtdQprAgiy45J1VSRr+PnECp+xACWYiogLHs0jU8HhqJWIYWU9NBZOy/kzl6P58BwUEiK4TGvZQTAWCLYhPoJYQaE4TnuzAvfFAGjW2LL1TJp3iICzwQ801IXomkTDBP6hxCICIoiabFYTlFxSCI0TFQgstxCS7JRl7CMowgEMPRrVQpexEPLEDAgYHm0TJqG/gwYxwUILbWZxDja89jwMbKgFWz4qHpoI6vdcngjWOt7pDl4H1gQoLgHBkKfIcCcCPLneKjG4Zwheou8E2h963GEsWJwamB2rIqJjkWrBuiXu7Q8Aij9MABEBHrfUGyu+Cw/vikD5cmSgZOGATbvoqyWjd5QuXr2d44t37Mv1BMa3qgAU506Fqc62DbbZZ/RQL1i2f9k7IcI9n2e16HYHIQWWQUjQPtI7RuZPA95To0bYYTMRtXM1B96+5p/yvv2r2yngUOjFCmUH/cdA9rn33e5lzmXDHwHDFx00aXhS/74Q/N/+4V/f8K7LvvKr7z/s9e8cc03Xr08iJ9yZA1nHt7Ix9cyG/ugJnGtRWtrFyOj46jX9WdQffF+pc8zChwgsB7IUghn56AK045LXe9SaBzxKeA2TXw8zwOAIkso9KjnwEhgJwbdfNGrCvxml+bZoWq4wvFD4znQakpV5hmQ068YLouxHBSRmt4W/OZx4Rb58aJjLpi6MNXh7p3AeYvC5RnQ0gxveFIBXjXM17HsCg0RYZ7GQ11jAV/4h2l6xvM02WqZtYxgCgphmZkJ95yHKRx5cmmKkApSyKnnEpxwUAjZ2YsJmWaEjUGOPi2wUbWJKq3ejmm41MFCUA0Zh7yKBxSaH7gph1rOohwskn4rWS0oEQerDs0ssxMjxcA00alAB6rIAtTVYNJMxzNlJsIDw3IP01TuNKxEyUDJwMnMQNHNHleB44+1rYuwlyIyNnntQmN2gZ26xfxYC7vmxjE/2Ua7FiBgf5ezv0q036Lw9ey3hslqX8k+n32g9kkKXakSr+EeYNr6hdP1XEaODuTxX7jhtp/6hQvf00W53ecM8FbfR2Uosy0Z+DYZUAvsCy/6yMI7br71iZff1HvdzWnljQdd98WHsvqP3nBgdenw8karl7pATIS4UufSdw1RFKEQM2kCnw4QsVdqVUPEXEJyg3WYfFD4A4q2EBRkmwi4rGR1Zq4iiwB7RKEoKsAOzRQiyUN0Ns9jR+W1Ba7Uo0DukbE3TYiUJkhFxmWvAixPlgygSOn2FYMU/ePBuMUx3d4gQZ/uFgb6G7FEoukmObJUkCdSuEwagywrkKQZEsbJWAdF7h1y/fY/65crByaDC3I4FfTsBdQtwsVBhaQzDiom1WVlAUkAP4AggdCvAAYY9FdpWQUtHeSWojIkz/U4xMRoG2MjHYx0WgiFl6Z9RMynxnM+S5APNgpwTMHWxhIWeTODrSBm7WA0TQrfcbWuTI5hcXIE460QjcCDVQI4cCl00CkGNN4XOA9hnY8lVHpKBkoGTnoGqCXvVAdhW9c279kPQ2flxtBgAfaHvliFaleASU565yfamBttcUWniibHgTC00OvYTXAEEPZ1YBfi75S2oUEgEIM4DGC5PBVx6cdEMXoZzHoeLqwM4id9dX35/DtdVB7cJwxwaLlP8i0zLRn41gywd3rGH/7r4v/56n/8zE2H831rQeeNa9J45uGeP/fIRj62nko1d8YwGjslQZrlyCngtIMKbYBKFKLGzqdaYUdEYeYoXj0RWo/YAp7iSnRWztk5uNSunaI2CMveUjuwLRh2jgrLNIWA4cV0RSyoWfVSZOwRcx4oMopJhVM36SO7C7ZEXEpBPej10e9vYQO9gfrV3WA43d46egV6POY5CsDBgAKSSJKEaSesc7qJAXKKXkVKVZvSYqrlUCGb0YK6JWYdu24ngPMexRI+6zt0GabhhFczJ1VmDg8VtJ5hgAejQjkSCl5BjmocQjdP7i1PBJahFKqOdc4HPagbcxCIaTp1LFOW93m9Q6USFZMNvfYbQShENb2atWhUA4y2apgabWBypIHRZkTxLDAU6pxrULSCZfOwFL2muF+AujjFtrI6JQP3dwa0D9riQETY7oew7HvY9MGODZ4rbdoXVCOgUwXGWxHGWhWMNKtEpfjZwShSMwb7QID9uFDICrywE/MKYSjYv6aFq/9MQdP37BfXNvpYH+RhiviMLGz/5LPf8p6JIlL5cZ8xwDt2n+VdZlwy8HUMUITKCy96Z+3Rr/3HMx756++64Lqj8Z/dsBa/5aZV++zb1/05GwPXFLFBzQZSDyziyMDyKTagiGEnYyiwQDNdng3gcoq8rI806VHguAK8BAEvyCmqDHs9EUEgFoZKTUFtR1HMvpAdmiNyCFPW1NnpOYOMis/pUj4CeAl51tK1gAkKaJqKgGWxFM8RTykqFM9bqBoPRYUdbxQK1DoQBAZBaBCxgFFoURwzTDvbLb+6YRgiZIJWQYEYMd2YdS7A/ELrENFSGbE4IWEMoIClp0AARyGuv5qg8CorvbDvF4g57hzDPON5Yf0YB9zEWogIfdy9L/w54+UeyLyDiuaEAjZi/bL+OmKTQ63dyHowFNKQbHgNPBKarlOXk2vPxFCEC/MCN8f7JxSkIesWMa1WPUaXmKKVd25ylEK2glZNEIhjyRxclvOGOQSsqIgwTabLYjrmA8YYggkfvwsPFHTKvWSgZODEZ4BdDts2ChxfWs8TbPZgFwR2KezvpOhThRNtdh9QMVuxQLcRYW6yQ7AP6TRRCQV6XUZDRkoZq/2hA8PYzxntC9W4wQQcjR0xO1MdMzz7mjCMaCBpIJegkZnaYw/1zA89b99fVo4vU+n//jLA0e2bZVieKxn4/jDAzkj0h/R/8U8+vPea24IX9ePR/9/tafU11x/Nf/iWlWz+0FoWrved0PIpVgytrQa1ikEUhggUQQDqGIiokPGcYVNYsVdzoJWWPVxGcaRiS0WXF8AxsljDs0IRhsLNIaCFt0CauWJpXpfnB5vL/oPNJX110yyDY0cXhCwLBWWFqFFcVol6JUCrHqFbr2C8XcdEqzp02zVMcK1reqRRfOt+fqyJBXas+nuHS9MdLE3p+59tLp136W9jYZqY6mJxmuE8r+94zdAiOdWtFctlkzQ1TLRDjHcCTHRDuhVMcBltjNaHbjNGp1lBs1ZBjT15LQoRsb6WdQQ7frVisvjISYi+BqEoXoFgvdVPnpFnwjqiQO5MMUg4p2EeoJiHBOROCu48DMQEEBGIAYYm0hwg956DRHEMHhIQC68imYANNIQwxbXOAbla1TkRMUy5EQvGlLOxJiZZ707T0hILkHZogYRF4cXH7UzguKPSWzJQMnCqMyB3W0HtG0Q7FHYJsQXajRhj3QamRpsY77Jv5PjhuUKX0XqbZx6eA4MHJ/Ps2xwnwezq2CdpB8MEOJYI+zEDQcAOzormaSRx4c4NFz5rxY6etW+fNyi3+4SBkvj7hPYy0y0GVMBedOnNtVf99Sd3/cOHvvjTNyybN65L55cPbuAHl3t+aj31Mkhy6DK545I11RWMT4r/h22pxkQEnh0L+yCAAgn0Q9jJKIxAxRU/GIcdFCwyxkkpujKKrkwimKAKsRUiBkwEYbjneeeFghbIKPQGFLC6/F8s6dO6m6R9nkuhFtdaKKjTKqxfIujUQ+jy1VS3jumRJuYnOliaGcGOuTHsnBslRrBrfhS758dw2tIkztw+iQfunsZD9s4Q03joaXRPm8SD904Uxw/j8RYeuncWD9o1iXO2j+CMhRbOmGvjtLkWdi80sWuxjZ0M27nYwjaGLc60MD/ZgP6bxpnROqY6DaioblYqqNLaEHp21xSYlpYIlwyQD/rI+gOkvT6SfsrltBx5msMRllwIAtY1ouasHIOxMRTexFA4EyIXA0fkInAAci90PQGeE7jiXEC/Rc57ofDCiNxFhLeNcTjwZIMELksRSo5OM8IU6zA32Yb+NqR+wcsagFVAzvLz0mO7iNDPkywzjoFB3LU8CnqLXTg+KYqDe/qjTK9koGTg+8PAVgfydblpP4Cij0hpRWW3h2Yj4GpOA3NTbczRINCKtR8cwLsEnmIW1KGek3PHvkNhjClSNXAQHWuchwpYy3HFSnEKvdTJWt8/6OgGnnxo7GNTw9Dy8/vNwPBOfb9zLfMrGSADF116afjyv7ls6f/9y2ee9LHLb331bb3o1w6s+ycd3fALCKoBjIX+K9JKHHMZKEJkDSw8wA5FraGF1ZDCh2KYQQJ1h/0a/exsPIWNY6fkmY5jx+NEuyQDLyG7JksxBVoUHV1P10PTVHiGCGMIMlQoUqPAFcvksc1QpZ/G1uLbr2PNEKO0EKpVdKoTYXa0ivnxBq2sTeyY7WLn7Aj2LExgL0WrCtctnL59CmfunMVZu2bwQArUB582jYeeMY+HnD6Dh5w2dyc89IzZY+ceSMF7/s4JnLt9DGcvjuDMpRGcTv8QExTHE9izOIad86PYTuG8baaN7WrNnWxhbqyBKVo2x7m8NloLMVIJ0K1YtEKgQfNmzTro6w4148Bg0BCKgPz53LGT3wI5yj3yDMgyV7hGhT/5Bbn1Xobila4DyLMQhqALQ0YNQxnOT8f40DDvGe4ZBxSylpMUnqf1I4BHjeUa61QxM9HELOsw0gzAIIpcQDWs9wLuvE5QbiUDJQMlA8cz4CHs11F8d4JeVGKg0xAaGWqY7FYxWjNoVsE+HeDQAisCEY4wzrBfMRAN1FcLRHszABx3GMo+yMIyXF9/6iepHF1PR48M/KO/dvDw+Rdd6tmjMm65f8cMfC8XmO/l4vLakoHvloE/evs1nbf/0w2P+syVt73sQN587aGs9rM3H01OXxtIvd/LJFnvocNlccrZoqOp6nuf7Fgsp9aecBRQjrNnGHY8QnD27EQoQSm0QGHkh1BhWoCKp/hyk3dIqbZ4XP0AABAASURBVMT01YG0sPQmtD72QfMjDC2AUQA0Ygu1rk60q5hoR5y917E0RcvnbAe757o4bV7Rxu7ZNvZQLO6ZbRb+3TzeNdvCLrrq3zlPS+lch6K2TairGMGOGbq0mu6YaWDXdFRg55SlG2LnVETE9CsiugFhsGsqwM7pCnZNtwpo+ruYxq4ZpkXBvKNAl+UYwU6G7WK5dm5il5abwlrLtYsW27083jvXgWIPr9vD8u6glWKBInx2pIFpisexZow2yVdrs/4SgVPO0hRJkhRQK4daRLN0QOpo0eCEQsTA8L4ohNZtSMg7ERQADIYQiPp4H4QSFhbgrVEfRISxBBHvaZ03olOjNbZTp0W2iYlujGYdMAKK6BQZBTZ4/4X33sHweoXQvXsAvLCAB3PkFb4AD8q9ZKBk4CRlwGmz3iy7ehV66PjhxdDIagD2J3ocBKBhBOg2gCkaHubGapihoB1pBKgFllZX9gyZB7uywijiBHAy7C+8dlLsMZgsDPspy3ADV/RDG0kebGRm15Gef9SXrr6itMoqSd9n8C5/n3Mss7tfM7Dv4isaL3jbR8557xVfef6adF7bD9vPPrTmzuxlpp3T7rmy1qMYZYdTq0G/0R9QfFCmHuPMiYGHgaOIyRVeik5H2PsY76mLhABBlx1OaAWhERh2PIxYWBf1Z7ASLqUn/Q0uqffgswHjZ7T6Ao2KwQhF3PRIDXMTDVo0Ozht2zgecNo8HnLmEh5+9hIeetYiHrRnBufsGMfZOydxxvZxnL5tAnsWuthJobuDAnOB184XVtAAE/oOa9tishNSGAcYpb/bBEbqAI2jm0IdhSWU2hHVkH6FBRkZosJjGlPRqRtagasY7VQx3mlgtFXDeLNCxJhsVZh+BbNMWC3D2yZaWJxsYJuKX4rVM2jFPXvHJM7bM4Xz907j/NNm8KDTZnE+rcLn7p7BWbQU71kcxbaZLqZZ9nHm0W6EqJATAwp+8pTql+eyBFmW0iqaQX+ZABSzhvyrBTfg/TG8L0JGoUt1MFBXQSMGLa68R7xPgS7V+QzCQP0dW14OGmJhKIRrlSpGWk2MdVtFHbuseLMGVGPAWM+BxjFvj4yWEwemD0AE3+FWRi8ZKBk4lRlwrFzOiS57Ga4UgX0GwKEAsQXGGjEWp7vs60YwM9ZCsxbAcnKdp+zTuNxTrO6xjypcAfsX0eEDW8ZZw1FILbLGGDAPGUjU6SN6xDXX3X7+vv3XVFBu31cGhqPA9zXLMrP7IwP6W7A//9/fv3jpFV972hdvWf21W9bNK46m5gdWVtbHQ0EQctasQqharbLDydHr9VGt1uEY7hBQuBou9AtyCFJvCLBzcuxYPIQdDo7BQf1SxM4YOwe8YwqAWhaZFyqcfVcjy9l5SCEpaFGojdRDjFEQTrRjTHGWPsPZ+tJ4s7DAnr19Ag/YM1u8z/pACr4H7Z7EuTtGcfp8k9bPJrbT8rk4Ucf8eA2zoxUu4ccYbQbo1IB67Ll0D9QiD7UqKyqWZQE3DyQZMEgAVhe9gUcv8einOTbobtBivM6wIRiPVWF0eF5vA4MgEIpfSxhUKdirDG+ygu3YYISZdOsWE62A5QlYtpjlrGP3fAunLXVx+rYOztw2SiE+TkziLBXkO8dx2rYx7F4cxfa5DuYoyMdHqui2QjTqEWoNiyo7/LgiCEIHazPWCahRjAYugVDoegpcx4EgJxyX4sA7AG5CGL0PFK8aN3IpQt4jDcupYrMsozjOEPB+d5otTI+PYXZyHGOdJuqsiw5AmoZlOrrnJMEzba8HPKHu3ULPERqtRMlAycApyIA2/LtUy3Nmq8gcu38xXIXz4IIS2P1AGNagmp2f7GJpdhxzdLv1Gth1wlHIsjtiag5ePBxHHFW/XtjzcNzxXqDilhGKXYVsGFXgTRRQzO65fSN57Fc/f9Ui40gR4VT7OEHrY07QcpXFOoUY0F8jePtX/v3BV1+3/LI16VywmoQ/cduR/sKRtX6FJjqIyVFhxxJXQlj2MtUo4nFEMUtrKcWbdh6OHQhgwB4DIgLDjkU7EcsgK2DYsDfL87QQROkgo6EwQ9JPoBZYUGAF8KhHBh0VrYVgjbE0VcP2qRZ0GV6X43dMt3ncxI6pDoVfCwsTTSzSsrkwEWFuzGBmBBSrQtdiolPBKJel2hR3rapBk4KrwfSrESiWgTgArcGOZc2L2b5htygquF0Gz6X6nD1rluUYsPPsJykGRJ9hfQrYws86qKtIqHj7CbtV8pF50CoJeLoq8LReNFTCsn7qBuIRWVDcggIaaMSCVo31blioNXisYzHeDVh+Q8EYYHY8wvxEDfOTDSxSlOtrFIuTdYrfKjkgHxS022ebGPLTIh8N1r9KkVxhujHvVUgBKsjThHXoYTDo8R7kKH4lgmXScrJjx3DjKMLySQFB6jwnLp7xM+S09IZ8FpTP8U4N0yN1dFox62BgeJmOKV4rbAJQ74KPwDDJ8rNkoGTg/suAfOOqC89ZC44PUghYdkdgN4wo4GS/3cTkSBPj7WrxGlXEkzqxtnRFBxYx8AQ/AAh0845Cln2RAztf9mGek/EotLBhxJEr7CS+8uiv3rj6yNf+xccaGr/E94cB8/3Jpszl/sgAxYv81IX/NPEX7/3yT96Udl/br8w/+2Av3LuWmjo7ChHJOVMewEtKjULRij70X8cadg6gdS/mso12LDQ8wsBSuAkFHHsRkinwEO/YvWS8BrAaSXsoxoQEcN4gST2oESmSqP4cLaKcco/Qujg3UcGuhQbO3NnFedu6ePCuMTxw5xjOVkslrax7KNq2UcjNdGPMj9XRoQCkRkUYgh1gkTk/NE+ARYT2eeoaQXFsRMAd/ARYDoVjuRReWI9NgIJsK0z9ek5YT4Wha1kP4fWK4TFT9IAKd81TwQzg2IU68dAlelgwwh0wPC7Alm7uAhswKsNi1qtRBTr1ACN1gzF2wXMjEYVrE3tmanjAjnE8bM80HkyL7YN3TuBhu6fwgMUR7JpsYm5qAnG9Ac+BwbFgGS2xAwpa/feP6lfkAoBWcKdxgggIY2QkM2f9vYmRk4+MIjZPVrns18dE12BxskaB3aB1PGIYIEyDhurifjpWSNPUuY2G8xS+IciXEDi2DWM6XqE4Flx6SgZKBk4ZBrTNK9glcZxgl2NYNfYDec4PeoUn6uzrWvUKuo2YQtZywswxwuYwHJcczbKe/YwXw/51eLFlggwCeJgzPOX4owaDgOMVhxZs9DN7cM3Nb5jOj3zm6lt36iokyu37wgBvyfclnzKT+xkDb73khurjXv+Pj7l5LfztW1bkNw+s+R8/0vcT/ZxdiA0lDiuIaXm1nC6LCNkx8LmjWFVQeDIEFGg5l6B1mdqrJRMOxgLaoYB+8R4wlLR0KZr1ChSWPrAzomkypFCrsadpV0OMtiqYHq1jgeJrx2wbpy+O46ztEzjvtAWctXsWZ+yYxp6lCeycHy/enZobb2JytIFKCIQsh7DTyrncP0gcLY6KHMmAbopiyYor46CGo2hG4bIfLFxAgG8CEYHIFiz9d4ah2FOICAw0HsD+lDzhzhvLqBx48qKudsSKlOov4/pamjokLHuidRh4+sF6KDxShjt28AHT0Hd2O/UYahGdGa1jx8wo9iyM4qxdUwVXD9i7gHN3zeIc8nXm9ilMj1UxPVLDKAeDJi2/1cAVrxtENkMgGUJOMMTwbpEQT+WZEwknFakzyIUTDoYHAOLAo1mzTCfAeCvCaDvCeDtAhScLwc5rODsBeMtJBXTz9KtbomSgZKBk4O4Y0L5Sof2G9osKjad9iKVHx4cmO5luo8I+r4pOq4pqJNBxRF954pDEPsfAQsPo5TikaXCUgrBjCzhB9xyjdCKufe3RjayxnkYPH9jGIz6NrzWYxX2w3/+yNPe/Kpc1vjcZ2L/fB0/93XePv/Ndn3n6mm+96XDPPfXwxsbO1fXD4aB/VMT1oP+tqWJDxFJBiBo7iTrExfAugqOpzXmBExTwVDGOohTGQywg7JVy5MjyBP0k4VK2Qy9xSGh9FRFEsSne55zoVrlU3sLSFMXYbAt7F7rYO9fFrqk2dky0sX2ihW1To5idamFivIqREYNOR9BuWdS4DE+NjYAWxDA0sBTbKsAGVKvJIKeAJSgM9bWAjOv8x4O6DFv4doQWi8w64RvirlZUHLcdS98bYBOOc4C7ImcZt5BpuYk0ySlgc3ie8xm7ZXVJuvBuhFwqq9EEXa8ql0JOgPEuMDUGTE8IJiciTE91sTDTJactnLnYxFmLbZw+18bumRZ2TDewwEnAWCtCi+I2oqD1eYo0TZHwnvX6KRTqD32KephjqlPnJGMEi7OTxbuxI90G7yN4DwArAJyHCnP1UhtDXR2ceKbcSwZKBkoGviUDKkDvGqkSAp1aFVPjLcxz0j451kSVfZ93GTL2V47WCc/xRr+Uql8YFu10KGbF47hNIGJhuMRFo4vkHmNJHvzQl75w1bZ9Xjvm46KW3nuFAXOvpFomer9jgJ2EvPlfrmq+5QP/8oBbjspL03Dq1Yd65sEDE3c81ZjwSRPtEOCK90WHBBnqU0sRGwK5oWsZHMAzsivAQ67Z+ABQMatL5ypk9XUDcR7CDkXFUfEOLNVbJQ4w0owxM17DzoURWlon8eBztuFh5+zAQ85awnl75ilox7E41sIkZ94jVdASCBjLfPwm6Ki4hNBzp50BLIh3FgrQL5Thx0cRYZzjA+4F/zfLgvfgWI7qVxjlnheJCETuwFZEYT8rrAsK15NTD9J6DEYjen4QoqCXNKNVF0x09B3jOs5Y7OL8PdN40JnzeDB5Pv/0RVq4J2nNHWGcCrrVALHJYN0AXv+ZRNKDoytZrxCxk60QO2a7OHPXIk7bMc/JxShoICHPAJinfqhFXmgVNxrAMEOIAwTlVjJQMlAy8K0ZEBGISBHRse/gkAHLo1Y9xvzUGLbPT7LvaaNVtbDsBH2awGc5xybH1TDPa33hguc0FQN+UrVaGmW8WJgwQhhVOMJJLRN7/u3rvUf2//TTTWZR7vcyA+ZeTr9M/n7AgFphn/Pmd86/5+NX/uTBQfPXlqX1C9ccWN2bBc3QRHWElSoqUYyIlr7NfgSOPYmjGPXOQhw7BO0i6IjhI0nk9BegeMmJjL2Oc664jqcQUn1W2HE0ooAdT8gl6QjjrYjL3FXoT07tmG1iz3wXpy+N4bTto9iz2ML2mSrmRqsYo9hthgBXkGAc+6mMSIdgHwX2RNja2E8dOzRGIIEpAJoJtdgatgWt212xlc43ctWq+p3izmkJD4cQYdmOwULYuYoIVMzeFZZWZmMsVBcqDABT/AkKkegBrTgNE6DRFNnAIx046OsVQs5UzDarwHjDYna0gp20xp65fRz68176M15750exc7qDbeNNzI3VMdWOMFa36NLa3aGlt1sLeRxiuhVwYlHDrrlR7FkYx7bZFsY7QGTAPFkE3hvP9T0RgQjBZ0FIGKcTYkQdAAAQAElEQVQTMIJyKxkoGSgZ+JYMsOtgPygFwI1DCbjAhoD+VkUwM2axONPA9HiDk/QAITs5r9ZY9j3QcYp9DgcqFJZZw84JYD9poOkYCZAzXsaVrkiX8sTA28q0rY08/nPX37CHBgVh9Lvu5fE9yMDwjtyDCZZJ3b8YeNu7r47//HMfOPvWQe25R9Lqyw8n/kcOrvVncluR9UFCLSSwJuQScUg3gogp7LI0wPIcuDmotY2SBSICFYegwPJUKWqVzb2gWBZPM4qotIBwKTxmZ9KmmtIf8F+caGIHl7n1lwd2TFOwTjULMTs3VqW4tRitgwIK4MQb1QiILKA9i+NsO6dSc1xCSpIBl74HXPpOiYx+jzz37Kg8y4diY/GK61T4UU8dCys83+VHkSYL841c7T8V32nyW+nptd8IRZoG0LjQjeJV42r9dNKgHXmeDihgB+RkwKW2BHk2KODJm6HCrXMZTi0Y7YbBaMtShEaY7MaYGWtgfrLJ+9CC3pM98+PYM9eFCtwzFsdxJicYexdGof9gQt9ZXuA91OvaNaAaohCpwoJwqQ4cCFhGgRgUfnBSo2HDd6VRbiUDJQMlA9+UARGwD8Gxzak45ThCvVqsytWrQKvBcaIRodMIUYtDRByDwiDgdbbod7TPARyPhRZbhnGwGoaBY1sIS+OAGmw0bGOQVdYyc96Rnjz25/+g/AUD3Msbh4Z7OYcy+VOWgX0XX9H4wBWHfvBrR+MX394LnrOcmXMkjhsUHOJ8H5VAYNhhGDZ45CE8ra8KiIUqlZzLzc6kELoeGZy+SynaVQDwfDQJTyHLE6D65YTYc6YsqEcBxhp1zI40sXu+jXO2j+D8XRM4d+cUzlgcpXBqY7ZTg/4r1mYMcGVbs4NQqMEA1NUFwI5HYGGEn8bAGoKFNxAoLMPV1ev0UlYFDiya8MPQpeP1BN3jdw3bwvHh342fRYDiu7n2TtdsHmyVa8vVtJVihdZN65jzwzkH7ZC1czbkJSAvitAKaJQmP47lIhHkIWPamp6mFQZALQI6NHnPjjWxON3G3sVJnL97Gg8+fQEPP2MOjzxzHo+g+9DTZ3DWjmlaYycwNVKD3iu1kivfzAbMtshDy1YAmp8FjIWIoNxKBkoGSga+HQa0f1LcNS4HqmJcMA4cW4AGBe0oZ9OjHD/a9Rp01U/7P+0PM1po2Styeg04odXVS9EP6ettAQVvFATQ/lFEsNZPcfvyxviKjx57zdrR3XfNtzy+Zxkw92xyZWr3FwZe/raPt97+wcsf/6VbVn/50IZ98nIiS1GtEfV6PehPaDW5dKzfgg/Y2EF4Z+BygVNxKtoRsOegeIWlgFUhq7jLur5lh2B5nf7HlYjE1oygHVuMNyuYp0jaNtWG/ovW3Qtd6H+k2jnXwgKXhqbaFbQYL0QKT2trPsgx2Mix3s/Q12/tM+uUAnQowOhhmaQQtAG00zIUSiqiFCwCOyuAsSjs6KoHKMKog3F329Y16t7d+Xs7zLOMW9AybEHz3fJvuTkDdZ5BB6ShqBes8B4GtKIHsDYoOBExEKKIpBGJnPd1QCIHxZftAPbzcOTWGhRitl0zmB6tYdtMHbsXOzhj2xjO3D6Js3dO4KwdYzh9aQLbZ7uYoTW22whAIwgMr8cWwI03wQutH8xL82MIPAsvIkU0PS5RMlAyUDLwzRjY6g81DrsOiEgBy77OMFDYZ1q6usI0wvFjrNNCu9VAFFgEHA90Uq+rQ7l2cJzGe2j/I7DWIkv6AFeoXJbCcWWPwxTEWPQyCVf62LOah4+64K2XVFFu9xoDeg/vtcTLhE9NBp73R/s7n7zplifZkemXr+Xho1f62Wia+SDp9VGnGmlWKEoEiKhoVPto28/Z8H1hCmUHwADJU1jjKXwoJwMPy9msZw+QUnimgwHyATsFIiKFrWqMyW4d8xMtbJ/uYvtMC0vTdWybbWJ+qsZl7AomOhbUtujUAa4OIWb+IQJI5pHpKwS5g3eC3AMpP1IAPISwgBYGQhfgRQUA7fhYTGxthh4Wjx0UPYzGZOD0g4cn2i4s3xa0Hlv4RuX0jK9cHHMZMVewflx9gwOFpAQUkFtuMAzjJCPj5CT3pvgPZb0BCjGr+fHWI46AVhVoEp0GoL98MDMGilvwfhIdYLQdoFURxBa8W8zU8z4xc94i5iEEmK8QBqCodbw/jtH0POhHuZUMlAyUDHwLBrb6w61oemzYoefsSLSfz9jRGclRYUc01m1gZnIEo+06apUYxetVHJe24ooJiv6IPRX7uxxxHMO7HJGuQIqjhTeHjmMZB4i+M2Mmqv/wjYOV2a28S/eeZ4Cjwz2faJniqcvAU3/33ePXHUyek4XdCw5vpA/PxVRZW3YJHoWy01lpmqF4v5ImOuoSeMuGbywKscQAIRgCtbQGFLCGHYOIQERokfO0oiYAZ7aSDVCRFCO07i6Mt6BfBjpz5xTO3DmJnYttLFDMdpoBhVLATgQQgJ3IEMYA1hqIhDAI6VpCCA99YV9k6OLb2jxjfSPw1D22f/8TUvGquR5z9YDYqi29x+1C/13AiJahW+DchHyjuA9qXeWDAYVlPFIO0N1CkRKPNdwAMOAgIEKfI8B7hWPxGa3wF64GM9pWmXlY7iUDJQMlA98xAzmkMG44qlkRKQwxXc68J0brmBhtcZXIs1/ycBzLGIU9FHsp9j3gZnSQ4SSeXjACDMc1KWIIrDGwNkQUV4PEBWeuDNzDX/62d8cot3uFAR0/7pWEy0RPLQb0v5Q84Q3vOu2W1egN196+8coja/3zA2uDSuikFmaITU6LGhu9DyDOIncBda1Fys6BRjvkJoNDSg2TonjlQHuFLOeMFtSsOWewOQxnx5E1aIYButUIE80Ic6MN7JhuYe/SeCFgT989jt3bulicrWF8NEStHsEwfuaZDs2sfdXAdGmA5SwZ7KakgGF3ZKmYApYgYElYMrUzQjenH7yep1BAj+8OOtvmtXIcvvkFd5fIiRem/xXsDgA64djC8bTc1a81UYGqULG6BdLMRLjTIqHfDE5Tj/4WBvQnOQbpEDlvXM6bpQOJpqcQ4T0T+jRDOrpvladwGXDsntFf7iUDJQP3Ywa+h6rrZFj7Ese+Sifh1dhgtFvB9FirQLsRohJiKFLZH1mOGuCI4jgWgB2e9kfgZuAgnmOYdwz2CI0pViRDGmrE2Nmg2v2x1X6wwKjlfi8wYO6FNMskTzEG9u2/pvL3X/7AAw4k1QuuuW3tqai0F44cXWfD9YipYkLrEFKABsZCxFILRhAEgGw+Xtro2dAhORgN1lqIMF4O6G/AJkmCbJAgFGC0XsH8RAe7F8Zw+rZpnLFjCqdtm8DOuS5mxqvQ//bUaQmaFSBiB2OZB3VQIYT7FEg0BiN1AHUSqIsBFkEExVYILJZuKGiFFmGPcvveOFBu9YfCLYncgg4IanUX73lfMiJFynuTJCkFbYoe/f0kQ4GU976Y0ORwnNzou2iA8NnCnTZN804BPNgaROgt95KBkoGSge+IgaL/EE642QVq3wP2VyHHC/11G31Frd2wGGnG0O97VMOQY1wAQ4GqfZRzHLw4nmmGmo7+8o4CFMSW/ZeOcSpikbOf6/ftkfX+ebeu9R7+vL/cz5FLrypxTzLA23ZPJlemdaox8MKLLm3/2z9/8gevPpy+4nBin4Raa3Ktn0iz2YSngvQuY/vPC9GYUdVknLGqgHRszMpFYIVakgKWs1UVqtrADUWskwAMhaN4EXYKITuFZiyY6lYL0XrGjgmcvWsCZ+4Y43EH0yMRxatBTEUTYGvTx1d4IJSnhp2MBbNHkTVP6apP0ckIeJ4QQ4HEAw0sAM60gSK+AMdcfP1mGGSYoPGG15hjQHERTuqNlLI+MgTA+0Wwc9dwHha78POuYBBIKMBJit4BRXE8nDEwHNCO3/Bew1hAQt4HtYfzDkrEY7re8tkRpmAKDDnmdcxfAByP4h4ARfnolHvJQMlAycD3xIAOA8MEDERFKPsd/eWUCrurZuSg/51whFaTFg0sVa78WfZIomOWT4txD0bYp5kiCfUVFl4BLIMiGmyqFX1/1slG6hcOreaPjlbdbBG5/LhHGSDd92h6ZWKnEAO/+ucfbX72qmsftWbbL15Og8evpG48rjdMp9OBoWKMggi5owDxQdGYHa2wjmKWQWRBpayHodA1WQLJBtDZqS4l92mBG7DF52zoVoBaZDCi7yV1Kpgdr2Nxugn9bdEdsy3MT9Qw2bUUsYI4cGDvgSzxSAYe+cBBxZbqJst8mRw4YYYYRgMhQzi6BTSM5fYEKKC8RmTYt96ZAMuLu8O3vvikjMEaF+VWV1Ec3OnD80gx5HiLGgbeaTe8IQq9P4advjUGIWFEYMTC2gCWN07jiAi4Y2sTh+L+HjtmdkLoseGHgk65lwyUDJzwDJygBWR/4gTQ8cxyPLC0ytoMiK0DhySMdaqYGGnQbaNeqRb9kcspYh2BDPranOfVIlIMD8fXUkQAjn8rKytY3cgiH9fOXh6EZ150qQ+Pj1f6v3cGzPeeRJnCqcjAvouvaFxy1YFHrOf15ydS+8F+Ll1YY/r9DVhrUGOj7m2wMfsKm3OM3ERwhqLWAt44iMkoa1NEbPBRliF0gGGrT7nmv5E4bHgDH1fR7TaxMDuGndumsGvbNBZn25ibqmNyNMRIW9CqAfo7sIHkMOxkhL1OmgiXqi11saVABoIcRfqWnZLCe0e9y0AwgPDCMikgtPoBjgG5+ukyOYBx7gwGbe4qlBWbh6ecI+RgCEBI1xa0zqSMnOMOkCcD3odNQBx4S5Hyvuci9A/hyK3noKBgFI1WpMGxAXp/jgcvg4gcBxSbaF4sTOGqn8DdoohefpQMlAyUDHzHDLD741iBov9RIavf0/B5Al0hbNUijkNtzEyOYXKsi2aNQpZ9kgpZR4EKHU2MhWf/59jfgVvOPordKLzwgJ1fFFiOlxbrGwPjTG3+hoPLD7zuy58Y4dlyvwcZMPdgWmVSpwgDL3/bu1vv+djlj9lA64WZrf1Qkpu2914CNtY4DDDorReNs1qtI2eLzWnd1AbsRJswRWTxpa4Mng3dsKFbWt0CE8KYgG3fQzuKQDI0Yodt0y2cvjCCs7ZPYtfiKBYm2xhvxWhWDGfFwg4F7GiYuvcQ5iXQP8AIEAV6jqTzHChe9WFmORmYQ0SYHyMBLAU/NncmgQI8VpcOwA4Hd9r8nY7uTwcqYBVa5y1X/ZBvwgmJdEWk4QcPhx5+6q2h83X7VnKOF25B4yp466A3WKzc6Tq9vxqwda36S5QMlAyUDHzXDGx1a5udlvZFumqo36OoRKAltooJrhSOtatoxpbGGZpAHMcwxs9pjHEcjzQJD8NxRlgMg2IMok/31dVVVOIa0jyT1fVevdpsnXPdLb1t+uVpPV/inmHA3DPJlKmcKgy88KJLa5/4yvIPu8bMS1ZS/PB6mnWEW7dRp/AMEVJpWDHo9/sUsa6oWaDKygAAEABJREFUtlVrKdjAMQB8wjDPRu3BlX/0csblSkrKLgBiEVEddWJgtm2xo2uxZ8LijJkKzlxoYudUDdOdiPkYdgug1dWhz0QGiUfGdJx2Guw1Aj61AUUs+xMI+w4xxQfLA24CIwE0BZ+D+kvoB10CAGMOQQ93FBs7JAxDgWMuis0x0jdDEekU+viGdSUvyr8jm0NY3mtDXoUhKKACcwvY3JTau0uT4wA0vLh/AqgLbhrG21bcy8wxCwjccQD9CmECCpRbyUDJwD3FwP0uHRpT9UUzcGgafknYGXiE0LGjRkvJSN1idqSCiRbQquaIrEPGFcbMRxzxYoheyN7PsT/yHONE2JltsigiiGp1rG2so1aNYSSLsyw/I838g79au54pbkYsne+ZAfM9p1AmcMow8Oq/fk/98i9f+7isOvqy21b6j1obuKYYy+ZI6eI9jMuxJSvYbrlE7yEUppyCUtAAAQNDa6EQWmGttWzsoBBhPBHOTC0mRurYPjeGM5cmcO6uaexdmMDiZBNjzQDtCoqfOlGhKl5pNbxWERSuF6OBBTRbhROmv4niRPHBgMIdfgzTGvrv/vPO8e8+Thk6ZEC5Oh4o7v235hh32vS+3SngGxx8u/G+weVlcMlAyUDJwDdgwLPv8uAHxxeOIyB4qKJURGDZqdU5JrUoZtu1AN1GjHa9ikoUw3J8AwyHPl8AxzZXjJHgWDkMMhAbAiIaz/CaiRTBw75w9XXb9u3TaT7K7R5ggMTeA6mUSZz0DLzw99/b/sgnbvjp1cS/anUj/YEorlQgRlSMirAR6pqLGzZaEWG7JFhrC4FCKHQ9hax37Axyxss88jwHfAZ9jaAaOXSbFguTLZxGEXvOngWctXsRs5NjaLWaCNnWdXbMpNngUWxGLa2F744PFTaKO0JKX8lAyUDJQMlAycD3zgBHLOj44ilSjTGwFohCg2qtggZXJZuNGurViMYaMEYOoWAVOI6CDobCV40rCi2JvmKQ0XobRCEsxW/OlcKNJK8n3j7w8NGN83HGF2oar8T3zkApZL93Dk/6FC74s0tGvnDrzU8dSOOXEx89LBUbprlIu92GNuahuMxBaXqnumpDFYYqjMpZTjBdJshTR2RAnqEaCZo1i7FOiLmJKrbPtouf01qkf7oLVCvDJJMEUKj2Vc3sPaD5Hg+UW8lAyUDJwP2cgbL69xQDQqMJBxovxVizlaqOa1t+6lDGASJrUKsEaNRD1GsRYo5r1jh4FbIcsIRi1tCKIxwPPf3wOUBXf1vWmABCOI6R/RRytJeND0z0wOXUTTBSud8DDJh7II0yiZOUATZYefGffKT7sStu+NFVNJ+TRe2zlwfO9hLPhmehFlVrDHSGKWyUQovsXavKNGAgsMJ4sEX7VSEbsEFXQ4sOG/7kaKX4NYJdC6MUsV0sTNQxWgdiC0QBIAJoOkMM/Y55sX/AN9p01qz4RufL8JKBkoGSgZKBkoFvxoAIBx9GUMMJnWIsEtkK8xyXNNRzxdBSxEbotKroNCPUIovIAMgG8I5GG3q3dhpmh2OmB68LoeNazlVKmAgprbKHlnuNlYE84ItfuHHPxRdfEW1dV7rfPQPmu7+0vPJkZ+CC//rB9qe+eMNjemHrecsD84B1b6Ow1gKCqGiA+oUuccNlk2FdXeF4SleFtnpDoQsjVJ8Cp401zRHQrFqxgiZnsOOdCi2xTWyb6WBxuo2ZsRpGGwZVC0jGjiJHsYkIk5Ov8xcB5UfJQMlAyUDJQMnAvcgAhyDQHsNxyBe5bBlSAo5vFVpdWo0KRjt1dJqV4rsckieFsccxoopVESmuO/5Dw3WMNEEIRS9xOLS6YXsZ5g71eqd/+sgt1ePjl/7vjgHz3V1WXnWyM/DWiy+pfu6aGx+ahO3nHdnwD/Nxo9rLLCq1JsbGxrC+vs7lk4gCNQclqtpaIXJHQ/Vs3N4Y5AzLaT1Nc85KucwSUsA2ajEm2w3MjzWxNNXCtql28YWuqZEYzaogFIA9APTf06aDrLDi6ix2C4anmSzzo6fcSwZKBkoGTjYGyvKeFAwIpChnIV3VS4hIYUXlcAaXOp73iEOg1apgpFtHh0K2HgmvzOF8htxrHEbTneOiGnZ0fNRDl2VQIavfNXG8YpBmyLxFP3OtWrN7xtU3Hxj13ovGLfHdM6Ca4bu/urzypGTg4iuuiC6/JT0viTvPWs3swzNTafQSL3F1ODlcX9HfvoshnGmqytR3f7SiupTvYTBsdmx7bPADCtg+Z6ZZnrKZZqhVLCY6NcxPtrFjZhQL4w3of+ua7FbRqhiE+sSx1+BlyDNXdBhMpnipXl0ctzkK5OMOS2/JQMlAyUDJQMnAPcbA8WMOhyWIjk8UozlzcBz/9PU6qlVEKmRrQPfYqwUG+lOSFKEUssIoBC92HAUVvBwiMgQTdlnKoTQrjiuVClbXNiqDHHuOrOTzH/wg7UR6QYnvmgG9bd/1xeWFJwwD33ZBLr7Y23e89/CZX7pt4/lrUv9hZysdzhglCILCQponKRuogfU5xFOccloqIsfSFxE2XI8sz6GzTi/0c1bqGbcaG4y3YyxOd7FrYQx7l8awc3Yc053q5n/nAsBGneXqWJiwgsCyh2Aw+wx+gg0dxzbDDuXYQekpGSgZKBkoGSgZuAcZOH7c4dAEPfb0CLWlrjiqH9wCC9Rr+P+z9x/wum1ZXSD6H3Ou8OWd98npxqq6laEIgoJFkFYEC0QFA2WppaCYEBF49rlqG1Ae2vwaffc9u0t57etn0S2tSCnJS5MKigtF5Vs3nrDPznnvL6615uz/mN/37bPPuefccOqGE9Y6a6yZ05hjzvGfY639HcxMCKYnamhWIhplXDDEOBpcnLHwJEdrq6exB2JZl4O1lnq0AF9UMtbT76BW2lqtZsTExyqNqTMXcCFiE+X9BXDAfAFly6J3IAf+v0/+7JueWtr/CxsD+we3Mz8ncWziOEYaxQHAhhVFEMvjIwxfmRhDEREfFqynKVboFyGwpesIcou8h9g6TDRizM00cPr4FO4/OU1r7BROH6ljphGhkRrEzF9kRfhPDuggB8Esq1ErL73lXXKg5EDJgZIDJQdedw4c1kGOrSsBVE7eUO8JQaggjYF6CjQIZpvVBI2qRaOSIImiAFbBy7MiR0uN6kkQtjKK5b06IWSpN2NabRXcWroOZiZuTL/jvz3xVCtkKh+3zAFzyyXLgnccB/7ED//c8d0s+eBWP/rGTh4dLSTm2jKIwwITurr8cuh/fKAgVkQgIkPEyaUoIsMwj61Zv4est4/YFNBfJjg+38TZE5M4e3IKZ+genY0w1QBaVaDC46z1AArhKdWAB1j1wqn0aTyTXur2MuzG9e5Llbuj08vOlxwoOVByoOTA68QBKiMaXK42pvpqCGsN9Y+lvtJfKqjRMNOopmjWqmhWK6jQEKS/7OOoFxXMXtVRJlhgQYOPeBf8Wof+8Zg1hiBXGrnE77y4tHnCD9Hv1aZL3yvigHlFucvMdywH3vfof5hf3/Uf2O2Zb07r08cHhTFZ4eH1Y1WXg0t2SESZ+tt3OlARxjqgYAq4AoWLT+OHC7OAYbnpWoyTtMTed2IG505M4eRcA9NNy8XNnAU0K9tgO6xHYBA2BAuwai5kAILyKjlQcqDkQMmBkgOvCgdurRKC2HFBob4a+Y1EVGIeLgPyAb05EDFdAex0q4GJegVpElGvsTzfZBKQArTkjopTx40UnPdQn6EOjSwVIDNkhTN7XXdfOjH/pkcfDcmMLe9b4YC5lUJlmTuLA+//5z81uTWw377Ww5/sepzpZZlJeIpMFFXytBjQJvhShIstLESoWBg4vv4ovPBlCWhF9dATZ8HV7Lmq61y8c80KTkw2cN/cBB44No0zRyYxP13hKRWKe7mIPQZZHqigNZbVg+sYCmKtILSinNTTrLollRwoOVByoORAyYHXnQNCSwvGNGrdA9Ya6iwTdJnafGhYDb9/3qpVMN2qY7JZQz0xiGjuocUGwjr0f/g6DGZBTceqgh4FlZ9QCTrq1X7msNstZju5+ZKPtn+O7y5RXrfIAUUst1i0LHYncODHPvJ0ujuY/n3re/7bXJQ+MCgc2u191NMkfBOr3+wYLizhYESE6090KQbyMLBxwrVnURQEpf0+9JMC4YpuVGIcmW7iweMzOEcAe3K2gSMtC2JbRESmhsvWsRanrrfQhcsq6LIhrmptT3E0szLiTr7LvpccKDlQcqDkwJ3OASdUTBzE8EkPbzW+0AlAVo08mqVCI85EvYaZiRZmJ2rUeRaJFJAig+dbypCPulRgMb48gesw3hIYR3DOoT/Isd3p1Xf2uo+srD43Oc5buq+cA+aVFylL3CkceOwJH//us3tv2+jYbxvY6lvXd/ZsLxugWU+xv7XGxeegCxMErNDXIWMyFl4MFHyK+mGgi1DHHTHcrFcxNzuFM8eP4qFTR3F2lgu6ZlFPwDq5Dfgcg2KAjNZeLzGrp5jx1vKeycJ04wdc5hlGHYACWiWUV8mBkgMlB0oO3N0cuENGp/pKdZ8n8PQEqvomMY1jtBpNTE9NYKbZQKsS0SJLXUqdF74/8AS1NOKICLzqzjFRp4qJoASx0F/v2Wv3pJfjRNKozN0hLLktu2luy16VnfqCOaA/s/XRj/72/U8ubr9vbT//PUVUa9i0JobWV89T43SzCckddJE6LlLeUFIAS6yJQgBH6nFxDgEpkEYWE0SrR6caODvfxAPHp3BsuoGpRgU14tWY+S17PhQqQ0uuAQ+igIGuW+inQWweenkudiX1l1RyoORAyYGSAyUH3jAO0IhjgrICbSuC8RX0lb46ZIRXhUiXLzPRalpMT1TQqEZIEwNDi6yjXlVdWlCRqhFolJ0leIdPFwAxhLahUkEBjyL36PYHEzaun0Z53TIHCDFuuWxZ8DblAMGp/OeFjx799MW1P7w6iL9pD5WTHScWJiYYjblQgSwrDnovTBIYwFsSF7E18Fx4vaKLge8jwwAxUar+93xnj83grWfn8fbTEzg3F2NuCmjUARuxKBGwVpsXtOg6Ez69Za0Q8GIab3qYj+1BEnjEcEzVBT+mkOEGD2HhG9ENst4oqowrOVByoORAyYGSA9dwQPXOMEKoFw3fDJIYISSqJmh6QbOsZyCn62iVTajrJqjzJhugVbZKICswFjQEORSi/hQFgTHEwCsIpi4NRhvPN5B8S6nf0oLaL2J6bAXFoGhF1cabP/jYEzHK65Y4oDjjlgqWhW5fDvzIz63UPvfc0le2feV9+4PiwYHziTEG1hqIhCUaOu8JXkWEcX4Y5oIDF56IwIT8Fvo/kvDAiSYtsfOzTZw+OonTR5o4PlXFTCNCJABIXONcyKCFlwEYiFjWwRWPG10CB9ZNulFqGVdyoORAyYGSA280B+619oVgVknH7fnw1GeO5KHWUxqIGAdYAySEnJUEBLFAQmQbxxaGbyyNGYJXL5rV6AOOelU1XgGqjVsAABAASURBVAhc9zAmQmtyquYQv2354pXp65LL4MvkwJDTLzNzme3254B+F/tbv/3Jd0ql+Uf7WfZI3u8lkneRIEdifViEnqssh/C0aAECV8DRn0EMXebzeUEA6yE5kBQGdWsx20hxYraB08cnceLYZDiJ1msWIuBCP0y6+FmW8VzTtz/Dyh6WHCg5UHKg5EDJgRfhwBjEiggNNABVIt9SghSjQlRbTROC24imGYE4D5D0U4NxOYwuDStpUK21klbgbGJNHL+p1mrcr/ElvXIOmFdepCxxu3KAC0T+4//x789t9Oy32drEV3S6WSMSJwmBaswzpfUFhGtM0ac3ljEgCB0CT4hDQK7M65liuBATGDTjGNM8es63EhydSnBkOsX0hEWlCihQ9VoftB4+RreIBN/ICf6X8yjzlBwoOVByoORAyYHbhQNqYRURqswhab8cVaXqPdWlsTWopBZ1/Y8RCGhtREgVdCkzaWYlbyAKcVkPwuUgMqyPPgxYYS/HuYFEX/83/vWvl1bZwKNX9jCvLHuZ+3bmwLf84E9M72PiW9ba8k0rO52j9UbL1HhSrNASa1wOKXICVwcaZOG4kJwAhXc8PDJeVyUtsoDjXSARG0DsbLOG41N1nJqmO0kQ2zCoVwC+SQHXH0mBMLgwxyTBD1662OmUd8mBkgMlB0oOvDYcKGt9HTggBKJGIuileq8oqDtJSSSoV2M0GxW0SGkcwYrRbAckojpRQpjGJurgkfVH42nadcw/8HZirydf89knL7/7/Ic/nYTM5eNlc+Bajr/sYmXG240D+isFa4P61+/76ndsZeaMrTSkgEeVp0T9XVdLwKr/i5cuJCFIBReRLifLhSQ0rYoMF1pBwKv/6YHFAPXE4MR0E6fnJnDmSAtHJitopBK+i9XFnOcO11+jakJ0CWQDG8pHyYGSAyUHSg7cgRxQfal0uOuq11T/eUYSx6KWxphs1FCvVZCqhYfGoIJGo4Jo9/qyLHJwGyrLOLFQ/eusNW1n3oGJ6Q987OOf/fLvf+znJ857mnIPcpeeF+OAebHEMu3O4cDPXPhvZ21j9tvaLrmvkznT7Wc8+YGLBDwhCpcW4Hny8yIIl1pgSRrWzwwchNZZYRkPBb71qoH+V7NnT07ivlOTODXfwlQjQcSaiiyHglgHXcqhtvJRcqDkQMmBkgMlB+4SDgjHoUSH9wEgJbakTQhKVJ9Qi2yzmmCiWcVEvYokJqTyBcLfmRDIsmi4RSS4+tC6NBSi8gzGAr3cy9J2u9FB6xs6yfHv/43L+I7Hv/c/veODj31+9vyHnq+wjBbR4iXdgAPk+g1iy6g7igPf8Y//89Ryt/jGdmHf0/embpIqBlwgcRyHBefAaeZq8WqJ5ULUwQlXoiEQ1VNj+EUQRDDME9sINb4qmZms4tiRBs4cb+LU0Rbmp1JaYyOtCUXhURD4gvlhBGFBaqUkPa0q0VveJQdKDpQcKDkAoGTCnckBEQkdFxm6BJQ4rN9qiUGzFqPVqNIim6CSxEgiC2tCsRc8tPw40kKYl8YjAl4RQVqbkMWt3tRKx793Pa99/5o0/v4vfPyzf+WnPvGp9/3eH/iZd/+lf/WJ+R/7yNPpuHzpXuWAueotfXciB/S0lqP23r2B/WM9Z44XDoi5ihK+4igGA+QecASvDgS1SkL46j30UwND66q1MfKCJ8IO8/aZi0B2drKBk8cmcPZUE8ePVDA9adCogJZdAAVLFQLvhKUBrj8cvjSsdDiu9JccKDlQcqDkQMmBO40DVJXUcQZjACpCvedoyKHO1L/rMuIw0Ugx0UzRqlUIZA0cjUhFkcHnOfQ/SMD4oh42LG+NgSF5l1MP54ikgL7l7A0yZNSr212frmz3z6zs+a/fKWp/dTNL/8F2nv79jy+sfs9P/drnvvF9/+hnHvqe//U3Wvo54bjqe9019zoD7uTxc3HJM1vPPLiw2f/W3Y5/a69fGP2+1YCA1AiiKAK4eBwiFN6iEEvwOZxyIx6WXq+vQdQkSwRsaaGd4GuSIzMNHJ+v4+hcHbXUwSJHlgMFCaxLiWsZ3pF7nlTeJQdKDpQcKDlQcuAu5YCIXDMy6l4oVWmRbVQiNKtp+KMvNSApwNXcmq40LGiCo+EhFQTIAqFG1l8TMnQlKFRAhPE0KIlJkqhSn4Kt3t9H5Wu7SL9rD/X//vIufui3P7f25z/0+Z/+qr/xr37xxPnHH6eixz19Dbl7T7Pgzh38D/7Ex6YX1/Nv2Oj4L9/P8ka/34f4HGnkERGl6oJxEBTQZWIBglowLCJgADwuMn8BK8xPqkcWsxNVnDkyjbPHpnBsroFKBYS3GQZ6Wiw8/YAYsEaSoLxKDpQcKDlwd3CgHEXJges4INRxSgh6k4qPms97gRJozaHKRCVGALFVepJIqFMd9DdkHXWxiEAvkaHrvWeaY3nPaAcGmB+svYBaZhPq4ar1aBCa1lOPqupygtw8z5N+JjM9n761Z5rfupGlf+O5LXn0Fz+39X2/+au9b/pz/9OvnTnvg4LHvXjpzNyL477jx/zYE0/EC6vb73BJ870DSY/0B04o7EgMhT82AZw6xwXDJXJ4sIYLCc6joAVWv4+Fzwl8gal6HEDs0ekajs3UMc1XJc0kYn1cgMyb5y4sPl2PY7L2cM2lv+RAyYGSAyUHSg7cOxwQ6k+qSVRTQSWyBKOgxvWwfFpafCKSVYUJQERw+BLRsIJiH8CsgfAtqYPWV0kE9cQQyAJpLEx36Ha72Nrtmq39QX2nJyf2BvGX7aH5/m1M/j+eXO1/3+/+yC+99/3//PFJ3IOXuQfHfLsM+Qvqx7NP5ke2utHXDaT2Li6bCkErl4xHZHVhFNAToTcCJ8Nm9JvYSBwMF4+eCjOC2YF+w1NkaHIRqvX17IkWzh5pYZ5W2WZsEXuBKSyACKCfN7xh0AHqaIowWN4lB0oOlBwoOVBy4F7hgOpQ8fo2E6AhFrUESAk8E74JtdTBNjKw1kLkWg0pMgyLB8GpYbrmMQAEWiftUNStRSBLfS1Fn9rXIaWll1WDih1ZViCj4aqT+bgv6cTy9uDt+776nV2Z/ofPbebf+zV/5/94z5/+Zz9bxz10KQfvoeHeHUP9/g8/O/H5y91v2JP0D7Z7+bTYSKrVKippzAUACvkAfQq7MVenl8sElhZaJeVC+GaWgDQyDq1GglPHWnjozBzOHpvGbCNGhUUt08VZGJ+AbRDLshYuQI/wwOiTHq2upJIDJQdKDrwOHCibKDnw+nFAX2AqjVsUGfuGrhqOiFtB3IpKEqNaq6BBiuMYIqovPfRPUGhoCgVUJyuJSEgX2m5Bre1JjpaijKo14xtQJX3DmjuP3GVQkBvbCPVqDc16Ay3SRK2BSM1XXuxue9C4tLr9nu0s+etbReNffmaxff5L/vK//fLv/vFPN1hWcJdf5i4f3103vPOP++i3P/GJt13eav+R1b3B/Z1+FkdRhFo1RRTZMF4KbhB8DwFoQhUPWL4CschhhKc9BbgsgyhGrVLBVCvFifkWTh+fxvGZGM0KaI0FmD0sQs96PBcMYwCWF8M64MADI8qr5EDJgZIDJQdKDtxbHJDhcIscwaDDYJrGmJiYwPT0NI1DTahe1s/3AiDVt58OEJEDgl5GAInhEaGQIeWSIEMMtcVKlMKZiGDWQ/U61ApMYBvRTWmEakYeNVAfEy13upksbrQbz2/03r3Uq3xwLz3+Tx9/8uk///X/w88/8Dc+/OtVlmdjuCsvc1eO6lUc1O1WVbb06Zlenn51Zivv3u1m9e6gRwHPw+LQ714dT3D6SkMJXGFWuHroUogZVDk2MBDoSS61wGTVYJo0Q6vsdFPQqANxRPzrgaKgy+LKAz2VOlp01a8nSmuNeksqOVByoORAyYGSA3clB1TvKV0/OOLREFVQl+YEkWosqlKhzk7UMD9VR/gbE77WlLwPH36Oq0DQwdS+MAm8sYEcDU0FK/M0Lokai0Yk1sAwrqAe9k7CZwrWWoh4qB4WGpIihguXQynPspAnTlJUGi1TmMrEvou/JGod/2uL2+7v/sbvbP2RP/Mjv3z2/Icer+AuvMxdOKa7dkgf/rRPfvOTn38b0tp7iyKezgYFT3J9CnIXOSXeRjVAUhS5wFLgDQYUfJJ1NK5a9LxgwHcXGYW+EhU4MpHg+GSE0/rHXQSysSBcQqlwFvBK9GskvdCFBS487wxPiADXlyaVVHKg5EDJgcMcKP0lB+4KDhBjUodeHYonsByHvFjaQi161Kk0uKISGcw2qU9n6zgzm+JYK8Z0wyKVDJ6A0xPEZqRO4dBxEqjHCjPv4OiC2lz/jiUQ80d8i2pIClqdow5nI6rnvWGMGAxYT659oMXWJjGIe1GvWNSpyJsE1XSSbq9/Nkf6LWv7/oc+fnn7+/7rJ9f/wAcfe2L2/Hk/0uy4K667ajB3xYy8yCD+2698dC6dnP06k9Qf6fayVIGlJfgUziIxKjwYUA8XC0WdIQ/PRaJValrBxZOrxVY8mmmEuVYVJ2ZbmJusQX/MOWY9XC/IPbiwwEVKD/NiRExmVWyDT6awPXrKu+RAyYGSAyUHSg7cAxxQYHt4mI661lPnqh6uJYKpRoqjMzUcn22Q6jgyWcVUM0EtMcw5QJ4NkGV9DPgmVd08H8DRYpsXGfQ/USj4GlTDCly9V/0tEILVQApYaYVVP3g5EhgHa6DWWjp80+oDaX+U+r0MnX5e7xX2zXuZ/fatQfqDTy7s/fnfrv7q277nLvpfwobYRBlyJ9M90Pfzj/vomctL7+wWyXv3e9m0DrmSRDBiIeA06gGLIFURqIzAK/RSlGsswFNcWChcSNYXaPDENstXICePzmN+bgbNWgRdpHlOAFtowZJKDpQcKDlQcqDkQMmBm3HA5wUBKN+MUufqJ3mtpsXcdB0njs7gzPE5nDo6RWDbxHTdomJoj832IIM9mKwdKPYZIpqMYnGICVItCVEKJWcrcDaFlziQ0GXC2K4E60FDlT8g7eMQ/DJBAyQRgacBy8aKpO2kiSvv2u70v/v5K+t//fO/9dzXf/uPPD7LMsKsd/Rt7uje30OdX3rqV+ZQmfimjZ3eg/vdPBIRRMZCIgtPl8IID57R5KoQewiXCAWZeUUEiml1wVRTwUwrxbGpBmamJzHVqiHl2mEFcApiSULeiuiTnvIuOVBy4K7jQDmgkgMlB145B1QtDkmgllMULoDLmGiqEgGtOviWs4rjR1o4e3IG952YwqkjTRyfruFIK8Z8w5IizNQsGtahajz0P0LQzwi0PrXKZnwtOsgcVXKEgsaqgoaqgoYqV3h4WoBVzbN1tusBpok6XtMYHPnZK1QqFehnB3FapVtFVKnFmbMnMme+eXlz8LefXdj+wDf9vZ97+LEnnohxB1/mDu77PdX1C1e237m2575iu5s3c75OMMZgSBHhqgWEQk9LKwKYpQjrSgPCt7OUfXgjqCQxWq0K5idrOEoQq/8BxFK7AAAQAElEQVQV7US9gkoKWAPWQ3IAVw8fjBOuiOArHyUHSg6UHCg5UHKg5MBhDhgakayNaFSCvvRELEBqgYkGqGOr0P8h88Ezc3jbgyfxzodP4l0Pn8K7HjqJR87N4uFTtNrOTzBfHU0WilXfFgO4LEeu/5NmVqA3yNHPPLGyoWaPoI1YMbDU1sInvIGIDIlhEaYEEpgDjKBxBgUBcEbrbCcvTNfZyZ2B/5LNfvyXljvR3/yp/7T7+/70Hfzbswav21U2dKsc+Nv/8682ey75Q1vtwZmeM6bbzxFFCYQVCoUXvNQiKxR1/SMvSyQqxKCegqukpzxFp1UultnJRnjVMT+RopVGqKeApRQIEGpSP7245vMEjSip5EDJgZIDJQdKDpQcGHFA6FJ58qm3p87VN5q0KYGqFc0aMEML7Okjk3jLuaN491vO4Uve/gC++JH7CGZPE8wexQOn52itncBQH3vUrSMQzqmLMxiXwRd9wOWgB/qLBYbgVKBtDkn1vlc9L8Owo1/7oHEgaM3zghZcdgy8mCd3QIEIJk7FmzSRautM16ffttFLzn/+Cj7wtd//86dZQJj7jrp19HdUh++1zlJQ5fm1vXfEjamvTGvNOijEWa9PWeMprSjIDgNPAVXgygBvR4GXQAwc5BNaa6sVvtaYqePE/GSwyk5VIyQRoAvPc60IwHJgCw5wHlfrRHmVHCg58EZwoGyz5EDJgduXAwSOChqV9A+lC+pkJSk8jAfqFWCSWvvojODMvOC+YwkePNXAgydncP+JaZw7OsX4CZyaa+C00nwTJ2dqODqRQH/xYLoRoVW1oOqmXi5Q0FqbFTkGBKh54QhKAc92CvbDkbwS8YC6yjTiByj4VX8cRdTvgiSpoFJrkOoYDAZmv9efWNvPvnLH139wuWv/0Rd/33/+qm87/+FEy9wpZO6Ujt6r/fzuf/Uzkz5ufn2nm5/t9zPR1w4p0Wee54gpkNfyxUE4oyLCaHpU9HVhZQNKe4ZaCsxOVHFsroVjM03MTFaGH4w7ntIIZD0XhNWiLF3eJQdKDpQcKDlQcqDkwItwwFK1ioXDUHEqcBSGQBKfQb+ZrRIS1mKgTrdZBaYJbOcmBEcnqzhzdBLnjk/i4dNzeOT+43jbg8fwtvuP4M1nZ/DgqSnmiZlfUI1ymKKHbNBFX3/xgNZaBbQKUsUYGGMBayF0RYRhE0iEfg/oH6V570auh4iFXlFkUBSFuCiR1f320batffOeb/yDp7biP/KHH/3p2fPeG813u9P1nbzd+3tP9c97L9ud+iNdF3+VE9OKreHCMIhUOE2EnO8JvAfgAH3tICLQSz8lYFn1gvZapudIrcdEI8FkM8HcZC288kgsoJ8igEdJw0qUtJyIQNiWl1DF8KEBpWGofJYcKDlQcqDkQMmBL4gDQX+NapBD+kbjnfOjlNvXoeoE2G/tKdUwTGQhxmgUrCGkLTyIH0EjKrIMgBqMSBHLtOqCRsXjGJHtfSdn8eZzcwSxx/Duh47jnQ/M45EzU3jk9AxOzaaYqjs0qwS0iWfdAxR8haoQM+hrDC/HzuRsTHMo6/SPw9gFHJDqeL5mVT2fEwxrWWsM4tjSsttH2ojRk7zRN8mXDCrz37+0X/lTT/zdn3n4x+6An+kyKK/blgN/8f/9C622i766PZCHs0FBgfSICUh1EagQqsCOOx/CXP05hbmAhyPopMwSwBpUEi6YVMIrikkKa6sWQb+N1dOi5hnXUbolB0oO3AoHyjIlB0oOvBwOUEXhMIkMS2kcVVdI0xiNN4rANHAdadqYrkt63YP+cIshoAO6Cqv0zWlGBJv3MxSDHEVWwPFtKjhYQ9DZqlkalYCjsxanj1Zw7lhKquG+4xN44EQL547USE2cmW/h+EwV89NVzE420KICr9ESFf5AjNZZxzZQFKE3TrsQfLRhsR3vC/K1gLA9a4CIfDWEw57oWkRgaclNUiCtWESxoBBJOhnesd2zf/nKlv3Lv/Brz33po489UcNtfJnbuG/3fNd63eaZzU7xpdvt/lRvkElEjlQig8jo2Q/h0u9wJAirB7EriYJIgVVga8UgMYKJSoLpVoqpRoTJehy+2+HBEZRhhEuPdsFzg8ewUujiUBrnEHqU6JR3yYGSAyUHSg6UHHhJDqjOOUxaQEGsuodpnOdw3Niv+cc0jnsjXdWLYxr3w8PAQwggcUBF4YhfXcgSUmlFUjBLFY2qBaia0aoAk1VgrmFxdCIlgG3igZOTePjMHPTzg4fOHMF9J6dwdKaGVk1gijZcv41Bbxd51oeCWdX94CUiMMYQwIKdKAJpewL2geCWsXDKSIIIy7wJe5wgg8nDf9pg25k7t9WPvnU/mvuuX/zswu/9wA//alPLvGr0KlZkXsW6yqpeRQ6oOf/yxuYXb+9nb9ppd6Nel0LK+qMoCsLp9S+0GOZa4HIBRARCoYVYCqdw8TAsEj5FmGnVcHy6ifmJKhrVCLpw9FCoBzhdbCivkgMlB0oOlBwoOfAacoDqiHoKgVRVKYGXxtO55lZ8pRGaNiYNK2namDR8W5HX3ggfSgYCOyTq5QAq6YowjUp4GPYBaOoPE+QZkPc94AqkkccE0a2+QT0+28L9p+bwlgdO4u0PnsQj9x3HA7TYnpiuoZV6VE2G2GeIJKdu55tbFABBqWEb4ZNDAlXeEOeJcwvoJwjMABGB4ghPYCsE2cgLCEGBpSEssgY2jm3Smpp/fnXv67Lqke9+hu6f+Ue/MEOgzAFoDbcPmdunK2VPDnPg6Ssbc/0i/qJuv5jv9nLpZTkoh6CkwlNAh3k9KIoQPwwJF0kOQVYIZbKALzLUqzFPb02cOjod3KYCWQpuVgD5qFw4TcIwVknoHiIBNH3YwtWnLgylqzGlr+TAbc2BsnMlB0oOvIEcGINPdfkSkcYWBNIuEVNhTBq+Po+GNV5pnE9dDb+hRP2oIEp1oVLoC/Wq6mTRt5nUqyC5EXlRHWuQO6AoPMdsyQMP/XuXjDq+nw0woHImWITlK/8a9bf+XcuJuRTnjlfw0Oka9A/B3np6Bo+cmiKgnQx/MHaUoFbftlYTgZECjro/y/usl7iBzDbGQMmJYXtCxhu2LYGIZokh6PcWUWERG4tKYlBh230ZmDyJplY7xXv3bfOvPbm080c/8I//yyxus8vcZv0pu0MOfPjD3l5Y3nnIm/SR3PmKdyIeBgWF0EHg4CmMXATMaxnW1wX0Mp55vHCRFBTgIuSppzGOTE/gxJHJ8EdetYqWcAS7Hk4QSMuWVHKg5EDJgZIDJQdeKw4oGFVytMgoKZA73Nb1wFTBnObTMkrjvJpvTOO4N8qV0LGhLqYq1jvQQX88MO6rAkn1MwZQfc6y+g2tgljqeeS0itIoStcPyTtEkUUSAZUYaKbAVAU41gTuO9LEm0/P4q200r7l/hN44MwRGqoaaFQiWF+g3++i3W5jMBiEuoLxyzKN4BhiQZhAMiDGJU4QwDONQNZAgg2ZgAOAtm+g0X1f1BfWNr+sa2p/8fk9+ZZv+9H/Os0Mt81tbpuelB054MDvZJ9qOVN5T3+QPWijJDZxDLrwiFA4ChYXwTCzgxFP0XMhOBROgAc96KKJraFFNsV0q4G5iQYmmxVU0whCuXWUYK4b1omXRaGBww+2y2Pc4ZjSX3Kg5EDJgZIDJQduyAHVO5ogItRBY9KYIRHXDT2jp8gwzyh44Gg+pYOIN8zjAXEQAj7VyqoSDaOgl7okDoHpGJIgXBoHIi8hoLQmgqELQwOTTSBxCkQpiiiGtzEy1sG3/XADBLI5UGN7c3WDM3MNvOXccTzy4Cm8+f5TOHtqHvOzk2g16qhWEkRGIDIkT6vVmADtLSnERRAfhX7R9AVHEJE70FosIESgywYxgNietGaqia9Eb98tor+yvFn7zvf9o1+YCQVvg4e5DfpQduEQB3gKld/4xGfu73n7pbZan7RxIrECWRsFoWQ6JVoofAjEAE9UPhBFj1DXI7ZAEpsAWmsErs1ahIkq0OAa4dsCREIhpjBTjlFeJQduJw6UfSk5UHLg7uSACMA33FCj4JiI0+D4GNMYoI7zan4lDStXNH1M11t0Nf3lkmGbLzfvi+XTepQ0z/WuximN+6vAcOzXeCVPBKZ6WOOVB15BJPvmGenVTxyZEc2q1dblGZTgClQig4ma4MxRg/uPJ3jw1DTuOzYd/jjsxFwNR6fr0J/ZrCYCaxx5nBOUFsHIpX/g5chQpYgAWoG0iIVeii+URCRYZvV72ZiAuFGrQX/aqztwtl3Yt67sZH91qxN/z5/7kZ85c97rKPCGXmTjG9p+2fh1HHj0Jz9Tz6T6Re2Bf3sn85XCC6IoIjAlkOVJzOm7B746sGIgIuHE5inUCmJNniPhCbGRWrTqEaYmE8xOVQlgBdUISNiWcFHogjOGZblIGAV6D0gYcSNi9DW3g7aoOa+JLgMlB0oOlBwoOXCPcMBznIEOVIFHMJMwkqoIxjADb8+wElXV0NBCfUS1BmZG5gD9W+buIEdGcyCDsDEQjJNUWpZ+R903yAc02BSszYX/NUsBlhDtaXtUhVDymsoHb0AAdZUwujSvkjBF3VH0LTrCXpkR0c/23Ii07RfQoVaEnQr9pavR6h/rYcs6lAwThq5w3EIQygRjITRsOTKS0ABkDSYiYI6GqrOzKd58agL6G7Rvu38WD52ewfG5OmhHhS96IzCbQT9nULBqdHJCRzzHUJA8vBGIkMhXFkIEgS3Y9sAhtTXAx+h0c2QiZ3YG9k89u1n5s8/+84/ep59D4g28lFdvYPNl09dzoNfF9H4vf8tOrz+ztbNnVFgpPczmKFKO657kGRzdmh5OWDzuOZ7UdEIrkaBVSzDdqkH/E4RqLLAsIwVrKhwXBQMAKK8or5IDJQdKDpQcKDlwSxwQllKio7oIEAKiUQSob9RYUniI8wyBYAwgJkKP8e0BsNsFdjrAVjsjFdjsZNjuFtjreXSYTmxLfQWICKyY4BqwXqJi3vTd/L5hOjspw66EguaQP0S84oeOVekVF7xpAe3fYdKMIgJjIngx5C9AvB9If+1ADwy12GO6EUP/q9sHT0yFn+p609lZWmZTzDZj1Gnciq2DWmcjomMLcE4c5yMnfwkMMLwU4A59gIGA6BfaFziWIBmTINITiFjpOJzd841vf2at/50/eekXH37siScUV4+Lv66ueV1bKxt7UQ5QiOTyxuZRL/IwX5tUg8CwhIhAROhDcEWGfk9HhA+KHPEp3Giz0O9jZqaaODY/idnJBmrVBHqpMVfzeQi0mC1nX9lS0ivlQJm/5EDJgZID5ACxUQA6Aex4gHcgJwg6hg5Uzyh4Aq8uwenWnsfltR6eW2rj2cvbeGZhHc9c2cSTlzfxucs7eHJhG88ut3FxpYut/QI9lrFUWGkcIaEl0tCSKCLQNljlNbe2Z/RxTey1AY+XyHBt9jc8xKFiTNoZBej63ayC/D7fsOrBQCCorK/zxwAAEABJREFUVyzmpiKcOlrBgycnCGaP4JGzx/HQqSM4c2QCMwS0tcQg0knzGa3ffQCO/woELGENQOap/zBpXMhH1Kx/dh7HNsxplvXt2s7Gff28+OOXl3a+89d+dfvNjz1Bky1rfb1v83o3WLZ3cw48+pOfiZ+6ePHUzn739ObWTkwwCxE5KCCifgqeOKhwiQjMaFF7Sl4+sshWk6E19ugMhXeyTgGPoFdGFJtz9TuIBksqOVByoORAyYGSA7fEgWDN5Cto6/1BeUef0jjG+wKG+oaqCkUO7BKYXlrZxaeeXcVvf/Yyfuczz+JTT17Gp55exCefXsbHn1rG73x+CZ94agWffW4FlxZ3sLndgxphIhoFiaFArMVWQEticMKDRqDgajvBw8ehbjF0/T3UgVSH1ye8ZuFXq2Idl45XacABZDSo8iaXgYTDqhlgsgrMNwUPn5nHI/cdw5vPHsG5o1OYn0jRYKbYsEQxCIcQ7ZeIQEQCngAvrXtMIsIY5XdBnhchnwJaj4Ig2EXtLDu7X6Tf+uxi+0997Nd+6eHzj/soFHgdHxzy69ha2dSLcqA6Va0iqp9O65NTEGMUmOpJd/gyQbcHB8rtQR3ErvAwgRwDxLFMc6jw1NWqRpipJ5iqRahQrFT4+YYHjsDXQfgP4TsjQXmVHCg5UHKg5EDJgVfOAdVPSgHUsrgbER14oouCpkPVY4MM2GlnWN7s4LnFXXz2wgZ+9+klAtolfPbSCp66so2nGK8W2c9c3MGnL6zjcxc38czldSxttNHugm8cAaHCUlJ9pkBLhBFw1IJM00gML41VGoauPlV/KnmNos5U506i8RBFODqSkMfeIvCFuBL66waglTblRDSo9480BGfnG3jo9CweODWDE3NNzLYSNFJBaj2xA8GocyiKLIBUZUkgctQrsRnw5CBsI8SzA54N6a8lGcZXalV0chcPiFt28ur7Pnuh8ycvfvKXz50/r7OP1+0yr1tLZUMvyoHzPMX89qeXz3ULeUc3c81KpYE4jilcYcmFsrpw1aMC5eBDmsYpFRqm0EV89VJNLVoVg2bVoMGTmZ5kKX8IYFcrGBGzj3ylc/dxoBxRyYGSAyUHXlsOiFzVIqpjiCmhMRptiC7SagIxFvvdnCB2HxeXtnBhaRuX1zpYWO9gabuLtZ0+1vYH2GznWNvLsbTVw5WNHi6v7OHKWptAdh/rzLfbBvTThNAOgZUhkBLR1hB0oY5U00ZRGLsafz0pmFW6Pv52DuvYtH86rjEpFlAOOMIET+YX2QA+68MQ0VbFoZkAs02Dk3N1nD02TZrCqfkJzBHM1lKANi8Iy+kfkeuhwzmnTQQSYc0HeNSEOE8Qq3iDHIe+DQbLRkkKSepx11XO7hbVb3l+ofu+tfovzeN1vIa9ex0bLJsacuD8+cej93/o8coH/udfbf6ZH/3FE5/97V/9sqWN/T9aqU9/RZLWqiZKoH9dqLlVcJTU7xSwjiRaRc6Dpn4eh1Wo9NuVaiUhgI3RqsZophFqMYKwgkJdsOxQ4MGghxWUV8mBkgMlB0oOlBy4ZQ6IDBWJPoWAiqqG4AjQaIlAix2wuLWPpxfW8HlaXy+u7hC0Fui5BJmtoM9MAx9hgIjajHoPMdo9j+12gZVtglqC3ovLW9BPEjZ3C/QLEEQB+hNe+oobo2uoI30Atdq2RgsfSuwWtR+uISa98L6NY3RMSuMuBj8Hpzpd8aeOX8wo1ZNJPiNHgQoxQKsGHJuu4v6Tc3jo7FGcPT6No1PVgBWSKIKCWV+4wDutx/OQ4A3f9pIKomWNExGISGhgHNZ8Yg1297vY6QyiPtL7eqbx7c9v7n/N+88/XgmZX4fHeNivQ1P3ThOcZFH6nh/7SPod//jfTf35H/7IyQ/8i//y8Pv/xS+958/9+K9/w/t/7Fc+8ExLvi/bif/+3pb8yEY//fGNjv8XPmr8+cxH90HiMC8VnnSIUSHeQXD18jBwo6CIQES4qAVJHKHGI1YzgFmDeur5+gDggRh6eS0n6huSbjpa/zBUPksOlBwoOVByoOTAy+OAWjQVyBDngEqKdwGLHEI4SpUEZ4BuBqx3Mlxe38OzVzbxPAHp2k4Xg4LaKKkgqU7AJjWqvBhRnCKh8SWOUoglsGUD+msGi1sdXFzZwaW1XVpv22j3PYi5CLrA66pCo85lnEJWRr+M++XnfBmVvcZZhMM8TNrcyJ6lXvIcEBEYsTAEn+Ru4FE/z1FkjvMCNGvAcf2vbk/M4L5jk+EzgwlauurkOWED8xQQR/LAGBeICHkKMBqMZf0RXb01nq3wEAJvEBEMJ5UKOv086vnobWbq6Het+t3fe/78eYPX4XpdGnkdxvGGNMGFI+e9N/qXeh96/PnK+X/969Pf/uj//qY//EP/7r3f+g9++js3strfTice+idu+vS/9s37/l1eO/Lvtl3zf9nIm/+c9OhKO/5by7vZBzf2s2/e7rgv2unkR/qDwsBEiCIeo0ajYjsUJkoXw0JxExkKkZ7CiqIAxQyxFcxNtTBRS0gWrUqMWFTQAKHEe5bhvgDNziAU3Gq9KK83kgNl2yUHSg6UHLhjOVAIMHA+6Cf9hC2h2koTwFP3dPrA2p4LIPSZ5W1c2tynJTYjuHVMt6gQ+CSVFGm1hhpdqixUIo8qKWFlEcHRbj+nVbaN52jFfX51G0sEtVv7PbYJEAcDRDCe4C2nMhRrAx9VJ6qXKi+E9SF8KNG5I2/V2YdJB6HjMYQFEQOGfBAyw4tBQX44E/EgEYEYlrySoPdp58L0BHB0GuHzgodOzePs8VlaaluYrFdQYR3IBwStGaAWXT0tAAEgWx4sjIJWtgECV9AVtmW8MK9HVOSIjUOlGqFbFHZ1331pUZ3/m5+sftnvefxxmtvx2l7a9de2hbuodgI/Of/hTyc//B+fbP6tn/jE/Nd+7088+HN/7X/9sv//h3/yv/v3j3/2Oz+2uPcDe+nMj0Yz9/1YVp3/x6u9+PuW9vDnlnbcH1jcHnzRwmb24OJ2dmxpu99a3OknK7t9Wd/L+Aolw24vR3dQIOfOwHYgIhQMCwm216vTJELBCTw1YfMY8MSl+RMCWf2cYLpZQaueoBILrBTg+g75NA/0GhdXf0klB0oOlBwoOVBy4BY4oBimYDnFO87l9DkooFKLYD8vsNPu47mlDVxY2cbiZht7A49MFGgZOJ8HwOSJzvSXDbwbwLgMlm4kOSJxEFZWeIudnsPqdg+LG/tY2m5jszMIVtl+huFvqcJfq+O0Jw4Eb56+u/tWdW44TCUdaSESgKyCWaWc/PNEEZqmWACcMGJNzE2kOENEe+bINI7PtDDfqtIAloRDRMx5EAJTR/KcR+8k8NfxwBLqgIGCWSGgFWLUiIIQW4+EQFY4bwOab7f7Llre91+x3ks/+KFP/fLbXuv/MIE90iGWdDMOPPbYE/HfJnD9K//bk8e/8Z88/u7/7b/97h/68Z/+2J/9T799+e8suNkf7jVO/ovtaO7/uTSo/L3FdvJdV/btH7i0VbxlYTs/urJbNK9s9Ozl9V0srO5ieWMHG1yIu+0BugSunb7DgIKmVMDC0U+ZYVcEQonRRc4AxYZhCqiI1WAgTXPMo6Snp1oqmJ2o4dhMk24dlXSYt/AehafcCcAqYEYuKHwor5IDJQdKDpQcKDlwCxygagFVCzENlYollKB+ElrucuqWPeq4hbUdPHVhGc9cWYd+HtAZCCSqIEkSGmkMLEGPV7BEEGwIfizdSL/rJFmCIq3SE8z2co+Ndg/LBMNLG3tY2WhjY7cH/Y8U9LdUPRWb0TeYRgDmh75u5HhEQu/oU5cObxkRnbviNjoDOk6SYgcdqVLBgRKzQmjgggU0Lc+BjFZy2rfQqEQ4NlvDw2dm8OCpGZw9NokTsw1MNxJUEkEUPhFhAe9gwFMBn4o5GCTfDLEEwS0rVcOtENBaeCQWMCaDHmr2+j2s7fcb24P0a65sybf9wvJ/O3veMyNLvxa3eS0qvdPrfOyJJ+K//qGPT/7VD338wZ9a3fy6X/71Z/7Ur338wvcu7cf/0DdO/NOOnfm7S3vuL1zZc994Yb33noXN/gMre+7IaruoL271zJX1Dl+H9LDf89jt5tjdH5B66HQzDLKCp8ginHDAhWfjBJF+CxslMHFEQaA0kIEqNMwEyidDCIIDXiICQ8lU4VIQq/kYhWpsMd1MMTdVwxRfE6R8LQNeOVFsDk8fWAdYEgeXl6GAH0SUnhtyoIwsOVByoORAyYGrHFAQqyGqMKiqMTaCoyLq0uq6zbeMiwSbFxY3cTkYcNrYJbDNYRGnQyAb0YJnqJeESEgc9RONMiCY1bAhWlISEQSlJQa5t2gT0K5ud3BxeTvQ4to+emxPs5kIUH0GXqoTx/1j8B64FWheHaYj20CWKj+MAUKQYf1lgqxfIKOVVfFtLQaOTQGnjzRx/6k5nDs5ixPzk5hupASzhmDWEWt4GE7y8FCAcIlojeQ3mewKD+U3OGdCsjQNiykIZh36hZfdrpvfK5Jv/tyl3T+89i9fu18y4DBD3+75xwdpef3gY4/P/vH/8fG3/vufWvjGX//M83/xkxe3f2g3r/29LJ76O5lp/VmeAN/b7rr7ranM1iutRi1tRsamtNbHXGgRFzLBaJQCBKUFF2cvG8BTCAJzefoUOAqVgy5Yz9OnyzO+/igQvu9hfglE4aGAGAqLyFBgROh6A1bGqgxEGKZPuAkMhajgaahAi6esqUYFzVqEmMcjbwQ569K+MDuseGhJJQ1DJT14ykfJgZIDJQdKDpQceGkOUKWETFQnBDpAZABrgQHNgJu7GS6vt3FxpU0Q28YGQe1e19GAI4C3EBGWcVBd6IosuOoHL1VHTlOZtYCntvRM96zbIooSEH9hc7sLBcjPXd6CAtq97oA5AUsgy6Lh7aMjKC70j0FYJ7um0SQfiJ1grNYL1o275OIolXmj0RBLcqwI4xNPl6RxIkJQaiAiJBAPALUEONICzh6bIJidxunjUzjKt7rNmkVCQGokg1eswkNG4J0JT2hzDlqxwIsBoQt5zxgKR0TcEVMgYmNBi3m0udd/II+n/8Qnn7ryXv0sE6/BxW69BrXeIVWeP+/N+//545Pf+i9++e2fvbT4J37lE0vf91ufWz5/YSv/77ezyl9f60d/dGdg3tVz0emBN1MFEKdpKo16FWkcQV+HNCop9CevElpE9VVIJEAaWdSqFVSrVcQ8+lhGxjbiYjSIIwNrDAWJC8sCjotOKQBSAOoq0fuCW+OVRNgIU9WvpKfXxAC1iiWYjVEloI3YpmGb4fslnq2YHSrUBmyXpOGSSg6UHCg5UHKg5MCtccAFzUKVBkVO+s3q6m6fAHYfVwhm9e8/ugNLbRPDRikM9R4U8YwaU12kOkkJECo/zWv5Utswm0D1ooggsoa6M2K6wV43x+qG1r+PZbaxtdeGtkv8xHSwDYSHiNBz99+OfAs0Gq46Y54d7kQAABAASURBVKLRm6k4ICsGxgi8EwwI9DO+HSZWJWYA5qcEx+daOHV0GiePTfPNbhO1aoJIEbDPUOgfgRGriLB2GuUUd4CXEN+Acc5YAlnWzYkwEFQtUKUxLYqNWmaTzW7+1jyZ/pbPPLXw1tfij78M+3LP3fobrn/mR3/xxFONX//q5zbN915a8//Dejv5od2s9hf28vQPdV39bft5coQnifr6XsfutDvo97swtkBicxjfRSXuYXYqQoQuGpHHVDXCJIFkPTGoUIIinmSM78OGb30cyzrYSCCcYCVDsBtFEayeXEiG8aCACBzFwAE8AYmnO5odnnWY4kchcN8QiJAoaEJKWXeD7TdrCaoxWO8wq37wracnL2YYwVpGHjgZ++4CtxxCyYGSAyUHSg68bhwQghbVV6Ca0u8v97oFVggyL6/sYHF9H2qd1U8NYBKkSQJrqIOCZWWox4RajKoLw8ugkCiQA62vGAIjwzIWQj3rYajv9FX2fq/A+u4Aa9sdrKxu0kq7C/2fv7QPVKWICZ6sNRBRBedY/VUyDA3JwxBiM3hH355DVDo8COUpIQiUIiaoa9Ulccp4QADyzCEnw3zeRYwMjQSYrAPH5idw9vQxnDp1BPMEttVaCmME+gd5ik8CsR69hTwuyEOv6Zwh58lRggptL+LpJCVFFI5BlmGzM6hu5/ZL13r42n/7Wx+Z1fKvJumcvpr13dZ1ffePP95436M/+9aP9rsfWNtN/sHiVvFP+r7yXbs9fH0nsw86U530Uq0OCtiBg+ScFBHDBRhBxAIFOKEelnEqLC7LkUQRDCcsz/rIBj3izwwRTylqgTXGDPPSVb+IwLNOPWkSpwa/nmyUrmWcg4hAAeo4nk1gnE+EaUoeiAUgdkbKxVtNE3C/gC5mRoMyhLDZMJ8ZVwQKm/dgNw5iSk/JgZIDdxIHuKBH3dV9SL03czWtpJIDN+OASpLSOF3laEwgSNF4/SktBUvB9Y5RjnqFypC+nMBULaKdHrDTybG608ciwezqVhfb+z1aS3MCJ+anQhKfw7shGYIeBF1EncjKPf0hDEvdJKx5SEILbtB7dEWEetFCPzFodwegoQkLa7tss4eNvQHafQ+qtqATDfsufthHVgbH+p3WDdEg+x8cGqWG7h379Oy5Eh29ddzDwWmk8mPoGg6bsAVkIUlgojhYuYtimIfJNM4BMwSzJ+YqOEUQe2ymgYkKUIscjMlhpKA7RBJqWBPlJ620Oj8KaB20FsunQSQW1hiA8mEJSApPdNWYONZz9pu3uu6rHntisYZX8WJLr2Jtt2FV5703f/nf/ubM7//Bn/yajz61+ejlNv5fa6726MJu8adWe/6Ltjrd6cK51MbGpJVYGrUU9VoVdYJCpQonfDg9BLM8KTpXQVEkyF0Vua+QLInzxenzRhehodneBfIwOo9wXKhKOYXGOTCnhTERAAMRocvbFZQ/CgwRqwLjsAiLnDm0wJCsGGYEtA6IRRxbgliHBq3B4eQUxWAXQLkJpzFL5B25DPoJhOcG5EW4oAVehvXookd5lRwoOfCGcSCAA675613As09XyTB8lRz3BT8kAdUJYARQAMLVDc03dtWvxMrC7fk8TAyW9z3KAZWDQgAl9Q/lB5QjDwny5hgAHN8UOqqMnEA0pz6J6K9Q90RUNgNEIGbFlc0Ml1f2say/87qXY3+gOhBQnQOwHqEu49tJY+kf8VsouYKYbcUIDXmhC7av5Ol6+JGSEhGA4NdSudVqNURRgt12joVth089t4VLq210Mw8UoE4kwcO6ATz1au6AnK3oGOjwFupaQKiPcYdfwv4r0Qm34+iUPN3D5DwwHq6yklPIWbHwUQ29wqJLK7enlbZVAU5MAfcfqePBow2cnq1hdiJCK/ySAeErMQlZCi8RRI14xkIvw/oN29Q5KrzFIAcGOh+Ms0bQIqba3t62UTrxSJHM/Mmf+cin3/VqfmJgtBN3G1H4w++9fvCxJ479+qP/9Rt+4zMrf//Knv0fN/Louxb3Br/nytb+sbVuFnc9zxmeMk1JUAtqQnNmJUlRSSKkXDARZzzmqSLmZNGBCDOSWQoElVQ42BZjENJE5JBrAaoUJRELIRkTwbAi9TMx3JbtKJmIeawBs5HoRgJhnG4ioMhBhMLjUBQF8nwQXAW8+puxk80KGhSUNI5Cnbr2xYMDczACGJYXbgLg5ZWEj3C78Hz9HmVLJQdKDrwyDgwXq4NwFY9LmrEHup4PAsEzzA/mh14KDpTUX1LJgZfggOqNq1moOWhBJXwBCGaF+slYAVUR9RhAxYIuAcsaX2k+v7iOZxZWsLiyjZ32AJkTeFVmVECeZYc67JC0Bn3E+oX16K0yetC4ZxvDBBHWQ4UW+qD52AcRIShzBK45Vrb6WFjvYmltHxsE0fsdT/2oGcE+mlCPMdStAhQOweiU+6vpQ9/d93Qc7/V0o1H2OX8KOoNxjBl0ClJDy2wzwukjk3jTuWN46PQxHJ+bRLOaALRyZ1kWPk3IeELgVMCykGIRFufNwioYBLNCNyLYtcQ4aRqHuVhcWatst4vfu90x3/HPfuE/nMCrdGmrr1JVb3w1BJXy6GNP1L7+b///HvjVjz/zTU8tbP3gZi/+hz3f+NM+nn4LomatMKk4Y3lCc8iKjCc2nXEKuo/IdgHnZOQ6CMZU0K/Upzsk+B4ndcBTYw7hEUX/4ErpoAwtoKKkdag7Js68iARm6doteIQckqfPs19DKuBDWMGsko0NdF/QTYFwFjS+olKNoSB2bmoCs5MtpEnE8QAqlFp3aIQPHzYTxtN/+DaHA6W/5EDJgdedA7rfDEkgXLRj8iIIxB4duNx9xjvS2C2YruSonFVx0dEdB2NX45SYLdzC52FisLxvdw68Vv07LAjqZzsqNypvoKzBC2XS0LJJTREEjKmM8zTGqMzxTT72+8DS5j6ev7SMC5cXsbqxTYCZsbSFHRlWML5YFt6EkBODq3LpwIYw1FBsg8BXDTieZr7gUhM6MJ56zFgLWEOgXKDXH2Brbx9rW7tYXt8mqN3HdrsP4mgMqMULWg09e8KKw83i1NcAcTHbFlKIvqcfZCVEJJD3Eg4BtJUhTYH5uTruO30C9506ipNHZsJ/mBCLcjQndx0UvHIWyT/OHxzIUfLXhTCnFzqnxGTkt4eIRVqpo9PLsb3fmZS09g0Dl7z3xz7yNFvCF3wNpeoLruaNr+D8h56vfMujP/XgL37+wrcs78nfW+3E/2Bhq/gzfTTemaPWzJCIMwnSagON1gQajQYSWmAjLgwDTgHRX5HlnMgc6jqGGctJKLiEMjg/oJsfEN9LIBBjDEm40HXSmBGeRz/P8kpaz1VCsKTmBL7juILHw5w2fyUW46nRIC8EA67yjG6f5vkBE/p5gSwrMBgMeBrqByGqpxEmGlXMTdYxPVFHmgBslm2A/QYcxwWVKG4elFEcvkKfRQ5Hlf6SAyUHbhcOeHZEiQ63F30G0qjrSRO4XYRsY5dbRwhrXk0/TMQH0PWvdDi+9N9rHPDUEEoFB+4RZEdVgg9BxSGIqD+IXaD6zTI3bERjC9DOgO1ugeWtNpY39ghm97C530OP+gwSwyYxYr7+FwIYqLQFBUSJE9bNOA8BbTsMOJLeI5cgVkOHaZQCGIGSZ6LznjrSI2enOzQp6n9bu0aL7NJ2F/prCXt9hwwR85OYP8g8C6rK45DCWHXULM7Ue/e2FohpZTc8nCif+8RAnZ4POEINsNOTwJHpFo7NNIkzagSz0fDXCFjOcA4Ux4DYRwCISCDldcBCGF4RrbKejFb8klEOtvY64IHj1NTciff95u9+5v5hri/sab6w4m986cee8PGf+PGPnfrZz338Dy50k+9t24kf2pfmN212zZsGqLZWtrrY1YmhUFuTQidsTJw/hgFLjwxXK6ALiaR/aHUQR5XAORpOEiec96icpWvhxXBhkBwIIj2B6FUiBuVi87T+Ouh/htDnouuRxu5gUCDrkwZARtIP5we5QClTlxtGv8eyujAHniDbQQhMkyhFq1rHfKuOI5M1TDer4dcKwMWqYNY7QIXJwUD7h5d/lTlLDpQceJ04YLixDwm0ZlxtVOgNxIfuPVzy3GMALmvw3Dsk5tHb86HkmHfsqn9MGscs4eZuAIHnHuICaTgklI97jgOq8gytnSoDEiRrKF8Uyau88IAhUIkoNVFkCU4lyN4mzZ4La3t47so6Lq3tYmOvT0usIcjV2gzLC0SE2mdErEf1ERjjlagzD9qhvkVo32HsGoaVwDTVxWPrbMFCnmVhLGycUJINutSb67v90I/nljZxeX2POp9VWYBZqN/p1/Y5DhZgv6CO4i8m3Nu3Gt0UjOrciEiY26zwxA6ANUAzAeZawIm5Js4cncRxAtqJmkpDTrzSQz7oo3AZ8xfkq4fOlc4ZOH/eF3A02umnmVpZp9sn3w2iahO7/Txea2dfvjtI/uAH/8nPT+ALvMwXWP4NK67/d+9ff+yJY//nz/7a115eHXxPbqd+oOsqf2yr5x7yUa0uaQV9osgoTRDHFlFkEBlHHnsgz0kFLacFGZ2j8DkngBNBwVeQKnR1IhzZLiKcIANjbCAR9ccwJoaIYQ6laOSq3wCgy9OKCkdBRKmColRwwpV8kSEvBnA5V2DoSw5PFOszuoMxOYJW9otjcBpPEgpFyt2nZg1aHNdkPQ3frhydmcB0o4JqDFi2ziwqRtB1Cw6Ia5/9QyAmH7rdIX/pLTlQcuB244CMOmS4balXdxdopJJGKKlfiX43cuk9WO+H43RvAHeHoau5Snp1OHBn1qJyINRRh3uvWkF1hsqZU/1EvWPFwFpKDuVrtwdcWd/HcwvreJa0tL4L/U8Pcmof4VtPR52puo/oBiJCbYirl57IwEoY41knnWtu7c/hiLHci4zKUK8WJBgDYYeEFuKMVmD9hYQrq9vQ/yzh4uoO1FrsIzAPNCv7wFG5nAOgflWvANqV0bLCvXgRpUDnXskLGcIbJoKI6NSBpxJY8qoa0SrbquLskWmcPjaD2YkaEmKpIu9B8YxiG69lyeXARzI2zD8BSGQt+v0+LARxJYWxMdJKDXFax14vn41b89+63m2/57EnniB6CaVv6WFuqdQbXOhv/cQn6j+z+PGv+M0nN/4qZfYHVjb7799pu3dmPp5MKw2jTCX/QL6hlgIWXfjBHlzW4cQMEHMhVCjBCcehE1HwJYTj5u7FIxDjtQ7Hh/OWgNDS0hoFynOLLDMYDEaUeYJSzzwCoRBYvk6J4pQTlSDi6xX9A6wK3Ro706zX0KLlVGmiVQufBUzXEihNsaNTtZj+FApQx9SqxGilESZSg+l6jLlWBXMTVRydqODYZB0nZ1qYb1XRqAKpBcXFIQgW++6FESivkgMlB25XDjgBDtO4n4b7kxINUgD9SoaJzM79DEMSRigI8aqgHdWIJzFudGvyyFs6JQduyAGVMUPgASXmoNrgc3xTnihDLQ/0AAAQAElEQVR0JryxFOR8O7jbBla3+ri8sovnF7ewSECr1tg+y9soRUTdZwwLhSo8IgquAiXxIGgiAcFFuBwBExPoP5BVCrzABT0GdUWgfRTnoaQASWSYW4Rp1LdeDDp8Y7m51w0A+8raDpa39rG5B8aDb0QBDgE0KOOgaygv5YC+9r86Xwj8sWSW8lzn2/MtcExjGuEGjs82aJWdwpHpBiaIW9LYQEQA4gyBhZLjDuQ0SgQijGFdnDgMsh4qSQRvBPvdDjIejtp8E7281X2kSCbf97Ff2jmOL+AyX0DZN6To9/x/fuPkb33ywnc8v9b9wU5U+7Nb7cGX9gd+1tskCqZrz8VD62uzXkVsPcT3EZsCSQykkXBhFZAip3RnTAOstdDZ02/K9KTH9RIWl+eEiBDEFkD4jjV8o5oTxDoMPwfIedLIkA0GTKdllWZ0y1MK54oTBlQ4yfXEoElwOkkAOttMcWSygmNTDRynIJwgnZyp4+RsFadmqjg9mw79czWcmquTGE//uWMtnD3aJDVw/4kWHjg5hQdPTeChU5P0T2KybqHfsiiIpYyERa+L3enscNUGV/0kISE81KNk9FFSyYGSA7cVBzzC5iQFYYCjNyepy3jGhHXOdayr1+irYe556ooq/uAHdy+ESxWSUgjwMQQqBkOXEeV9z3LAUAiEhhol9Y8Z4VWwhLJG+YtigSECdAA6VHNbux6rmx2sbg2wupNhe2+ATq+AYz02qsBS0VprIPp9Gy2gKpNUw1AS1qGgFqw7uAyzCyzr4ccSGxpnAm/Nz5roA/QVuOo1S3AUIvgIYWup0iz4Nhy9HNhts1/bHSxt7GNptY/dDsC33xARpHGMmGMRtu85PFZR3uSA8lGni4ZtMhogS8kvcJoKGB4sEspBPRFMNwVzkzXM0pjWqkdoVKKQz3ND8mKgczl01a8EYqQ+8VCKrN9DURRQXFZNUiQ2gn5eudt39Y1e8dX7uf/yL+QPvwzukOv8hx6vfOPf/ekv/91nN7+/X53+m7ve/f52ns/nziXGGMkHGaIoIrMyWI4qG3SHJzBOBFcBPBcVTbLg7JD5lGLG53zVn+sKkAjGJvA8VTgxEJuSYnixMMYMCaJFWVXOV/6DMDF5vwspekgkQy0uMFExmKxwwjnJR1oJjk2mODFVwemZGs4daeKB45N48+lpPHJ2Dm87O4u3nZvDW85NklqkSTxC/5vPNfHIGYbPKk3godM1vPW+Cbz1/ik8craJtz0whXe/aR5vOtPAiZkYsxMpgToocJTBHLAE6yLcPhxAB+NLxp7SLTlQcuC24YC+FtXDMwwIQ4fdMlQMQmXraLUASeC59zhSwWzugISWWNFSPER73d/Ca+AM0HhqalYJXfdKw5r59ALeJFU0hqWvSWWGu/ouB3cdBxwtON4NZSDoC3pV7gp9r2w8RIGsNeh7YHNngOcX1vD086tYWN3H9r5HPxcYWkXFxsHKVhCsCOURSjQYCYVbvKPMeliHIMNwBTwlj4JK18CLIZgVKJjyFE7vhPlMIM9ILgVYY1iHAKE+Tz+goFY/u7PWUs4tPM1Unrp7Z6+Pi5eXcWlpDcuru2h3M6YJWAUxgoB2Ltbt4T3AgriXrzBfnHjegQ3qcgp1ishjD+FcGU5ANUZ4u60A9uhMEyfnmpgkxmk2KuRpBOEcFN4h4x4kZLRnbQqQdW7yrM8DhIEhINaKY06AGgBz5t1t92Sv5071TPJVK8tb8yx2S7e5pVKvYyH9FvZ7Hnvi/p/9xNZ3X94xP7Jd1D6wtt97aKPdThCLVPhKPqlGSJJoyFAReC6EoiBTM8eeGgoxh+kNl46BiAAW8Ar4IgvhAgQXgHMGvjB8feJocR0gp6U1fLfqBrCcgCQB6hVLk3qEmVYFR2ab0A+gT801gvX03HwTaj29/8QkHiQ9TMvpm07P4q3njuCR++bwyLlZvP2++UDvYvgd9x/B2x+YwzsePIa3P0x66BjeQXrnKKx+pbczTtPf9aYTeNebT+OddB9h2ftPNXHqSIqqBXiz7x4FFzl4eRHAcIwqTQxff1MuyYvrY8twyYGSA68nB7wAcSyQ6GqrzhU8jDuMlYDhpm9sBBuTrIU3QhusR+4dXZYTC8s9LOYr3TiOYZnHQpgA3QKC+4KHNkxyo3wvSC8j7hkOEKOCIhXGS8wIlT9Q38F4OCY4gpKuI4jdy3F5dQvPXVolQNzC+nYfnT5ljMDRUv5EhHU4ym0RXBEPEcZRnhkBow9qHRHGjfzqeNbvdAFQbj3l3IecBo7yqelK4xLqslocJsOAfoeZpimipAJvLPZpml3a2MEF/V3btS1s7nWDtVZ7RljAPnqtFpYVytAbwvf6g1MOkCc4dOk+pH+0pa7yi7gVR4l9zhyfxf0n56E//VlNI+KPDH39fdnxvsQ6xEQQ0QodXXDeyGw94JCE+cC5dsbKQGx1Y7f3nt969vl3PvbYrX0rO5Qv3H7Xee/ND/zbz838m0/+7Nd9diV/1DdO/I1dVL90dadd6wxyIyIEm30Ij3lKuvBgBJB4SKgAJO+HrkMKx7SMsRmlV6mAh1PQOxBkfD1SDHLk/RxZt8dwFz7vIpjVaW2drhvMT8Y4OV/DuRNNvPm+abzz4aO0jh7HFz18Au944CjeQQvrW2lpfeTMDN58agoPM98D81U8MF/HA3M13DdbxbmZCi20Kc5Opzg9XcGJ6TqOTzdxfEbdOo7RPTFdZfyYGD9Vw9HJWvg0YX4ixlQdaMZAytmjfgvD1lcvzjmAG4CIQC89cTILDhOHrkkkgcMwHwPlXXKg5MAbwAFu7dyDuGzpkdHi1HXMbQmgcjexheGh20TsHF21yQ4Ki76zUNcxQXggt4mBkqEfhmWYXbgBGHiu/6uk9Y6JWcq75ACBHRBwBXlhDBDx8GSthRcb/sODrXaG5c19XFzexsWVLSyu7WJnP0NeALGNEYkBi1DOQLDCSGoWiMNYnsHLhVTDhkgM6+0EUJ3seAjzUQpECRw7ULA+aH5vNNtQtfvgDQ9dJmNy7IQCLcNyURTBsVyPcdu7PVxiXy+T1na72Osh/GQYVTwK6sjhugjV3bsP8kH57AO/h2xQMGuH3vBUvoohXx14wAYS7kMzEwlOH5k6+MOvmIX0DXjGN9S6d2lBz/kQEfVSDoSHBuHMAEJB0/kCL5WPPHcqR5GtNB+oTh79hqerxUkmveJ7KCmvuNhrW+DHPvJ0uvqvnnjwo595/k9vuMYPrPfsH9nKcMLZ2Nq0AmVsxEVWSVI4ontlnoOH58YNKPN0EcaASZA7Q8GN4EXJ0o0p7EKXZGxYhPr9TiBwokgx66yYHDWC5MmqYLoR4ehUTAtoFfcdbxLEzkItpe9+yym855EzeBeB7NtpJX34zDQeOD6BM/MNWmlrODlbw4mZavjEYFYBaA1opQWaUYF6nKERe1RioMJdoGoNUvqrEXCY6haoGCGg9ogUqA4cXB8oBh5F5rkTYDRuhMtJcCAjdxhiPnp08dMp75IDJQduAw7oetQtS12uYq5ZgaECAC81ZDkuW03PGeY5G+0BQJ2MrXaBLVrI1N3pAcQZ4HYAvlAiEAD3N3DfAxVPwZI3vlk1lG6c+sbGlq2/PhxQXVFQCIhRAOoL4hFYYyiDEXWmgDYdbGwPsLjRxcLaPlbo3+t6HqKMfngAxUFiALWKDmVYa1JCuEQk5PHMpLrZw/Atgh/FUU61bQWvtOr6EZj1NoGHRRHKsvIRmNUKtX/qXkPi4PSzGroa79kpLd9nHbpeVnf7WN5qY2m7jY2dIliRNY9lXwwLePZhTAzeU7cTkNf6IB0auYaU12QlPHGT4/wNiD2yrAiHinoF0LfS8xMp9HvZRmKITXKmORDKQITzTqbqnOOayx2ERASWh6V6pYqMYJZW8/rG3uBLn764+kWP/vQTREp4RZfO5Ssq8Fpn/v4PPzHx8x977is+dXnne3bQ/O6eqXzpRnu/sbm7LSrTrUYd9TQh0wx8IUEcRZT1CJcyTwkFmVZwovzVNEC4yZO8ZTLjmScmByq2QCMVTNYiTLdizE9UcGSqimO0mJ6areM0Lapn5uo4d6SB+wlkHzjewsOnJvHw6QoePJkS3FZx5kiCkzMJLasJjs2kOMqyx2hZnWZdk80ETaLTamoQ06qSkGJrOOmChC6NLjzZIlhYUwscpjgCga4g5gajDCg45jxH6L/neCgDAF2IBQwJwFgBioAnIM3lggt4DIlPpmmIEeVdcqDkwBvEAX1dZ7guFQgogYdWsRHA9ZxxnXcyYHsfWNv2BBQZFtY7uLS2h+dXOyRaydbaWNigxWyH+dqA5g9/tCECzzrAS+tVore8Sw5cwwFHPUBRCXEeRTCK0GhGcCFodxzWtgZYWN7Hc4u7WNnsYz8XOBMDBnAuow6mkHotV1ALUc+MKvPM4Kh7PXWSo98jYu0sq7kYr3GFGORRDLXIFnECp34C29xaaFrBuhzzF6P8WiZ09NAjohXWUDeOo4ZGLUM9H4PnvfCfIyxsdHBxeYuAdh/7fQcd87iIYgUlLU/spU4gNg2lELiLH8oLJR2i8KGkIDb8HiznjbOLnPxXm5nOA6csfCs71QDfUNdwbLKKI60Uk40YTQIXQhsIQa/Og/I1EOsZz2Ph2QhvnTOjlt6iQKLWeJNGhVTvaxfpV62sdo+ynHaFOV/ebV5ettcn16M/8Yn5z3x2/ZvXu/ir+1L94x0f3X9xcTnNnUezXoflbuyLjAOPEfHk1u9xIXEWhAh3TNQDMPDQU6KRAvrLBZFxMHDwfOWQDzIMWG5IfUjWRWoGaNWAOf3DrCMTeOD0PN509hjecv8JPHTuCMHqDMHqJM7NtwhWazgxmYLYFsSpmKgC+tNXekqppQi/IKAfRlcSQL+rjQygkyZ0KQ9QCsIBcLEK2P0QB2GEEh0VpDGJYwRvXVSermMFOaVBlZySfhfrNMEykeXVS1+4tQylKvh1/EohAObiPfSXz5IDJQfeKA5www7goeCGrqRrNo4AxaAFgI1tx1e5HejvdT59cQ3PXFrH05e3SOt46tIGPn9pDU9eXMHTlzaprHvY2gW4vYFndUSxbggk1qO3cM3rvqL+kkoOjDmgsjIELg4iQgJcIegOBOs7fR6guriyso+VnQ46fDfvqMtAfaNlnP5hIRUQNdm4ugPXU+l5al51C9brIYDGUUmLZSVxDE8KYNYm8AQ0wrCJK/A8zI3BrJZ3qrNw3UXlqK+pQx/8MM2zDaN1kTK+otju5Oz/HtfGNvTziA7faFKFQrjGiIFpEBuWK5+AcHqMByD6AJTvBZlV6BzCEq8gXHr4pl0OEzTMTTcSGv5qODpZR6uegsZZeFrIhWDW87Sg8w8tL1pU4HlacKwTPOBYHljSNOWbI4/tnTZ2O3mTB6X3LCzsvu3f/NIFoikt8/KI0vTyMr7Wuf7m//KxUx975sJ3bgzc92SV2td0vZvd7e6ZyakJMsfAtyW/IgAAEABJREFU9xV0FkMwmmVwKJBWKzwVMo0CCyfkvxuSZIhkQOrBSo9s7EP8AEIGRw5IGJOaFNU4IUA2mJ+OcepoE+dOTeLh+4/h7W8+jXe99T68483n8MgDJ/Hw2eM4d3SGltYG5ps1THICq3CwOVAo0WqioFItpYPCY0BLbz/3VCgemQC5IYlBYSwpIllknMTcCAqms+sUGgRiJ+EIvNVVkgM/AAvoAhQee3Tz0bLeCDzrx6FL69OgCo26hsLDXOotqeRAyYHbiQPc8IUWLV3Cnhu8aN8Y4Hkb27seF6+s4JnnF/GZz1/Cpz5/EZ95ZhFPPr+Mz1/cCCD2s88s4RNPXcQnPvc8PvfMJVy4so7N3Qz9AfcTr5WNiRsf9yyIRpK0IaVx8it1y/x3BQcc5YFiB/2fsxTIiKPOoj7b3cuwrj9hRQC7vNImoO2h3fPInaGeEhjroEDQ4oVCpPonEED9ZuGpuLwY+g11m4UWNFEMk6T0xwifFVAXO4JY0BW6wnQJQIhyzHr0dqzJC59jYqTj+il4CFRX9Z0I+2Mj1htR9ybY6+VYJUhaWNvC0vo2D4a72NsHCCGgWUWErrCm4e25NA7TMPbufXK4B4MzDBBOHITVoziDUw4lcD6Uz/r7skK+698PTRHIHp+fwJnj88RHLdT0J7m4z2g+Ja8VkkRlAAaOwqay4EGei0FETMRIvgHwyJwwWLu/66Mv/uxnL0ziFVzmFeR9TbJS+OS7/uVvPfzxZ65816XN3l/c7Li3b+y2G71+hmqjDqYjpmBXKpVgifVOCB49yEeS44nKkCWGLijmBRwBq+Mrj9xnZEwO/YkHR5RpKOyxONRjYLoW4yhNqadmqrjvaB33n2jioZOTePjUDB4+M0Nr7ATBaxUPnk5x5kiM43MJZicrmKpV0KjESDihhh3IeTrtdfro9fro0wySsZ2icFDK2V5OUBvAbQ5uAENiFIhxwWzQzwJYDfvsoJOu3/oM3XHYQS+NyzimgnVSDiAWYBcgggPXeY6fpPlVINWFRgaPkDcSfMMH/byH/vJZcqDkwKvDAV2AQzJccdfXqWv3MHHFciMXxJHlmyPDtWxCkYym2K19j8X1XVxY2sJTC+sBtD51eR3PLm7gwvI29C/IF1Z3Gd7E0xc38bkLy3jy4jKeX97AynYbW22H/R6oUsCeCOvVupXoLe97igMqczcbsHiH8PaSCsWTupS9zXaGy+s7ePbKFi6t7EC/Md3tFci1IhpgDPOp7hGKk4hACFIAQ3UjKCht6gcvEaFe9oBKoTfwLOAIXFyUwMVVeHX1+1gTwwkVs41RMC6PIroktuW0DOvxrJ8V8Rxm2B4OyDLPMMYxja1ToVqmGvZJAWmPFti99gDrW/tY3tgjmN3D8vYetjuehiYQwANWPPQPjwCH8cVqoDQOX+t6BsdE7110ewF5IeSEQEcIXoxiHMIMKB7jJDMWiK2nNTbF6bkWTh+bxpG5aTRoXLQsWeQD5DQ+jnmr9Q6JcuCErPYwDugzTxxbnm0s9todHjyyybg69aVPLe88+NgTnkIRmnrJh3nJHK9hBv2phT/06M+/45Mre395K6++v+fSs52uS1xGMfQcMIVQv4HxAmRccAOy16tdmycuIZoT5mEuCnAObwsYWiolNsECOoDHwFv0aRId5MyVC2oExMcma7Su1vDImRq+5OEZvPv+Wbz15BQeokX2vvkaTk/FmGsCUxWAWVFPgCopJfFtBQzb98I2OK2FEzgfEZSS2Jdcw9wIPF2MSCgNhjxUd0yGcZQBRIzXNMOyMiLQVXKsXynnZKsrsDDGcqwAGAcPCECgPyT1X0OaLoaJhtmvEkIpPjUd5VVyoOTAF8KB4easNeiCcqNV67hO1e9huASph3W5ch3igPRAqwdU5zOW8Yi4b1Eno5sBq1sF9L/ZfHZ5B8+stvH8Rh9X9hzW+wY7mcU+87QJLPR/M9ofRNjqW6wQ+F7ZGuA5lnny8ioW1raxN0D4oxziA0S6b7GzrgAP2p66yIFbqHYcuh+NKUTc4OHF40Z0g6xl1OvIgfG8jd1x05zqMF+OEqcqhUJGH+A1AxWFuj4HLI0jtnCg+IFCgh3qymdW9/BpHpqeXNrAMysb2OnncCJwLKvtWPqNNsAIRy1WsAFHXQs2IhQqEQm/GWsobJYtqvXO820oY+H5JtTFdQySGgZ0YSuAxNTZFplJ4PSzgqQa3IIgtyDILcQAEK4pM5RVZyA00ihR+SJiumGbhv2J6VrPXnFcKfsTUW/mmUfOt7YbOz08wzcWT3NsFzYImnKAmBlJTNeQIzR0gaNk1ew1QJgRXKbg6sUQ83lTwNMFGL6aeMf55FCPuTVA9yUljdY0HaKyRrFKZECOWmKqAvrGSA2MkzWHk7MpjX0tGvuaqNPgaMhAnXsDojDXJ4cGfAtdkBw85YOzCH0zLpQ7y02vR9CbpIwV8tSZaL9bPCz16bduX1mvaD9eDrFrLyfbq5/n/Ieer/ynleUv28jNX9vL7Z8giD3q47qNKMQRhddKhIgCSqTIximhfOo99gnlRxksIhAR8BHI0y9kjjERDLWIUDBj62nyttBfHzg+W8ODp6bxyNlZvOXcEVpej+L+k3M4SfQ620hRjX1YhOQ/Bh1AzejkM9SyWnCm9ZTmIfAg6zgpOjFC98Yk0Ev7eg0xUlMOxzGKN+vUem9KzPKK79ASS41desu75EDJgdeMA7qux5XrfqHk/TCG2xOUQki1BD3GAkrc/2lFdVijRXWBAOIiraubRK37OVWCpHCmClX8ltasOK3A8NWsRFWYuAZva+gw38Zuj1anXSzS+rS6tQ8ao5Bz39ItxXB7ERG27wMQILZg6+V9p3NA/IuPQK1oSppL5VDlUUnjxqBU3wKoBX9tN8PiZhsLBHqX+UagzYScOlQiCz1sUXzgWJg34ClQWul1pHqZAsZ0dkwc5U3gjJKFI3IsqN+LKEUxtAyx9NDQUlBAc+rSjLrfKTEvaKEVk7AOLhIvNNwI84NhCQQVbFJoE4Bok9TOwaVfDWEx10juDHY7GVY294OV+cr6Pjb2EQ56hn0zRsfiWT8LsfCYTxhfjB57D1zmO/DfpR7huA7ogAfD+WISjXyWVliDZi1Bi2+sm7TIVpIEFaLeSPl6iEeO86RllHS+DOeJUwrDec6zPqwYzqklVef7RfyVH/vM75ygjIrmfykyL5XhtUj/8Q9/uvHE07/xNbudwd/a6/e/pdPNZnNH0aXQJjyRWQJRIQOEoxXPXZikruGC0tOW4YlLSftWkBk5V1fBY0TGk1dBKy7Nt4gYX42A6WaM47N1nDlWw9kTLZwjiNU/5jp35ghOM3yUVthZgttWK0alIrBWuFA9cu7+g0GBAevLMsewQ1E4vl4BnIDMfv0J5VVyoOTA7cUBP+4ONwWv26mB54asRA9UIY5zcDsLFiVubVS4nmme+4gwmw0KtUsLkQLRhdVtXFrexBUC2e29Pe49OVQhpzQdBUpT7lUVqMJIE4tqJUUax+E7s63tHlZXd7HCV8Krm3vY3s/RGSDsW0FpWCC2dqg0PCAO4XLsvlII3PDBDLgR3TBzGfk6ckDn9frmhjImhA4GUgiEmQwAI+AsOsqTA89BkDhCBsNXuuABKsPy8jYWl3YoQ9vY2twNr371k7ckEihZAypACk4QFkPZBfT7WlAHi0iQb4IPOLanWQoIra0SAKxnW55yCnVtBENiTRhfWk5JxEL/2MtEMfPEAF1nLArxUH0/zCMQYb0COPZfaVzP2GUXYFk2qiRwJkK7l2FjZz+sq4Ul/Za8j04PfHPLEgYwxkIxByEALMOMPbi1Ls+QF4G67Ap5yoh77ObwrxmxpSk/SQwNhUCjHmOimaJFN0ki8tOQVyRPnpFpuv9BLzJv+G22wBG3WRuHuUy5rw1o/d/vtFOY9D1ra3tvf/QnPxNrkZci81IZXkn6y8n7Yx95uvWRT154b0/qfykzla8eDNAaZLnkHJCnQIpIqEZPfRwvhcWFxaHiymFDUw1FV90QZw2ZxRQH5ASeGRkhfKVR52KZJVPvOz6Jh89M4ZEHjtH6OoezxyZxZKaGyRpAvQAVWm1QFY5XD0lkWDu90H4o6eJR0riSSg6UHCg5cMCB8cahuxM3bYyJGYwBN3SSQFMBzescdzoPyxh9DnJgvwus7+ZYoZlokZawjd0urbMFev0iAN4kipBQ8etbKiURgYggMo7AlLUQnHLbY34H/bF6BcRrWx1aoHaxsddjXQ4Dfa3EvVP7ZCGjfZVd8iivO5kDqihv0n9hPEWQz+HtKCT6OQsICW0i8FSA7QxY3ezi0uIWLixsYGVtF21aLwtPQEk5EfEQKSjHjpW4II+gBCupTgyv2EXTmHzoLrgOcggyymYRp3BpAk/07AkuvVgw+VBuer2BE/bWCISyDptAYpaxFo4g07HNAp55wN4PXXjmZ1G9vVCWlRhQv6NfSRQoEcg6rrg+x7rN9bDGdabrY3Gzh609QA+RjnWJCNcUSI499yRW9oLbvCDmbo0gO8LQvA/ONY8wvwXgmEa4hVYlwmQzwVQrRZ0W2piHFi1XkK+0RULocoZZB2WIc6NzVLCsOMCaGDHlQ+d3d78jnYE/ntSbX/nxX/voFAu85G1eMsermOGH/+OTzZ/6pc9/9Y5v/KW2q/++7S5aziQAScSGlsLC0NFz5D6QJwMAwfjiqEFGjNPIacOdWUQo5h4p3RYR6hEi1TPzEzh3rEUgO4u33D+DhwhoT85XMaEgVgCuTdDIGkgnQ5tFuBxE5ICG9VuGbUjVhy4QJfWXVHKg5EDJAeWA7gmHiduIRgfSDVvJMjLinhVRoTsYWkw91ncyLG7s4vL6Hpa3utjuuKBcMyoKzwr1j3K8y2nByJAXAxS5R05g6hhXFBmKooAj8HBIMCgS6H+WsLLZgX6isELL2k6nqy+qALbLG/BgXUXoF6snOAne8nGHcUAtW45C5USBnQ+HE7V8jUk1lhWEeBA1FC6Do8x40OVYBwJs9nJcWt3Bc5fWcOHKBtY2uugXBnFSRZJQP7MC1g5HnQu2ZSCsLzwRQCz1MaUJKqPsBr2am5CF4HNAym0Ml0QkglKVeYIWR33vvVDuKIihPFgXCUrsFIGnEMw65vc2gWM9hbXwFN5CfCjnPV0xLDckEAFA6xIH5YdnPsc8DhytN8go6DlirivD9ZHzkNfB5ZU9rOz0eNAD08GRWRLrJZ/AdQaWZQT0YvEQRIgQ8kBwL14iV8eth3BuPYjIiBrfaM9OpJibaaDVrEEtrI5yVOTMnxsYgiyVGoGD4xwxCYqteK6HCGPpsUTEjnKxur5T7w7se9Yzf5pVv+RtXjLHq5ThR3/9cvX/+q1nv6Jn6h/Yy6OvWNrqtXJUIVENNk5gKdw+COKwQR0ghz8M6JOCCCXm8Rwob4pYwVf/PW7IA8RkTDONMN2s4thUA/qXdGfmm3iAFlgFsyfnKlURAQcAABAASURBVDg6E2OqIajGIONyeDKuyBwVAqgIAAahi0PkasuhHwzzZhkth/IqOVByoOTAkANXt4phePxU/Uy/p6vE7SnsV/AFFT5AbADqZcYJ9H9LWt1qY2FtD0sEnxt7GfYHqlgtDEGAiEBYl8BBy8P5sE8ximGNc3DcvEQMjFq+uJfqD7+vbO5jgdbdxc0dbHUGGEBAfABjwD6wYyivO5sDnEMVLB3E2FX/IcoLUDaGEfoJQEygoAAjihIMKDrbHWCFByf9nOXy2jbWacXf7xcoXDTUy0lKeSGApNw6/YMRyp6IQESuyiCrF3aFDhhJxzCdZSi7iFJ46neXVODUZbsKRh31eKFKnLkDQKQ7vA2cKAndGF5BrI3gWQ4B1NIvlmmAglTPQh7Cp94OfuwFB8coGxl4epkCGC0XwUmCTq/Akq6N9f1gjd4lHzg06JoMOh8OnmM2dFkNQh+9+sC1w6pGftwjl+5hStcPV0VCgSzIj0YCzE1WME8jov6mbGwNcVUBn5OXhSffKBfgZLAST3kNxEotmR7Tetvv94nFchTcoHb116Dy6PjE1Mn7zp8PwI+lDt/X+s21wdcm9KHHn688/l8+/iW9pP7nBjb5qrXd/VZUneLrgSo8LIyQ2HltXYGkoV8Y7yk9wjQvBkoUH3gYOAHL+kDeEcSaAq16hONzLTx0dgZvuW8eD52exn20xp6YbWG2EYEWb1QswsnBkHnCjR9kpioAX+RwtG54nRFKs3hA2KYSfQDYIN6YS9j0mN6YHpStlhwoOXAzDoS9gomqQLltcH/CkLhuGU1lCBgmCBx3Ls8oF4hbEGMA7tfY2OlCf2br4pVNXCGY3ezk6BUWPqrAkoR7oPFOd0TExrIegYhA90krJoQNBHakEBQo6C8arO91sax/uMM61d1tF+jnAPUK9IqMsK9EOqEn2i/P6DHRe+gO42TS9e6hLKX3DeAAp4RzyIaDrhd6hvd4nhytip7WV48cYhySJEJMyjKLze0czy3s4Pkr27i8uosNorkurWeOByEoeBSrUsUKDeVY6zb0AyICUQGmTOJAdgBm4ltOoYf5JAIMyxPAgpZdBaKFjVGwbKFpKrWs36MAqIcDAVDd7pnmqKkdcYBjHYgSgIAYwVVwa+FCHmGJa28Z90nrZC4RlXHmZlvC9oVvfxUc63/2sEQr9AItsvrf727s9sNazFmdH5Ex9ATuaoz6D1NIPBxxV/rJvpuOS0WA+JRg1XO2CtQIsGYnU8xPV9FqpIithLSCmTxffQuxFSWC8uM5MwUKrWBUu06ztpVRXjPFYpwrH6Uz3SJ+22fxk7VRtps6r/ls/OiHf736nx7/5O/d6Njv2t4vvna/15+s1BphQy2cCQPVBRB6yBOQuiLCwZIJFEov4KANhNs4KIwaVkFXwCs+RyMxaKXA3ESMM8ebeNOZOTx83yweODGF0/MtTFYNUgNwHYOYF65gfQSxIgLDjTyKIlhr6Td4LS6dqy+EXos+lXWWHCg58Mo4cPPcquRGJNxbRqT5da+y9Ai3FkOiFxrHfR3c1zHgXrTTKbBKs9iVlW0srGzROtbGHq1FuY8glhsb9ybd6/TALdB2nFYDjYNXgAH6QxQfnlEeCgZ6WU5Lb0aQ3Mfadg8rGx2s092h5YnGWW6HjvWzCO9Q1yGX3vK+4zhAwdM+q4goqV88bASIyeFMBrWAFczGl5DY3nVYXNnH85c3cXF5C2q93+vllAvmt5Qr6kbwoqokxhRSkGTGjAQZ2ohjWG/mD0rOUPYMUyycAk2JIXEFapFVEOtMxDSmcxEI9bmlVgcvPaTR4c36KNNalllocWU9XDje0I0s64nhqK8dw4VY9lVYRsnTZVm2yo6yVgetUxguskGw8kF5QWYYlhXCrj5N1RvbbSyu7WJpbZ9rpIPdHqDf0GYctK5RcAys+OotV71Dn2E7L4gcJt0jTx29MQIFrfWKYKpuMd2qoVGLkSYWoqCUm52ofIx4EuaWBVUeYQyyrM836wOkaRoOWgUPN451tnNXNZXWu3pFZW5U9KbOWCpvmuELSTj/4U8nv/CJtfestO1f2OoX30Bz8WTBQVkKVZokUBBpKNriPDdjH5rSTbVwGUXQw/I1iKfAMhkqXEoKRMHUKDI8AcTQXyXQP+h609k5PHhmCg+encC5E1XMzxhMNIFaIjAOyAcU0p5Dn4tV++DJQPDS9uhARMhTE1y8iherZZ24ZdL5HxPKq+RAyYHbiAMeupeJGe9d4D426h43aoYAcVSkAwLXHFESAYZEpZwZYHG9g4srtMKubmN5Yw+btKB2+b43pzUWxjIvCeDeIeCWybp9ILBO8NK9SxDDO8sQQpHQJuv2VAT6PwzudAsC2IyW3nb4HnBts4ce90JPgBwlhn2yMIa7MDcZEYFeWi+DbFdDJd3uHBCR4VxRDHXenKMU0C8UGhPxtGQZEXuYJKZtFrS8AheX2gSx+3jm0iYuLe1gu53B0RJrKwl4hgpDVjkAWDeBn0gM42NWPJQVR3DMCGgeJRD0OeaFWlsp44ZWWJtWIXEKY1MmR6HssG8eY2AjIrjR5VhfYbSIhYtjSJpCWKdEKVyUhL56tlVguCb0MwAhLmARlgSEDUmRgTCBa5T1EHdoUyIy7LMD9A8pt/Z7WNzcC78ScpmAfm2rj04G2LiCmNbkMU5gdVACLy4XGCP03f33eMxk28Fg1a+kslZQvNQlh0HRQaUC4jKLmUYFzYpFrRojIa9EhDwbyo7KC4NhHiAF1C8i5G8OR2OmjYT856HHGMMD0IM2bZ7BS1w67y+R5daSzz/+ePSppxfe2o6b39k1la8ZeNsqnAw7T2SqJyb4jEImYCz5UDCtACWQxBgBxRKAGIgwADDdQXgOiymdE80a5qeaOHtkEvcdm8S54xM4OVvFZM2jEhWIjScDAco5uJ4hDixr+IhYb6TRZBrKq+RAyYGSA7fMAc9d3PPNUdhj+BhtVazPwzDswsnbA0wQ4s2YB2tug9jtKpDdxbOX13BxeROb+30MHDNEMQyBrsDCQDC+1Iox9l91me5ZRnOyfo33hCqq1BVkiI25z8Xhlenqeo/KejtYoDb3B8Ea7AygfRIR7q2eb8eK4GJ0cWgjX+ncjhxQmfCcpJziFcTsUCcLymRGIOepB6kMAWvQJepY3/G4tNLGpeU9XKJFdlO/x+479DKgTzNkzjwqP06tYkQxWhwUWFHZHMnasBkHVapMgqP8eSUTE2RGAEGgjxO2mVD+opDOAMA8fIDLguRIGrpKQq9hbjqj26DgIAkXUBAHOMOwyrS2Y1m3jSCM04OkiJYG6/TQOjTOsgwIjDQcyOPgMlqO66yQCPudnFbZXVy4so7LPFTuMJxx7UkMRNawPuFqRCDwIstB9tIH6PiD5x59jNhObjnynvwiHyqRp0XWQn/BYLpZRb2WIokipgA5Gadvl8ASOkfkIL3DsuINxpfKrfK2gD3W8eaLP/jYE7Vx2o3cqyVvlHqLcefPe/PZj3Yf2nKV93cl/caeiacoiKKLzroIEReECEGsz2FkOAhFlcL2DskaNL8SPdATlmV+BaitisHcZA2nj0zg4TNHSPN44OQ0TszWQL5R4PrkWBeeC1HrBSvlDfIOXhsh9x1zOQq61zAOXxqhdDgO8AwGYpKWGROjy7vkQMmB24EDt1kfdO9SEuGmwc1H9wy1MnUcwucE+l3sc4truLKxi/1uBm8tkjhFZCxz54Dj/qibDvQy3IO0nmu3bK0fWrFmIZoRJR72LeuKaLkyVPwKUta3Oli4skXQvIW1nT6IXzBg3VpULAsbPkieeyJUyWtTjC7v25kDAuHkCQyCiAE6dYFEBAU8ZSqCUA4KSbDf97iyvs/D0waeWdgMFvqddh5ArOPcayVOwPIGxG+szSHIF33DmzIogMpMII30Bg6CQiwKypwniHW0nur33bAVxht4WD1XQShvSoZgBtT7gVhHaJNp9CKks0ajAZK2U1AeCzGsn0CZ8qwWWQXKTsEs++3ZtmfGcV/VteyTiIzqE+UQQFDruT400lhBHMcQlm33Mx7wtvDclVVcWt7GOhcHsT2cACzIByDAAQVY4Vgd60d5KTtRkB/KF895TGlRnawlmG9V+Wa8galWiiQ15JSDst8HxoKsFUDlACwM8pOFw/wzq7LWMdzJsnqB6IvWFy9OM8tNbxa5adotJVCIpHv6iQc3B7W/2EPjj3cGMpd5L4aI3PCUZiQKA1DxPgCxo4Fog8byyWNggQKOnHGFbugZy+SoWI/JaoQjU1Wcnm/g3LEmztAae2K2gfBrBAkQGUd5zfk6L0eWZaB8B2IFoRXP6g/fyrjD4Rf1k+8vml4mlhwoOXBPcYD7Hcc73hiGbthTghnJwXBHjrj3eSrM7gDY7gJrW8DCRpu0j1WCSgUTGQFBZBMC2Qj6PxEKlS74xkrgofU5Vu2ozNX1MBDuZsI0z3gldmJ4e6Z6wDKvtivaNiy6WUGrby98C6nfQ65u97GxB/TZJ26zsFTsxgjY3VCPukohUD5uSw6oXIgIOHWAKBAAVOw49RCCCRvFEJOgn1vstB2WN7q4vLTDw8w2X6e3scHX6v0CAJVuRLBrTAQROSDDJJUx1kqf3k4fUHnzMHBCglBTW+TWIgDMJIXnK/nwu7GUvQJBoQOUb2HnLPMLaxHv+BwTvbyp9g8B3mHacH2xOMs59tNzjSCuIgBl9rlABM80z0o9+1RQ/kFXSfuv5YV1j28NKxljoOsDHENWeOxxca7ysLdEWtvpYbMNAn+AywZapYELLRltjeMo6GqbuAuuL2QIyhvlp7o5ZUn3EuVRrUKLbCvF7GQVE/UUSUr54EQUnHfH+TLehLn23OdEmMA5MzRwMhYR58SKh2583d5ABoXc75Acx4tcOtcvkvzKkjgg+af/4ZkTF7azPzaQ9I9s7nRm93t9UbRueJIKJyBrKBKefSwAonEdCMtBRGAoXCI6KAouOeNogRUdqMtQYd6pWoQTM1U8cGwCbzoxiQdPTOH4TAVNGp0j8HJglRHr4WsHibmoJVDBKlUBwDLdkBimExgJXuoHGBkIN740+SDF0zcmesu75EDJgXuQAwIRbirclAHhpsWb24LXvYs7urrWEJjGBmIEbb4oWtkocHFpG5dW9rC2m2G359DLgSxsUIBu4BH3Ou5e0D1tqPDBig1V55AYGt264bFB3fRHMZ71CPtjRaD7qfZBFa5atHpZjo3dTgAyFwhoFlb3scM+5LkDcQiIO8Cuo+CGXVC5cwi42WU8DvbPm+Up4197Dugc6ZwpFTR3qfFHRTHMZ2IJYgH9w66F5S4uLuzh0vIu9CfeNrs9dIssvOoVyo+IsLMGWp+SUI5UdkBtLYSq4BtUCHU2w8zIJ/MSeDiJoODS2QQFDVVZoDgA24ECTyUW0Lq0BWpkQhYKjzjKWgE2w9Srt6aH/70TjsMgiQdzw4kBSN5G0PZgq1BAW4iAk9MaAAAQAElEQVTw/YOgYJoS2B+WgncIBLYGrgeEy/DJBDiIeBBuwBFfUNQxcAbtgQsHS/0FhytrXazywDngQY+FEDFzZARhPWrfBdBynq6m36tkyEcRIUcNZQkIssNwNTaYpFVW//irVpPh3kK+5RjmZTGAQqv7CLQ0+e8pDIZzZSUKc6PYUIHvbqd7nC+s3vTBx56Ib8Znndmbpb3i+H/yM5+a/LVPP/M1izvdb9zp5kd7eWEGfK/lchUabstiwb6i4D/tpHDheQ5GGK+NBYFlWOOUdJBCMU2toFWNcWSyjnNHp/DA8Sm6dZyaS9GsALEAblAgH+TkjYGRFGKoCkwEZwEVNiVtIxDzC9tRZpoQ8Uoe2stXkr/MW3Kg5MBVDtxlvrCxcEPhsLil8MmbcbohAwYiAuo/cGvCLkHj4so2nlvgK8yVHWzu5yiMbmA1WAIA6MU3UMKDe8Q90vIgr1FKrFKdQ+ToJxiQIQEOwhgDS2VrGBSoBUyErgCGFjp9RbvTGeDK6ib0f3G6sryD7b398BfDAfhwizYsymrK+w7hgHfDjgZgZh1s5EAcAFWpNBxij1b35dUuLl3exYWFHSytt7HV6aNHxFFQJmAKyg3LiEBEYByFYPTXXlYMFHZAcih5/QMvOAI4xhJwsDWAFl8huAQtsUgS5FEM/Z+8BtZCgaVjHUqC4aU6l4LJgAdCAAeXBg/TUP8Pk5mbSEDgTUSK4WkYU0Dr2Q4HTR1vAGOD62GgberIhOvBC9MYh9ElIoCuGzAH/YZCL6w3I+OUNwpkLy1vYXltF+0Ol1IBxBaIDFiLQIT9IJGFuNcvEQHZRyKDOEkqjxEj6mmEViMhpajzLbqlrHGnIj5jJgignKQM0TO6DYQHI8P5ijin1hjGO+6bpH4+nRX2bVtbz9UYecNbc98w4ZVG/thHnk4/+rHnv3jfJX+0U9i3tPu9xPPEZ9kxJbDTzguFMQeXApwYDkoguuK0MSP6ZJyHh4MhRxTtV9MUUzS5njg6jQdOH8WDp+dxZr6FIw2LVgxEzKffwhZFgYKA2RUC50i0Z3i24QA4Vq1ETkFJKMAGgOUkwAuUdNEoMfpl3lrzy8xaZis5UHLg7uWA5xYy2g50D9FtxXAjthIBjO/TEru7O8DK2jYWVzZxeXkTKxv70G8WJaoiTlIYviZVBvk8gyUiFu5RnqDWaAWawI3fjygE9UFlDO6oQ2IE91gF0EosDt0XbYhmSSoSRJbW3wJr220sEEgrqN7Y3EF7vws2y/yaGRC2Y7gfC7dGHFwcJFjPiHQfDXSQXnreSA6IcbAEsSZxEILTft9hZ8dhcWkXly/v4MKlLSwut7G5RxBLC3wReUgClgEkyBFgJIIxFoY6UVSWjAEoSIYEyYKfj9FNQEkdKzaC6LemPIh5glj9eayc5XIxUJdVjfKD4uL4IMFDf3pJCeHSdoIH0L6QhHIv1O0iAr0KMIZ1OhhCCQuv7RJ82jiF0bZtwhKWINvAERB5R8kPgJx1aydIXisywrbBPB6Fc8QAgGEWy/WndXb6Hssbu1jQb9eX1rGxvYtBb8ACLKz9URIP7RarZOTrdN+mzZDboWc6q4E8YI1BtZJgslHB1EQV9XqMiNbGgnKU822PJxgTyhd4ee/JS84VOC/KUMYLLEQ07MMhO3M+EmvPNfKJFm5ycQpvkvIKotkZ+ZVf/fibi2jiO9pF9BV7nbyhJmERgbWWgmLAPByGh/7XZKAwQSiMJBFBCENlRUDZgs8FHAoSeExWIlpiawG83ndqGqeOtjAzGaMSG4h3zK/sA9uIArEI20K4tOrg4YMtM74A+CqBwcAodW+dzK0XLUve9hwwnjJ1E9LOa7q6LyQWUiF8Ab0wZxlzu3JA5/Cl+nY1z3gnoH7jvkK5YVHu5TAWIJ4AsQM2dnpYIYBc2Wpjnf7dboGsMNDX+vo6WOVJXSUWZz2izgtoHHvgHt7kmFtEQlndb7Uu53NKYgHPPVesYZuCXVpl17Y60L6sEWBvtAfY7wFBX3OLNNyEhXsrd20ogTUEHSPAcLcF916ES/sdPOXjljig/B3TK61AeS98vy004uhca3nPGetxDjdpdV2ivOl/waqfEyyutil3XVoYM2Q0sFIgYIKQUueyoFdAQVdvrWtImpFzznkH61VylAVgWKYQEyywRaTfrCYAwaCj0Dum4waXypBGq6uk9Wn4xUhEDpJ1vOOAZ38c+++TKlxUgSOQ1f5cXZWOWZXo8B62J+wZF6WGOV7HtQEZ5bEGhsi+nwu2uRiWN/extLEXgP9Oz2NAnmYEYLkbtmAFENaBQ5e2oanqXo0OMQyOXXrvmtuF/cCTD0qOPFLx4FaDNAaqqUWzFqOeGiScPN1XPDM55TsAEYEA5COg8ujBlcA4aAWhZkaz7n4vNzvt7EhfZIY5b3ibG8a+wsgf/NDHZ4va7LcNCvm6nd29Kf2vxiKbUq4rsIkFKCzaecPORTz1CWLaERjiQnAmhxcSDLxjdzzLmRQNnrSmKymO1iOcma3g/uMNnJqtYbIB0LAAonR0uc4yB4SPjFneKAOEzQGwJDbLWASyfBrGCkmZxvUPJcomDhNucgnlcEgCoaSO6SbZy+g7hAOcViiFBz1cb7RIgHN8c9I8MsqL0eUZMSQHT8F7IXnGc2EKiWVYHEr03o73PdMnnYMD0rkJ86hzqPPFFMP5YpzD8J+nn1sJoHPMXYxbGPctD1Vqqtx0UkOcBQasb5+GrEtr+7ikoGKzjZWdPtq5RS8zcLQcGdY3tMA6GBMBNmKtmsaGjYUXVgReVADgIVwCwBTAG7ZpwCjACTz3JAdPY0GBXKhRWEyLigh3PAvdd8H2dK/MaK3qsfwWFfTlnQwLuxmWdwagYZZ5gZRlEirsmG2B7WqtbAKOasczzTMgHrQcC8rr1jnA2eMckqt+SBoe0+FayfIQVFcN67ThhHnyYY4KxEyoRjEsdW6GCG3O7+p+gacWt/HU0gYWeHja6mfUl0KZYz6JmMvCUt+6gjLGkOdUFgQYHjmM9TAmNEm5oku5wYgc8woTLTthaHUr0ioGcRUZ22ZPuHcKLGVL35RGzoXx6dtVr+uFbXjoCNVjATZqmNd4hItBDNM1D0nYCVrwmJutekqfY30F8xRgQwjW37iGLKlBAS24drz38PprH5TWWMBsLMMS4kMT0HT1iQgs6x+HLWtnUejBssOTwDYX7hppYTvD5e0+lvY99gtBzjWqZQzXRWJZqQNrB1gc2n8uDbbMOGEUCRy3YcyYmAK9NC9Lq/eOJRGB8ADg4GFFwtAoQvQDcQS0mhZ1AtlGStcCVSZGJAW0zjgI5ciQcSwJ/ewp5yQVFAaVFcM6w+ZGkNYvID5pTG8P/Mnz5ykwN+CYuUHcK4o6/6HnK5d2iq/qIfnG3X52JHcGMU39gIGjICNc7DQXq26K4OJTQdDooUhS8ChBGqdESULKxKlaCv01ArXCnj02gWNzdUw1Aa4dcPwEoYJ+5ikiEemFwxDWEYjSQv6QE4wg03BAKK+SA9dyQAVmHKP+G9EoXTeikXfkaOaRt3TuAg64Q2PQuTUQMYxTP51Dd9h4uckIPDdxj7A/MV0P2mrtvLy+A/1Zn+XNDvSH54NFzBBAcN8zJOEOxuzhZmnWYhgzpBDJh4hwR5WgiHVfDVSAl/bJQEQCjeVS+8TEcItomqXfAGxXqPDVEMD9mgC2i4WNTvhZpp39nPsqkCRCUMS83KudL0Kb0Io1CoAqa89+ax8YLO/XkAOcOvIfgVSdKtEAywhOJeeD0xlad3zqd9g7XWBtK+N8drCwtsv57WGTFvgO0YBaE3UaRSTIktwQE2hNYwJlinIaYGSEggAYQrlko85SFglifPgPCmJ4BXhMY68IHvmk3mVOtsO6COYwuryohx1nCgJp+Cpp+pjGsUbrGtE4DqxT8zkTwxFEexsDtAh7G0HYL83nwAUibF8DNyER4RjlIFU4BhEL/QPMrf0+FvUzA9LyTge7fSBnfhNFsGxDOBmOoJlOmB/goJrgUYAXPPAQ0tCvT49rghp1R9JVvmn3dZ6EQ1O/ElmFiGA/pazUY4taGiHl5mhIIoKr/NHcJMbxrAAX5sxROjxCXmMlEzvTLopzu498NGXOF9zmBTGvMOLTlz/7jp3u4E93c/+m3XYvIoAGxEI3Of15i8MNhGFzY9QhqBVCB+65KxaUSI2LTIFaXKBZdZifTnHm1DTOnprFiRPTmJmqII45/x5weOElofIXxpcxJQdelAO68sbE3cUFP5W3XE8eBdMKQ/mjrOmCUxrXzSSIyjEtF0IFMSZwOQ5JxllL97bnACc5zBvnjJuNcM/RmMMuOM/gPBdM89x8vGalUgMtNTo8Bau7HRde515Y3MTzixtY2dzDfqdLpeeRWoTXbSym2V9AWp+SAxswzEXSsJLGqaukBUUEIkPSsJKwmBIIRg+7VgxiKnuN7/L18zpfn15m3y4urmJtZxcDljMVwBDMBrDC8YPjhF70657NpuCpnGiz0NiSbpEDDgLP+RiThsc0rpLnBcrLMBT4zvkpCkI0ziuMgEiBc2HCq+/2ANiixX9pdQ8LS9tYWt7GJud3j6Z2/V/eND8xAURYiWpRybln4RCxdSaFZAwvDxM8hfYTgpyAsbAWCmBB4Kig0YyAScjIhx5ylOh97W/j4ckHBbD6jS70p79GfdQ+F1wknphDB0luAwEkgXwncWzj8Wl/hYg0IpMtx5fnOXb293HpyjIuXF7G5eWN8IsftJ1BiEMkIu8BKM7x5CXZdjBPjL7mdqzTk3eHI7W00uG4O9c/lJHD/eeQoZTYCGmaolqroFahmyaIzHDkynOlYTk3dG7wpHyJ965SOHPCt/vpDbJwJm8U+zLjvvd/+sUzSJrf2c3NV+91syRHDBtXKCQG+ttslgKhVYkH9BUaOOEhTFe8AzvIoEHBI6anEqjHHrOtCMdmKzh1pEqq48SRJmYmU6iRV0+cPZr9swxBaIyxLF/eJQdulQOeBd2QdIMLVEDB7AvJUa6VPPT1hxMwH4tqFUr0Xr2ZiBFxI0Xw4+o1Sro++mqGl+crc70KHHjBXByKGM+ruodIwcWwZUOZoI8bs4hARDQABbH77QIbfKWrP3W0sLaHYI3t5OhlQ3lLCAQj3RihYRa7ye3ZmNI1yWzPEDzY0f56Tdp1AS07JkdFreViWgTU5baLbQKflbU2Fla2aH3aw2YPIP5GrrpJ6zeW47IHVjatXkXa61jZB10HGlfSrXHAQXhAFkqBys7N6xixG+rqfGpOzyKOgKpP2dyjTtzYHWB5dR8Li9tYW9vH7i7lre9Q5B4KOG1kqHPBOjwfBXWoA9gyH7zVT+e6W9tybMixSCERQGCi36Tqf0iAKAVMxPokkBbV/OqKiDqvD7EtBbIuTuGiBEVUQWYj5LDQw5YPXcnZlxyKO4ZAXteu4eg9HDPo2tC+W8p8EsVhXfdoxV7d2scS36jo/DGz9wAAEABJREFU+tBvyve4PshOkB1wbJcshWEo1MtIw1aU6Axvfzg09ocODdPvgifZEPaHMBRxlAUEAi/lZ5pEQxDLt+xpGsNSZplE+SPD1EMSEYBlr8ojg+SszouIKIfjKE5mOwNbxQ2uMWdvkPTiUf/sZz9Rf2p142u7Lv79nODGNjdpm1YRJTWocGvpjIhThUP9ShZC0fIQkUCGrnMUJJ5+pMjQSAX6v3M9cHIC9x1vBiA7M2XQYJWWPXU+h4JePZFyf2ddCBerCW75KDnwSjkgLKDLBFwqQ2LE6Ob+xlhNVTLcuEhQP0kLjvJRNMNCpnHgwGXBkKpY5TCFyJDoh97y+QZzQOdhTMDhuVJ/mCpgOK90NW48z7rv6P4lIoi4Ods4Ckpxv1MQuO7jwtImLhBUrGz1+FpS0HeablkL66OaNZJRmlwI3+wRZFAApx0xAuFGKFS22lYg+kUoj9wQHYGqp6s0rk9EglfjlEQElmWMMaGv3a7HNkH36mYXl9d3cXGVgHYb7C8IsAB9jRpTwIm7tROg/QF6ab9CnzRQ0i1zQCVPJUDdw3R9hZxWKDkBJLIk4dwAOcPEq1jfG2CRltgLC1u4uLCJtY0+2j1PqUkhNglzDhHoJydK4BXkga5QulgNlKBggqTzq6RznDOPM3EAiQpiQauni2pwNoYflmLfPHMBInIN4TW+nLCHQtE0BK3sT55UkdOYpt/sKpgtxCCMl/lGYzvoqyNQ8mIPeqh8sCrrFHZD0O5g0aUJdovrY3mri8X1fb5V6WBzH+hngDA95qEwZn79/WcFswhrcDyjYNsktuMCCfcRJdAdEu6CS+VyPAw/8ozjjBEoj2qVBHVaZJPYgltlyOUpYEMalwK5RApBTgRzOQGEk+KNtd7GMzv7gyZucA1z3yDhxaK4AMzaSu/NcePIf7e62zuz3R2YjCePwltknEih8ERRBBSshUCVTwgFRoS9YsD70FMKVEFyUAFIrcNUIwm/SvDQqVnod7FHplIkzA/WURQeIgLRRayugOEh4dDFpEOh0lty4MU4QCGi3AJ0ryNKG3cgjdclooRRGJRXXL00y9XQtT4/Co7dUfCqc9OEq1lK32vIgTH/3QvbGCeNU0bzrFuXkkbrXqN7mW62jiKSs8xuL8cyX+c+f2UDz1zewKWVHWzzLVJhEkicwlDxGWMobR7Uf1rNTYn7fEjTNrSM4Z6aVCqo1KrEEhXEaYq0WiGIjkK+MZANgdFDy4kMOy8iEBHuuewo04V7Mmi9ci7BXs+Ffj+7sI5nrqxhdTcj8AYsq45I4Q9ntIzjg8TtGAU7yJsR5X0rHDjMuyBDMqpl7MKD0xUidW5VB2rAWoAiBJW3YIkliFWr/4UlglgenpbWOtjaH9D6z7lmZrEGoSKCOZUlJfA6fChj8OD2AU6A8NbAGRvIEwxDKa7AU2b00wJvU8qSHJS73iNy87Tr895qWMeivPNkiFpjHftXkLSPGvZi4M2oH8QmiiXEX21NQrqB6GiZoK7mFhGIieBNiq4Tgtccl9e28RzXxtLKPvba4OwAlovYjuo3WgdJWL/S1VbUJ/q4K0nHShaFsYnxlAnyhjzQQ69hbEKzdbUSoVqJkSYWhjwL88b5UBfeAMo3YSH6vC4MJcqh4bwKMR9l0uaFzG1t7hz98Ic/zBXAjIdureFQ8OV5f+Tnnp39/MLm16618y9uZz41NgXEIs+LYDEFL44H1l7bnhMDJf39ttwN8ybcJBsEsEdmGjh9ZALnjk8Hd36ygmZqIFkPWa+PjEcgT24ZsTAjwZHrZOP6MLtR3iUHXoIDFCIewHAdCcNDEgLXIalMj4nnLi4zkLj4hHRdK4bhQCOXzqFbDvlL723HAU7neJ51Du1oujzjw8Y76rDuNxE3aY3r0kKztV8Eq82zixt4doEgdnk7fCOb0RJrY76tIhCICWQVWOjPE46qoXyNfVddP2pTAYxnQ8K9VAFso9VEa2oSE6TW5ASBbJWANgG4JzqoEvEQkUBamwH9HqGNsd8XzMnBqJKoEBibJMGgMFjf7uN5AvCnL61hYW0H+odDCpaYFawawj0bovY5hMtLcMrHq8CBsbwpS3U7MWS4gYOQ+WrtM2bYCNUfhH79fGV73/O1dx/6v7Q9o4empW2sbPSww7ej/ZyQjEBMLDPz9rQq5XyjGb4XZVUCKl5Y+q67A6gAWzbwbMibGKDM+jiC8OCEhLqeQDG3Ca3BEfNcV34U1DWhNAq+Zo7yTSv3lH/PNQKrQLsKBdpgHz1PYhLGyUWA4RX65Q0DAg91AREZEmXc5xnBGFMijp3W5xwpdvoOSxttPL+wiucJZtd22rTWshx4cSGwefUEUjBHD0ADHCAAyePaS1tWMtcnXJvt9g+5q10MLGWQIkv+cfhMU+7GlMFKmqBBIFsh4IuUWeRNwc3FkXe4waVc0+iIp2gR4aHZWedxrDPwD3ysN1HRtMOk7RwOv6T/I0/79JnnV9+955Kv70vlaO7EiNEFwWnxDpU4CWKT51c3PICLIhA4t56D9NANWv/iL6WsTNVjzM/UcHxuAsenJzDbsKiySpN7RCZmIWF+7ZoBx0SPZx3kkpAY0nsYr76SSg68Qg68jM1ENxzLfNcSI7jlg0oCUoBaBy//kpeftcz5GnFgPAeG9dOv06nEULgZdbCvKLrQ/YZAzoOodTTf3GfhvGC/67C21wu/AHCJFrGlrT629nLGcx/0FrG1sKPKaIjAgPuj/hV5aOe6B6sLMbq7FdQKGrYEEgmtr7VmA81WC42JFtSf8HWdYSf8qG4voejBQ5W27rXqjiPVr2SIjqIkhiHgGTjBTjvDMpW1vqJe3exgh5a+AcU6Y0e8yrlkCDu5AcsAAl6H+cVgeb98DqhIHc4d+MkI5TGVHn18uhzCjNYaWJrFFcgqYOgMHDZ3O8Hir//l8WVaY1c2Otjliaqfc0cSnSSBWBI3L284kZxDnXcRy7ojwCsxH0N661R6lnOc5YJuAcssEZwCwiiFo26HupQXR72cQ1jjsLyIaBWBtI0xhYhbeLy8IhRMZjSeD/YZEsMZji1K4NS4pv3WsBL7Ou7T1Z4CujaUtAblMxwhf1EQX7BSjtOE8SbQXyDZpJV7ZXOfh4V96H8s0R0AOQvqmvOsX8gzEQmfDbCWYR24enl63eHGGb5bb25bEE6PSoc1BpVIkNIam1CGGQzD1jzqUf6BMg4eKzR8mCz3TceMAwJNxJUJW6nc38+rtcN51G/08XKJgiD/+ed+6dTCRvsP7nbx9s3dXpIXHhEXWRxZuoI8G8Bz8SUxFwFdcNE49pRGAMBYmCgmugY38j7EONRS4CQtsQ+dO4HTx+bQqkdBEFwfcASyxYD180SU6Ks5SgLHFLqrZT2BM0aD1/gxhQzlo+TAy+QAxSrkFAG3bgT500WoFDZJPaU7D6GsGUFwKeQA4wtu5TktHRllvdBtjQBHDG566XpVGmZgZUNP+XyDOaBzcs1sjAKGc1k4tdDkMJYz7DMMij4cC0TclKkrMSDS297v0Qq7js9cWMZzq7tYo3V2YFJEcQVRRMBAK49hPZEKGccqqmwlohiNGmKc3twqYbRRBhwRr+VGrhQTsNYbDbQmJlCnVbZWr0PD1WoVMa0dURLDsB0Rwfht17gekWEbnhukowyDQjxMcxThAQxPZ9bGHJch8AZ294HNnQEtUHtY3+xiv9NBVvQAgnhQvg0cdG3o9ssqodUrqV8JvDRMp7xfggNC+SLWxGiGYPRQzH3Fj4hiBp2rnLrQsS6+9ES7yznioeMSLf/PX97ChcU9LPHwtENLbIEEapnU70KF81pQkRZ68OK865yIWMqcEhvmActT4LyiK2/gxVA3U360F8xXUPYcBdwkFSiJTVGwkswj5NO6REY994xk//QWEYiIel9zEjarpGPwHIuDwLP/3kaQmOBCgSjXmQtj1e4Y5rAkhH3esLAxoglwXG/qsRy35XoAc2ldEEv5N+R7jl3yfWO3h9WtNqmLjV1A/zewLPDPwrJd6EXAIzKsV4PuqhcaLSJ0RZPueOJQ4DkPSjAGjptDoQifI9O4Gi35jfCrBRHSNEKsAs80ESHP6eFtWE6obL2nRuU8UPw1luQR9k8xPFi3K97HZxeurM8y4ZrbXBN6icC/+aUL6aXVnXdudYqv3NzpTfD1hmgH2AcEolCId6ATatKNc5hu4CksBQVN4wCHODIEsYLZiRTHZxs4SWvszGSCagz4wiPnsbKgOd/w1ChkUqBQ6/jhADIM5VVy4AvgANcSjBlWoIuuoFeJDlS+xAAqw7rrOXguvJyLVnNQ/ijTqjBAV+wwn2d+UL6Zk3kpuLjJ9SJJNylRRr9mHJBhzTeYk4I7qtc9jRYtz43WcJ4traNiDYEf0KdVZlt/b3J9H1fW9nCFwG99dwAab5A5C6FC5FYHAWWGBx7PA4+noDlEKKhgVXa08RCnGzhJ32ZRumBoHFCQmtaqqNZqUFepWk9RqVeQ0EKr4UBUFprXRFTgIhARyqkPpPUriYg619FQnh37BBjkhaXCdlTQA6xt7NNCu0NLbY/ABdBxq1IR0bpZDYckdMr71jnA6R7NkSf3HchZCPcQy4fhpiIkTyaLoQQ5gKKGtZ0M+vumi5S3pbX9cOjQNwJUmZQpCfNkYwtjAQUV4L6lexmuuQxDBiISSNso+FCgWlBmQQBbRAlAcvR7UsG+OOZxEDjWqcRK3sDbcGh+xD/1cgFzA/Y6cBPD2wjORNDx5HTDZxJM1w4Ls6p7LRGnyDBG12PwOa2f46WsK396GbDd7mOV63xxYw/rBLXtgQOT2RbCOhmXNeTS4XbGYDYstVD5XfBQPiqFoThcI2cMUmzB8z7iSEgGsRVQ5MKcqeyD8gRKftCj5Beuu1zINJzbonAR99tjnT1/9Pz50USO8lMSRr6X4Xz0E8/M90z993Sy6Gzuo6g3yGGMgWUterKx8LA6c+IOaiuKIkyyTq7jJq5kqRCqlRiTNMfONWIcJYCdn6pA/9euJAKtBKAS8BQKOxzaiFFsRvEEyqvkwKvDAQ/hCVAIMBCsTTkgBUzkYVMgqhjwRQBJGDAo6BRioBukoaDa1MLGaSDDDR9ctbouC64DEdZNOWcD0Eu9Suo/IH/gKz23CQd0jsyoL567j/cOQhCrSkjBnuU8J5UKZcSA2x/WtxFe7z53ZQOXaYlVxbbTc6BuY54YCmIpFrCUMUOLrO5/3nuVkEAA5YlhEYExw5Z189Y8cRxDQWqj2USTpNbXiK/n2AXKHEuy8oiW2gqtspV6DSnBrLWWvUawyqpl1rEVlUloJ5QAaN0arzIK7tXOD0KcGMvcFgqKVtb3cHFpA4trO+E1at9bmLgCG0VURMJKAGFu8GL3+QQ4hAPSOCWU14tyQFS+uA8Y5tJ5OSAIRCzAOWYycgE6PDRt7DosUM70d4kvLm9jaXUH23s99GixJcYCWMTGFoZuQUusZ/06x2bydjgAABAASURBVAh6X9iKIQlEBKA8BLkWwFFICsYp4HMErU6FLK4CSlEFjhU6UFZJzM27gGjdrO12uMV5KC8hXK8ch1j2leOATVEQmDtbQc7N3BPQMsewy+y/oZDqmh9GjJ8meLTOyBhovRw+LOvJYWmVzXGFptiLS1tYXN/FdvhjTkAiAOSliIWIBMJNLs92b5J0R0Ub9laJzsGtYxM/DFo6EcFrmhhU0ggJUa2GKUAY73OaX8PMSl5jRCa44GWt1gLuNsY6RBO9rJhcOv7bw0im62308XLoQ4/7ymbffrGLG1+113cTOQUnSZKDopbNDAOOjhIbFiCnsDhaNbTTIJA1BA71NMJcq45jcy0cnapjtpGizqqiUdcKAzhjSQLw1rWjScocDaqL8io58CpwQGXTo2BNLihzXX/eCGUPKChsKosDRuo3Uvv9Art8S9DOEf77URrcwH0NnvLqKaj6GU/GV0oKeFRBBKDAmsOKFK++ku4QDhzoGXHQuSycQ8E5Flp5eIPnc+x1gGcX1vDMxTW+3t2kFbNHAGsIIhIINzPLDRzcF1URAtwTKQOGCk5Z4A8a0BAgIrDWwlBxMieMlk9iBBA7ORG+iVWLq6Zp2wXFSf0R84zBbrVRh+bROrR+3XPVBS8R4XN4j+OIXRjhg9yD44wIUk0Uo8/311s7XSyvt6mou1jfy7DXl/ArBhT9sKd77uMq3+NqrxsO6y3vl8MBEQlzr/Kh8+J0YjkxXgyU1xCE7zNp+MPKjsfF5S08t7RJ2ob+8VG75+GdgeW86fyB9elcFpRWNSJpH7wTDOfHaJBE4VF5JLEpOLZVsFwhEbxJAIJYn1YgSQX6R1POxszDNPZF+ygsbuAglAFQbljhG3ez31CAwH4IMcl4rYkIwHGF37uNa9BfMnAE5bmJoWN1XJcYXyw79jqWIbtGQQ/hLOhYib+QkseG5fd5Sl3ZauMiDxEXVraxutNHh6cIniUQdIEIxLMK9sewHfUbDTNKHa3fs2btg/oZfcffHDL004CDgXhA2apj51mMvIuQkolJHMEapgGUIMCT3/SObjdyARGBXmGP0fwMi1gTR5xEYyppf4KxmmNI1wSGUS98UnjlZ3/j/zy62fFf2+nL/dMzR2mA5eKBLhAPx1WigLWAh9LhGnRxWW7Q4jP4fIBIMkxULY7PNnH/sTk8ePIIjk7UULEA8S43SbqG9ZIce6eCMa5PhUFpGDZkBDMMA+Xz7ufAazJCEYExBiIUQDGUX0GWA/oKb7sNvsYDFjdyblr7eHZ5b0T7eG7VY2EdtFYBnS5CGQWy3sUAeDSn4DoY+nVxjkhXNWPK+zblgO6dJG5now46vhXywW9oyTESwzNd/wBqew+0hrXx5IV1PHl5M1hj9RtFUI7iJALfpAFU9J6Hd90VtRIRgciIKBqikSNyzkFJgxEBpVpX6/U6JiYmAtWbFcR8A6B961NpZgVC32JabTVfk2BXv59Vy6yCW+Geq3Upcf9WJ5D2X0kDw/hhL3QNWGtguBZyNtJmIxtcBEsbHSys9bG4mWFjn7LOth0rMNYjMgXHozVxqEM2HYSHseXzpTjg4KnHPOdS6BqIjWA4/2IFYhAOD5vk+9L6AM9xw3nq8jqeXdzEpdV9zkeOQiJYgoO0kiBSxCCMKzKCiAKqK423dJUiuga6BWlLHgO2TOJcF+ykI0CTiPIdJwAt7yBeAAFgbiO2Ydg3YX4DEJ1oiAAAgUbzjjfqMhbsyLD1cd/YW8feFgIUcQrH8fikCv2PEgqOz7GMdttzfeoaVZ5oBR6GpYakYWE9wlOj5RqOGGE5fM3T4wagb16u0CqrP6+3sLaNlS1glwdbngHDGhARDNcXC94Tt3KU+8BorBQrjh+gGEPFMuYjiSPExHUiQh4JcypDld/qZ3B0ayjILoQzAigw1EMZ90cpvFQKb6rTzQXNxsThzZqGnhd7PvqTn4nX2+bdua3+/v2+m9jZbcOIpak4ZWf9kMAOae9ZkU62HzWjm7J+buApDC7vIeIJp1mNcXSmiTNHp3F6dhJTjRpfvQE5BSQrPNQK5uzI1XoOE+s3JHCBggMdEsqr5MANOcA1A6XrE1VUdaMRaguhVKo8C2Xae0OLFDeltsfqZh/PXFrH555bxqeeXsRnnl3FZ55ZxSeeWsHvfH4Rn/j8Ki5e3sbqahdcEsgdwD2SiogukYyIDNcGG9O2uCLZjeGCp6e8bxsO3HxORASWFqooSegK9I8YdneBlZU2Li1uYWF1D6vb/eFPHmWO801p4uZndcP2OcM+kBOoWgRYH3gJmwyvNbmZqWzoRp1p5UzT34ZttVrh1wlqtRoBbALDfEyijDlovoIyBW3DAlFioGUUxFaZX39SS/ddEWFzosVCH7QdDYgM49SvJCLMxw4RCDgp4Ni5Puvv8lXE6k6GS2ttPH9lG1fWutjvcRxsN0kipLQ+qBWGWUf1a22gf+iy2qGnfN6UA865gwOMCOfBGhhFTQLoH1Wp1X9to43Ly+sEsqvQT1gW17sEsQV6PiLwYkbOV7Bc0QUc+a/QFLA2hmBMrJR727Aj3KhoUAJBL2cdEAvhGwAKEkySqkCxMHU7yztEBLLaDsIlIjBs1bLfSrgNLhGh/CrpaIbj1/WWM76w7H+cwCU1IIyNY2GcpiuvlBTQjtfG4eEoO4V4Jea6UDKQkFx4ix5Biv728tp2B1dolb20sIK19T56fYS1quvj/2bvT7osSbI8P+x/RVTfezb4GGNGRlZmVmV3o7sB8JAgDw93wAJY8JBL9pqHC3DPL1DsJb8CVlyTK265ARbkAc7B0CC7uiqHCI/w0dzmeXiDiuD3l2fP3DzCc66qTI8wdb0qg4pcEbmTXBFRez4a97ITJuh1XbXVxzxo2X5LvtcP08gDSH4YyDAXHDXAgiU9chImo9nQdF34WzSnrhdKriekzOGqrOPDUGM6nY8X87J5nh9n563gGuUq+e7wb//N3z44OJ//Jy+2D394xba6J+zNexsa/AsFNDgEoh1mFyHpFZZC3AbayuqGRn3SJk7so82xPnqwpo8eTvRgPbTeiZIFns+1sPFHcOzI+idDKoOzYTXO8MNgSbBkIFBO3sEdBf4wCiCVliHkqWLbvZqezqSj06rX26f66sWB/u5Xr/Vvf/5Kf4Pz+suv9vV3Tw/1//vVjv6Hv93Sv/m7F/r5L1/pq6evtbd7qjPqoRJWBEunrMTLflUCA0G7qyzLhpa8e/yJKGA+FHhR3tm+DW0wySc8i4SoeKf+4Eh69fJMz57v6zmO7CG7MOcLJse0pkgjYa4UTH4ZOxYWKhVPY8DSNlZkzWUS+QGo1Ju2U0oaj8eyE+ud2M3NTfU9k6GkxULCdyC2vN03xwaqu/cRoa7r5O9ovUNrZza7bgrRJC3VBrq+XEeiF/g8oSxfhc0GT+oMWYETMwAX82BBdyn/dfxX7AbuHJ5qZg8rD+roWkS4Ks5TvQ5b0B7Xr1r87vHrKJDgTwYQMPgPSzTAnMu52uJ4207s1o6evtzDmT3QLgJ3Oqvsp46URxuKTH12FhvvkDu4LSF3gdOa1COPGXDYEdJOraqUq5oiDzMV5lqBI8Fry0vKI5mxQ+TmwA6BbNOpAam2zFl2zfFQywEnndWf7iqtb4wJGlTRFzpYgMq42o4sjvgi4cwirLUby4A3pcqYA7jd88rAKvjUgDfgsLOeoJh1OWgjoEseQftuTcpr8udmr/eO0I/XerG1q+PTmTyPmJWoI0gk061FeNx2YAvp9/6u7x4BYsa41SjJZqx6Hn2flXMoovJuCavaBVqv4qswgbtLyC+RiNB8Ptf5+fn4ajrdnKbLvCrnMPnx2+Dl5eXPurUH/5va9ff2j49l5xSvkw7FdVWjAZrRLLJArJi0MFcpNe573VubsPs60Qf3xoQJJ1biRETjTuoRqmTut6GrXRFBeI3JgwfIuLvvKHCLAki7DLeyfo8oazDkWLJD4L9IPcYx2T280ldbp+zGHuhLdqK+eHmgr3Banu+d6hUTywt/G+Vv1V4d6Rcv9vXk9bFe7J23byRPLiU7w3Y6rMyYMVmKDZUJRtcKax0x/B5d/S1F715/mwK/TS7gChO+DNeVh+uwMlE7ah7ascCG6vRMeg3/v94+0dO9M20dXar9xTKTfe5GSl12FVhOu1QEuyKigZpdS8v3PD0xiol3UQZZDnLOstM6XltTc0Sv/3grcRxXwWX5pBoTQQLyNU4RikkBCLX27cCubW5ozfWxt5X2bUGNwyCuiGi9EVetwTMp6LLBp2fLSacH30hzZXabZ8j3kZ5zfvp6/0xHlzOc2aRFSbyVXEeMxfhBo9sA8rdu5qS30u974ttj/XbOrx9jVU5FHbvgzO+Nl+bzFUJoO7J/NtdLbI7/iHBr70R7GKczjJTpHl2vbjxS4CCYhUPB8y2CrwEkNaFgkRQR4I0lT7A9LmsQpQaF5jiuszzWAifPfxBVmadBSvnEwgmEenNFxJsE9c3vWxl/kmhFT7/dD/rZdDpBhio7jw0gcs12ajsV6LdIPX1OUIGAe4XHTjDJdpsfzvdmnP0ex+2n5FFWBsfVQto/nrU/ijSPDk+v5D/Kmw6CflJFqZKgI7dl3yCLyPLR2nifH43MHsBSqLAjyBpx09vZiIlSlmwa+5Q0SoG9cBn44kkSmYRKkgtSL0CYG0eKjMP0Nu1hpOas5s8up/lyOl/rrkpHpZs73cR+TeSv/x9/M9p8+MP/1c7B5Y+wXxqP11TYbagIkI+VOmV1NA6/wAC3LCxdVaWDNtLYaVnHRtHp0cY9ffr4kX740T19/CDjxLq8WF0KnFKiTLj3rPgTyynHA9xSqKwgKAvo7rqjgKoSkmEQcRPENmIFThvqgnJkdk3aiVA2st8UDeVKaSRFL11glLZPFjimZ/rly2N9yfHxq4OZDi6qThehM/Ccs+V6gUJd4K0eohBfH830q/2pfoEz+4RjZh83gcZ6h1JjzTguRiXoZ0WChbaEKhNCM5BBrwHdXX8wBSo13wLoWRtU6FwAh4YlrVdlqdbuBC8EZ5xfJA3YtpIW6tvuQVbniQ+GHhxLr/ZmerpzoV/hyP6KnbGXF3OdXCE/yFXuQglDHREaiiQErML1sP3CplUya3UrauV4IiMBkJdC3WSs9fv3tPnogSabG8rjkdK4V82i6LJcwTFJJPsIdfQ5kUb8yVneifZ7/14jeMY4soETLMZhO7xg0vB7l3RfUgEt0KUeOU3KBaArsry2fMk7J1fzK53Pp+jAGY77qV4fnrEreKVDTh+mU1F8oVRxd4PKjMPDhVyagcNxcuUrqUKNqiDRJnPC9/2uDKCsgIEt5Y4cHFNFaeNlmnRUiexc1cYvrgLjEi97Zr8J4SiL8tIUf/ToSnp5tNAvXxzpF9ihZ9igVyyuz2eUafwaNIaemR3C1mZOSoG8QPDMDvqoZI2QueTJt7LrShslzbWgTwvqDZSTJlJ3X7MOFBU4AAAQAElEQVS1h5quPdJ0ck9zjt8XGMMhktzpxMI7tKDPC+yWO1/U2pO5GZQhdFn96S7LUlZVoG+BVhR6KvoXNeGXhDJjMB3SMCgiVNGJYbSmqx7IYxXoptrJl0VYwXjNv1QlcIrd3IV6lTQGevmKKOqgZ4WuV9D7bJbk75h3jud6zWJj/3yms9lCU3TJPlJSKA1SXghMarIgTj/ezEdSxBvQe3QhZjK0LttYGaC/TdMM+RTjGkFezJI2sGmjnOFJVUTI5F1gOwJaJ/ulpYeDnWwn50LW2sQZytQR1xW7CdPo81U/GS/SIpN1c6eb2K+J/O0vtz+6GvJ/PFrffGQ7PMeoJQxWBxcs6OKyALhxorICiMtpw0D5TMX18VgfPnygzz56rI8/uK9761k93MUn0LwIVaYSBEgKWQiXEGQaCO7uOwr8jhS4USzKr6S9WjGqmpJYLpnX5W8NET1W0IOO/YddR9O2sn76+kBeXfv7Jzu3hd22bjyRV/OGbjRR7wUdk8rJtGqH46Tnu6fyR/8v9g61e7yQvyVc4BzUW4Z+2W6hD+7HEkSf6Obd/Q9GAXP41yCH9pYD5jqsjrA7lMX4hk0OghM4CANZp8jG1jbH6+y+f4VsvMKJ3WcRc85pU8Fm6bdcEaGUEiWNWCo0arCD6TY6jirXcDz9P3Wtra+rn4zVjXolnGOaR3LVrohosuNEVNFftQvz2sLEtkfPjtp4bSL/koGh6zoF+RGxxOMZppUWuEBC3HJJ0G7mFF4MDbfz7bjYsZkr49AO7dTBv126fXCho9OBY9SiiGiTDQE4qb5Eq1tNyZf77NDQ2nHkOwimmYdV/MiC94JGS7rAeg0IVcWR8S5qF8x4EM60usKJPfauPwumFzsnLJqO2ZE9azT3X8ovcLgidcquY26CQ+1K7Smct4gM75bpiCo7CQZR3v2pvK92VnHiarem0q1rMZpoYEd2yJ0KuGtco2NWTirILTVx3pa5kt/XVm7Zzir/TxH6ZINhvmkaGshwnePTgubo0tUaDAz6KfeMd6ICDYboVEU+o/Tmmxivq1bsQAOPk/dVWaqhykvTJKCNoihS5mQi64LNt6PzefsMZ2v/FJ5d4MzOeecKIfti4WaKrq+kYmG4Tq10+Dr53gSmh8EdvtHpVQaZJao8btxF/L3QKIVSSvJVmvyaIAaIA32db3C0QN/ibIhjWyT4imUKMPaXw2iJxIWBtxKk37r/+r/8L7uD8/P/OYL/H4zHa72NYgdH3Cl0UYtKcdC2Roi2u8Jw94vGxYqwAjkVba6P9NGje/rBJ4/14QcPtT5Zw+iF/D+W2Jld8TQiGLihYbt73FHg96aAFSqua1kMq41OwZW14qAcViTmd41GI9U81snlwJHxqV683tXTl6/16vW2Dg6PdXZ5gVmrrZyPbMddrzEGfxNnYwP5dboguOfnF9rdP9KLrT09fbWv51sH2uPY+XIhBeUThlMYPEnyhYgj42qgu+sfkAJJgfEL7NQN0NpKNkTEBpMsmSee9DoiWSECsQ4RaxTtnEzZpd/Tr55t6dmrbe0dHujq4lyV3XmmI2UXNpJbsGrvJiuFZCDD9rKIThFPXafJ+lr7ndjVd7GWtZyTfFl+Hb4LIgIbWm+ApPBjNR737fOEe/futXBtbU223eJy2wai7XY/TANPGCtw2uACEVADqBDjAoF+vXuiJ8930ZMDdmfPdTVPqqlX7pM8P1n3PEyDdyAVxiL0iL6SWI56meeyy9j7+fTQzKUVqPGUFMSrgi5mCIUKwxuuIWCo588eYnV5pCGNdVk6nB7p4HTRFtJfvdjRk2cv9Lz9AdG+TrEvnm+zF9T9WA4jdTQHzTnaSQDoteRfAWdpcbrB7h/9wfYFL5MzcNx8rF5xXssIXCyYMnN6oj8RoYgwqgYRb+It4z19REQbl8eoJphJGac99SMV0iVlQuika4BHKBX3tbRGlZ1ck29FAtOSbAVVChH/ZN3R6ZVebB/pq+cHerl9walF0az2ikx7veSyxhhBXBmcWRIJLS83u4x9d54RIURLiJhsgzKRiGi0vW2H9Guu22UchxMuiUvZQXlHl/BWYpn15vmL/+rk42794f92Ht2P/H1CgulrTP4u4Q9vRYccr8nscSwpVaMECD0xjPoqNgjaDuyDB2M9uL+uB/ekEYZPKNjquxN3UlxGaSB6d99R4LdQwEYAWWsGyPF3FCfbOxNSkZ1On/tavjzh57E0kPA3Tp48vnrxWi+3dnR0cs4irTTFiwgUMbW4ldCQUkIxu5Y3YjKqtH81m+vg5FLP2bH7gon++f6xjvyxW5bEnJNyVlVcK3ARaBuI/lHi7v57p8DvSNgi+CI4KJknORGHv/7DLuYl7Z9UvTw4l3fI/D/5HHB0eMVubHBsmJh5mMP0u1wr+7YqaznyTqx3Tyfsxvq/nV1jgdSzG5uw0XSLRb6fyxoRsYzwpFmey9t4DcsUY6lq4xhzAuY/Fnvw8GFzkt1OYlyljdZlQpFxtkSdIDeIfOtO6liEZaBG3/4ie2f/XM+29tvPje0cXur4quqKbhboJl+076PcDn1D2FlIOHMJ+FIyLFPfjafJ1gCmLGXBqayiAJZjLASQRaVt/RfsicSukPo+a0a5k3lo92jO7uuxnrza1RPs0Cscor2jU13MBmxRUup6BTvrgmeGiKCmmG8NZUln+Dgk4cheA7xustGIHiqRVFIv9esqo0kDgdeyGBH0EllgHC3yZ/X4YzuToFVSZfw1sgQEMh04srXvZfCpA5xBZKtgVKPnkiJFy4t82Y3ykkTgU6N9wNM2v0Q0Xr3aP9OTl4d6vn3OZsachV4wx0ii2cqG3qCBNgQv1MJvkvubaWq+9zekkSEl+EAkItqYmmy22O/2iGj1ULOURrOrlljVTKvIu0Js+L+8Uve/vpgtRtPpFGPP5J6DMFQjKXJHaEYbEpwhXeDYIlFG6lNoY5z1YL3DeU16sNnh0EprvXgnBpe0uiKCtG5AXN9FpjKsu/vvkQKWPMO7UGK6kMOqjBwirq2IndlCzJsYrKN0MZe29jA+z3b19MWudg9P5NV1h5HrMfaJycN1BjwbNEg2cgucVoMV0atMwxBZp1cLPd871pfeld091/7pXFPa8iRfgwi36xgH9kzFHSHv7v4jKGC63gLz6A28eZGYhxqoNpmwbIi4ZaAyGVWOEpNtUOo0wKxTHLTdo4WesQP5HF5uscN+iLBcLArv1Sa63rbQdcD9ps3lO3FVDFiE+0BLxJsc0RZuoywz3nn1H2atb2xoPJkoszsW4KR5JrlKOyAGz+171c5bebQRgU2m+Op0y87JOo6xfwHBO7PelXWe+zTQB7cREW1CLSBzmurElrfLGZInn9xJ0aEX0sn5Aqdrqu3DK20dTnXAcao/o0E9BFroMigTSXUhcQKypLOg9BL0nboqsjRcgwcGr01Eg5NAcRbTHFIjy5hUmOOcKfm3gCGfdk+F3TjHiT3SV68O9HLnRPssis9nRSVGSjibgeOFCLXPEvxpgmWp8ccnnrRn2SZodC5RWug0bhNx+EwvI40kdnUrsBjhzPaT9o5uttv4HFmFEfTTGe8xWJdNA6guIeSViaAGC42UpQyMJxrQu5rRe8ZbXQYwPbOqTDlpIUFT01W+SgjGkBVizamRHymYSwbtcXrzYu+Sxe8VOjLo9FI4s0KXBbYFMgBg/FEReZfd6Gr187sLHt8S3gw0IhQRv3XQEcsyETehOZgWHQS/VTvdir8V/T/93/5f987L6D/dP53+k6t5jczE3upi8L0CyakXNl3wvNVbdjGYnKsqM3SH4ky6hCMrHNisxw9GeogjuzYSbyQbZAtLROiblwf9zby79B0F3k0By4/hzVunkiyRRQV5rQiUJ+ScszJHcxZAy+75lbRzIHbbztkNOWPyuNLFtKgg24G8575rDocxryYO43Lc4HY6HI/MJONJgpNXHTIz7R4z0R9dafdkpsMz6XwGBgp3TEgdR8ldSrICWAcMurv+USlgh8IQyEbHLglmSpaPgC9FiQlJTEhX7Doeyd9Lvzo41f7ZrP0xYPHWSuqV4XmX8u/U74IsNrm5DiNCPTtB/i7WTqZ3ZLvxSMI2257yusXdp1UDLe86YVzX0TYZJOqt3lsu7ehEuI0sO7De6XUbI3Z7Ax1wXfepObToBo056wYsk95pSqIU71enbAOnbPhW0Ce0xyJti92n1+zKOu7da+9VdV1WbwBbpr4a8IwlVPIL8YAWBs8BZL3Ht0dkWA7BtHPM4zK04TMfes5MXSjD98BmLCCWFwA7x0v78+XLA329dcii+kQHENN2aFE7yo+UcDwVcANeLE8wccsiMCHLsLWDoyUuH4GbvnCOpkOFegNQOTkSEKM1dmLXtOA4apE61ZAsTwaqt7jD7wq0cSG3Hg/Ukh3ICj2Usuy8Vk6Y7dgXaKPIECM1nYqAMK4kKNloW1pq9TDNDTmSrKeVulcw9ZRTuPatLDvsr/Yv5FOL/dMBZ7aoUqEfhQI5MHrDCt93NTT9EVstoRLe0pXfkQAR8RZ5Khz6nR3Zq1j79OB0+JenV2XtkuONnLNGYxQLpqIeMCWxoqjyZSWNWDbG3CAWHMpRNYFhHzzY0MePl3B/o1NPMRaRauWUpAYE3MvBErm+r1Fep+6COwr8egpYEg3xjSI2/J7c/S73Wf04JO4TjMvL7Ut98XxPL3fPdHxRNB06zaNXTT2TB2EJRSxB11dSINsYL0LHDTlIhyeFXguNcXhSc4pfbB/q6da5dg+K/LuQFvUOrykzkSVV4WXr7vpjKQAdTcsGb3AxZ7Sjv1X45s3tWJV5YUgpNAfVGVvou6czFjcn+urlPvw71Ou9U51OZyrwOLqxInVSyku4RhfUNVwnbww201fLighFBO1ldUyeE3ZL/TmB/wvatY115b6TnYpSqgbjCrXyngh063IZg7NAd13GqWtgHGpAOkmBUzkej9u3sv5Zr/aJQdepSGxElNbm7TYiaJh3fno83pQISjseEQocoCGyzli1vT44Zwdxrzn7+8fz9hf3GbKMchK3sijPWED3jts9AIz4HW/fl6wSUCdQ5Vsdzox5BWWYQoVBGb0fjTpFL2yEdHhZ5F9EefL8pNmgJ6/29Xr/XCcXA06PZBonFr41oGLKyimBR8h0bXRNtLtq8mansGVQrgQytIRCPR+dl36kOlk6saUbacidFjVpaFhbxW89bsvFt15+O+PPKsc6chuKkiAL8p5UPeYghBmNDtBD6IQ6dDuPeJsZSwJ8Vz+AIuH7SIQGaCeuMKyKwKeKAszVsYGx0IvXx/ryKfPL1oGO2GH3DmxCzztkgaLUfHPb93mTuovdpsDvIocrbt2uZyMcR+fpr66i++FVyen0cqbpdKqM8sB+FVaYrhBhhpuxUkS4HrAMO8RljCP70eNNffRoQx/en2hzLZQsDMsqSim0utzZJaxy7sI7CvyhFLBlsZA5ctGgUQAAEABJREFUxPQ0K4GsIe0DKP07f6/ZZfv65baecpS3za6S/+p0kTDwypipaBPBnBWXZX0pl7XJveMR0eTd7wzXqzLlzESFE7zAgh6y3eL/8eXFq10c2ROdX0gs2IVa0AMp6FPh6FV31x9BgSV/BceWSFbpZepdT/Pvdn6Fx87zL6dYLg7OB44EL+XPCZ6yXfZq90j7x2e6ms5btZQQImahBbPiHGGqIt3efPuBGGAPkRszHVsXTHKZHTnvjNp53djc1GhtwuJqpIStNAb/TFbBmbWJLX448xoQu4bvOtkC991QqOOwZV4/EDHkVPLk6U8X/CsGY5zajqPUiKBUQg4dBiHxsD1P5C/vgK7+DtjgjYkukjom/JR7Tenb0fkUJ3ZfXrDt4NSeXdV2XM6rpivFEb25fjt33pR9P2IBZz0jmm7Rumzq2TdfLqBwYNmxMe2SX1AMkdHJlfT6cKpnrw/1lMXus+0jbbO7fYwAXhXwQd/EgqHDqTINK3Q0b80HNxLwxScKpS7kHVghWxWICPjoEm4sNYd56EZaAEM/VnNmHYK/4mwNojx1XON7AdV08UgdQmeYMmCvB+y2nftquhAXC9aihJNfoW/IREXdZTtj3pJDXGSDZ6F2+Zch7KB245HE4vF8tmA39lxPnu/o2daR9phjrmbgA68rwFJ0xLHvNkSEuBvcHmnFOBlu570rvirj8A0M9Ztl0zcznP6//D//68n2yfm/nA7dJxfTRSQUISLk3a2MMbZBczxZEFRRq0GOu64bE5ODubSxPtLmOOvTDx7o8cMNbYx7pRg0LBZ+3YqlFNR9AzSju+uOAr+VAtcFLC8+LkIMFdd5zfijKBHkABnjVFJiB0Ly0eiRf05p70TPd0701YsdnbC7VGKkzLHbxr37srzPFnNFxI3jEJGVlFsLTcaJRQTGbFDFQw3SvZ2U0UjCIb6iob2jU3Z7j/WKycp/JOQdv5ooeH3fil7nvB2A/u2Mu9S3KBARigBs2poz93YRXvF+mYdIYKuI56SK3Sm8zDhmGCDhQ+j10VTPOQ78evdCz/fOcDYudXx+KctCigqeKts/Q42efGHHCo/a5MRyYaAFCfwOnU6J9mg8IjTxLxQ8fCAf9fcc9Y/9BwMIgk1z5b3Lup7B8YhwFPxqEBH0I27yIqKlI6Ll+RGB3JKkZ6qEdj4tm2vsAm8+uC87z85f6UlWKAKoYsfPkAhdW+rZWqwsuGqZKxHvR1kdUBjPycUlJw+X7CyeavvgREenU11MpSFE2bEajWWkAr+gFe8G3VymzU3iPYw0GsLnhUKIXhtBMNxKImmAdtCP3becQxFJVzPJvze6dbDQ19ier1+f6OsXezrAIPk/OrhaIEfRKeHEWn4iAotDXbyeACyDOUmBFBsScrWAvoaqJIo0qIU6KSthz4qd4X6kYTzWYgSAc6gZWQpwZ6km3b4iqAvczvtzjpsHhps+eqMMiCpsM/CNsRTT6RoGKFkjqeZO6kaKfkJ8pEXqVJyPs+8/cq/FeHRzRSxpVEuAKWvwKnhYKHdVI/ydPGK3Gx/o6OxS/gnHnb1zNjMusCWlLfRoVrBO9oVA1eIOUSn4opvL6ZvEn2nE/X5X11Z9Lwil44aIJd1W5X9f/Y9o9WvKuXQLlGyFiDAB37qnu90D9es/44j1XuQuuGRYFXYHDK7ofIc36VpkJcupaI2j3Ef31vTw3lj3cWonfVKXAmZVQHfXHQX+aAogbg1HhGTQ9WV5NKSEscYwLYrEJqn2jsWke6btw4tmZE6vFrpkpTzDKBWFbOgquK7RtCCqmlHU7cuZpBMWKSKaMaIl+bLyzjBuPn7dPzxrK/Odw3NW5XOxudccINfLOeMwuMYbsMIbnLMKHb+Dd1Fgyah6zbCIEPdbBbGjzdZUeDgw6VfKViVFykq5k+XCn33sn8/1iqPdJy8P9MWLfb3YPdUxO45DdOBc4rUjISYoMflX8hO7OQnZMi9XEBGqcd0FbF1RZXefxpGTfjySHVg7lJO1NY1GI+QNX4LXtQGP66p/SBARra+uu8S3xB05yU7zGm16Z9btZnZlEztH4fkACORfSqqE1htxpVp4FgV7ex47b9GDQp7od21wejHXwckUfTpnIXCOfl2xMJSuwCloVGOpFe5PCokuynFxRZBB+N7esItb8jAYpodjB5+dGhVv1gyDvIDI7PRNF9LhedWrvSt9xZHz0+1TvWDR5JOb08up5ouKnCRwZUWEErRLyIx8RVFAbVN9GQq7UXgDQNQhEm8rkkZ9O6nU9Tex0Y1VR2MNDXoNOctg+YwqeGk8+l5fFVorsvCONKROQzaMNMc+mK7OjwjobRCyC+HkMHgubzgGv0JQX0JXos5ZxhTN0Z8TVnb76Id34LcPLrTHYvnsqsDrotyFQA1OqnE7biDa7tvxlvFn+Fjp8q/rWkS0Vw5sVwzOiAjdyLd++xWxxEP9OizKUNIC4X9Tb0n7N2mIWmP78PzzovFPpNRnVpMpu0Dxuxvw0UlUKSvIA2Cd2/KqPeeqtXGH8zrW4wcberC5rntribwk0CmYXbwDUcJ47+COAn8cBSx3K1hhirBwARbeTs1hwafUi9en8h9VvNy7aEbl4nLQfLBsU7Yu1SEiMEpV/vZbty7L/CrZjvSYPlZphxHBGl4YPck/T3c5nWn3+EJbbMM82z7mKPFIu0cX8g+fJ5fNy/Zc1wbB4Pgd/O4UWNIsqLCE1KbzStqTjeDhEszaKspA90pgGCS1/9CCyeU5/Hny4kBfPNtjl2xfe8eXyEXC2GblnNWljExQgRtjyhP84HLEaSQIaagNnDb4XUSoY9d3xO6rnVh/E+tdUR/zd+xsuv+2o4nCK8jUcTyHWpuO8/qt2/03vJV5K+H2Ddh8xiD14yS36V8yWGNnduXQppQUEdjw2sDOvu2y6xpd2CGFpmJkkEA+Qg3iTvvVFCKesJ39GuV6vnUg/0zZDrQ7n4UGKuQ+jAbcLaC+Q6jl7LTE5Jz3FZjKWtcrT0OzGVlKXVbKmfFm2Yk9Ol3oBTL2y6e7+sVX2/qCBdOL3WOdT+ea2f6YVqm/4UWpCw3sgptCgUPUQtqwDfICwzJDklm3QmfJTleJUAFPzSMpT1S6iWC61I9VyFukpBKupWajjGuZep+fic4bCLg9JgNOhgymk0HfvGLpB0VQ1zTjFK32vWq/pqHroWmvRWQpekEt5BfuWllJVULTsaAXFZr7PdlNVzPvVFGKMuPtAG+rjlgkv2Rh/HTrWP6FnOOzKSeDVblLQkRclZ108BNr6Ah93447/T7B7b7fjpt2Bo8lIhz8XkBdbhzZy1G5XREu3k5K/qzgbFb+g240+auuG3U24CwcWqEBJpl5Tlg4UAuiqTEZ7PKqHRnAYe3kzwru31snPtI6BnuCM2Gblum8y4KKunf3d5sC//Cjuy1Hq3hEKCJUg5V2SDYRbLyyI3qmZ1uHevbqULuHV+wcDUwAXSsbGPkICrvL3nUjtHJYzg0JJBHRytbgJbed2QWTzEALlmkbMOuAIWh7UUIX89r+wvvZ7klzoLdxas+vaBd8NCllEHF7F9dAVDTjAL1qwd3jd6SA6RYRrXTVGzvHtAKHkAMYGh2vKeKfi/IOvX9Z4mt48wVO7Nc4Yq/3T3XAEbmdj+CIN+VeOXfKzDgRyBRCZj4ZwPTWHQFicgqtLUFKXafx2kQb9+/p/oMHWr+32dK573ipNoFZdgxU/YNuN7uC2wiM02BK+H3CkI/cl40NtT/8Wh9rxM6s53IkUgOyrIRABnpDiPg2dJCNEIFdeW2k3PmUOnX9RFdD0j4LtBe7R3q2cyg7tWfTim5JoFK7qBtM8Hb07Awbt6G9e48ftg0WNZuM4t2ZFOqgaRp1OJIZR1Xof8HBP9NXyNiTF3t6tn3YFko+DVqUpIRQdnmkfC1jJkfjGzRDQpz8FtQwV5IKxmiAwW66ObPdSMJx1QgnlrB2YzXHNiVwJBkvEZkPtlN29pz+voLpEYI20N608u51GeHMItemm+k8QGOVUKACodVVVDL2IMKvwJCX77EPULnRl4fqaKQz5oAtdmO/3j7Ri93zZl+uFtQHVep4cNueUNVVGpD1nbhNXw/E4rdaNDvtfI/Z8d8GLvsWlDJ04wFuvKkJB98kHPNnBUXdv0yp+7AOizTOSdwQd8nCaqa6oLlKeLsBK13HKmOy1mlzo9fmzecEFETZXCVqIhEymvJWV8i+u+8o8HtSADvSalRkyXbfYYTlKzcZE+KGHdHZpbR7cK5nr9k1Ymdk53iqs5mQ66yElhkURcFkmyRXQ5xB2mKrHIe85LYT22Q4EoYsyXpgRzZUmr4YX2ClZkxUR5fsxnhFvnPM7uyFjtkFnhWQgI6miajVbzhI0X36ReTu/u0UqBQxEHzrhp8L+FkwNJYN09U8W1DwfComlIX8TewTdun927+v9890ejnTgI2sFDQ/amQJqGYU4DzzOWlAMgDyhPMSEfAs5Liur4jAnxg35/XBw4fNmbVTGxl5Ccl9ui56Eyxt5DJZf924lq/f+bRY3YZE/4yHU25kTPJR99omjiyO9b179zQad/S7Mua5FhRyk+6fPGYlFcu36CxgPHbYagklZDvnnmJj+Vj8EGXyf835fO8UR/aSne6iGcggvUQo0St4Yf2IMD5yvMIAr97Ty6NomzOML8HMyvgyzg2bexoQmwvGt3da5F9FefLiSF+9OtKr3TMdnc44lSmqgRRVhxAAGRIQEUrwzHgMvGk3TchQaNQ8GSqUBJo8UqI5sXmkoR8tv4XFESveXQw6gqMs5l0vxg3UlNANOKD3/VrS49uj8DgbIHdIsb4FELO9JxRC2gLoPrArW1gACPppNFZJPcgTpAp2sZPytbxCegle1YYkVFtHkgKeBy+7nNUWqznpbJhr++RSL7AvL5mD9k4H+acf56hEY6qWl3lpHVumpNvxVd77FEYEJDKIUErQ1xAR8uXxOvxNEPGmrMsDFY0pJbUZ9KZquokR+eu/runFzu7n59PyV9PpfJJB0qWijndCIEDAkxi4A87DvvYG5BjCQQVlzhTe2JzoHrC+1mvcdwgRxWAar4mIQYFASzzwnNjdfUeBP44CVnrLIVL1Rr6QOe9WXODE7h2d48gea58j0IOTqU6viubsJMmTR6Ugk1ApC2R4gQEZZPl2j25CdMG2ynlYNPknb5wuKasyWUSgDXQimOl99JcjKZjRFjFqvyN7cL6QnWcfWbt9/+EHKtTQBepgBTc47kxQObiD34MCptkbGTB1sVhkRg55LlcI3kpTFjAnp5d6vX/MEe++nrw+kr+PPbmcw8uk8XisCQ5BZjKyzbLTsADdAgQRoUAosiqTGplatmHbt4LWh5TUsTNnp3H1OcHa9c9sFYndzwoQub4jjHcJ11m/c8AQ27gc3q4UEcoZOQzaG6oKE7bT6+vrav9Rwv37GrMr242yVjI9MK6iJDtGFRmuxHkJ/gY8crwAABAASURBVLgBp8FM0AuU6FHoYrbQMTK+f3yFnF9q//RKJxeSdc+088legia6voy30NZ18r0KTOcV2HHpqpgjq3rkrPk9vTQt0tGV9HTnSF+9BHBiX++f6xQaTQdoCW3FYiByUkqpjd9yUxA4h4aW+Y1HhR+lRst1kBSKAHKSur7tAA6jUfsudkHeULNqCekaMn0NbFTUQj0SDdP384Ea39h5qKEaSTV1Kj0MxImNbqLkxVqkRqC4RS7T3k7sEEspdl1VeFk65ZKgbWBzon0ne8UkdDSb6YDF3h5CscvpxfHpXOfMS6ybZVnK2JoI5II2nF5Ba/g9ezCMmx5HLMeEWMuy7RcR0OYanP5NEBE3ryPCdK1RYzGcj8vNCyIJeHP/5L8aHZ1c/dP5ovzVYrEY9X1GQaUcVXFTyrEkG3OymyBUuDoMc5W6kOvcv7+phw/v6x7HaCOUKlF3MZcM6A8CkwEy7+4/Bwq8131Atlv/a22BEpOC85i3NZ0POjqe6xWOyvMXr/V694DJ9ko+1lnUEbZ9jByHfNQpFcU1+MjNcQTa83uDJfa3n27StUAgpVi+LLXpRETQF+Q8jTVlMmFTVnaUdnCkt3b3tb3PrtW5NEMvxNWztdNx9EtUVvpaJVDo7vrNFDDZryn/rYKmX4amzBE4dGqO4ynO1f7+hV682tHXz7f05cv9tlNi3swRmj71WutGGne9+gT/YATZWsDDgp3jhtWhJNzaCvPaAqiAewkRoa7r2n9EsLm5KTuMBjuPfd8hE3rrighwxVJm4Lmur5VtXYXX2TdBIWYgeOcdAU5gAKfB/TbQmJibNZlMtL4x0ebmujY21jRam6jD8RYE9Xe1A4bazqwiqwoLvgodhxZSlpi45XQkDcwU00E6vmD36eBUL7ah69ahjk7mbHJU9aOApowfelZg2em0DN7TZ9uMWyzUIwN9kzPoUNROf7YOLvV060j+lOCrrQO92jvT4elCU5xYy5GH7Dk0I5yRoQN0L1C6QEmDaeSJ3w7SbXDdCs2dZ/rn3KtL0JVQo051NJEdsQE7uIhOBd6YRxnnKle9kTM88IITJhW915dlECjBSIA3Y/G4CuP99UANNZpcV7K8l5RVOkOnmjtl6JqgY1ZWRL4uaVtSodwSBnimGswTmfayVDsgOUtDkhbIxoBd8f8K6D/8erV9pJevD7W9faIzdufN576XMBvNqS0FRum7cVmOOejRlBOwq6srzXDoiyc4hhfxFsPI+fV3RECfTqPRqOS+n+aN0XC7dLqdmI4+WJup/8ms5k9OL6/ybEbrt4Q9UIqAmRHLDlgRV/UrjHSnxzi/9zZGenR/TQ8JJ7RgYfFgFgszPqSUdY1iVf0u/N5ToNo8vwW/C0kQL+ogUuh+W3AFtcj05H3FpPGKoxx/m/QVk8rW4YXOpgMuiOWP9mJADqmYDFSMXpFGCvUgEXgLYZENvg1SM5bg9htXCd6K1bbl3lEDaoABS4qIG1BN7FpVdq0G7bNN9ZJdmhe7x9o+nDGxSbSOkqpBNhJ2hoPJERSk/JbgG7fbx1R+I/e7kvSYK/S/BpJtvNehR+m0Q8OSTtCR94MZQE3nSyFfKfGOiHfBD5g4fPztXdgnW8faPb7U2dVC80WowCfz0oa27c5jtDI4ArxReYBD17hX5SJCEUEuQEM9M9IIJ3HTR/cPH2gDZ3a8vqZuJCXmN11frm9wkurg0FugP+AyPoOrrnB6LE7fBr9LTK551Gvj3qYm9za0xi6t01KR6xg8bnEFNp/eK1oo3bQBTbzowwdTSp18VHp8NWdH9kIvmaSfbe3rmC2nOXqYGTs+G9jU8C9xFLG90sAvGusceQfc5rdfmxsGx//h4NstMOTr5giYG5nK1OH45D5pgLCnV1VbB1d68upYP3+6rWe7Z3p1cCF/enE5x/YUKSKUFMqEstOyAkkBjVNKjZ4pQTS9+3LP3N6iG2vOMbj/sKs6xPGqeSQ7sq4ZEQ4UEQ2ciAhonhz93kO18FZoAVgmbeMlLCvO64DQNvpmaOw4fCm8KwhBQk+Eja7Au4jYcA3LNwlcCV7Cfh2enGsLmfAf/z7fxZFlh2OgUdCLImC1j+SKCAopqYKk4iQT/BneQZ8MDIHY8nYaj74lKi+mrPevcCUvsLP+z7Vmi6HZkIhWknJJSGQDEqKKA4ZOPrph3bdO9JwcTfp+sTbOV93i1ERaluOZgJv7+f7FxtEsfbp9ejnxKkLsEqVU1IxVZXIfehW2zkvNqmnRwA0MdlBBm7FUky7pwTjrw7Wsj9aTPljPyuIlrdQc7GxIQyVRJIquxkvG3f39pICFoSqpIAtvQ2pKfE0VZN4lkWsZKgkLOIcATcktSwlVSBS3wTjimHjraKovds71t8+P9YutM22dFl0hx955WhtV5bhUiRmObQUyUop817FEmcQORtCGYinn8xg0y9KciaYoK6EH/TxY0VdaHei7JBSzRFJhNJbxWomxazfKRRN2S6wfZ9OFXrJj9QUT/ReszPfPZ5pXKYFbvoh3GNecBpXhEgrQPh0h228VPF00eBPGT0jWe3t7XCtYDqJCvdLA42vAGNt4r8N0Hfqd6+BvkiNFgnUS9A9lCJqAjszLy0HeGdw9udLXOyf6uxfA67m+2JvrkKNw/w7keLym0WiigfL+A74KoTP2KsDWE+8RuAxTYQXt4GAw8xTKVqxugisRoYhQ6rrmHN579FD3Hz/S5qMHipzEybvYvJM3I5KE7UvKEcREC9+Gyqvb0AreeiTiBoKbOyIaTue3fla1dpKWV4RHI1k/GIoSTk9aW9P6/QfafPhIGxsb6ui/6Zra8fMg236nbwDEAcKK4pXK7LS4UhdzjfusfryBLI+0x87j091z+dtjLyCPp1VXg+Sv2lLfUZ5+cIIHWaBZlReKdmiReBW6aoDcTHZSgrOGcMh4eE0MesUSrrOc/YcBeGS4rp1A2NqrBZ0eoB8voEUBiMk8aeWpM9DJBfZhFugwL8+YsF8czvXvvj7S3zw51C9fXujp9oUOz4tmJlrqFBHqQNIzsg5hsEwlmAFZaQ8k3APvV1CDuRaQHa0SGvhnehkWOWs+vqfZ+mMVw+i+ah6Lrsvj8MLenzkJqhbXA0DNGBI50UD0gybf29sjaVAZCfBmIAgpY6vQ/TdBgSDcrVpQPxbwfQjJNGdhMOvHWqxtag5MiftnuQRe8240FHbjM7ROClXBIl4VmTdE4GdSAlfPXDLhhGfMomM6q9o+OscOneuLlyd6gTPrU4x5SDVfAz5XTSgMepXgmcdn/Ik2dH25z4br5J80CPruDgwq8pzn9Ig5bGTaQ9P5QvIC7win/WxasANVKUm2NSn1qiWg30KZ8S6YianC+wT9qgpOb5Ax+Hd6oc+9jW6+3pXLj7t7xW2uIK0itdZ49mz78aymH7CaG82wuhdTzuGMpRGQoo1ySRE0DEB2UU11qBwfDRrmc5nY/o8PHm70erDey5N41wYoFTrUWid0uw21I3fwWynwvSjwawTC4lL9gAhWgCZ6xJkHZAjikSSL5xRZPL2Yyr8O4D/sevLiUP5x+/2zhS6wFqiLMhNAz46UQdcTVFhyQTBQf6hNSikXanglFmCl/aTWDI/EP60VCLMn4h6F7YTCsYvqXaxqPEFfqINOKfE+52i4/P706lI7x+d6sX+ipzvH8vdSBzhY/gt6KzxotbqSQhGxSqJr4IUOK1rcvHiPI43ljOm3D8F0WMGydERAH+IJ4DZdLA9m30AaVmqOkfSvROxB4+evj/Xk5b6+Zif2pXfJcLgGZo9Qhk9JyTtrOUvwzLxaYAOTQoIp7qfBPDUUZMUw4EU7baNsR/ABDuwDHNh79+5pwk6sktSAwOVWYFwGsv9R7oj4djuMc7K2ocnmvfYHaROcWo9jVTAx9spk7T5HhCJWUJH4Abu/ECRTlzLynRsNC7P55UzaP72Svzt+uX+q5elD1elFEfOSKNycWdDJdDZ+sCkgFGSV81cgMm7odBPR39tVkT3DCiHiwmwl+hCq0Edclc6klMgjUWrTQ5KyvHTsvs+YjPfwYp9tn+qXz3aXP+GGjL3aPdURi6jLeVGxnOXE0LMCL7PioHjsYPw1dyG/MJkPDUjIfRO0rrlT4FRpNNGiX9cir2meRxoiq0JDNXANgF1jrYCkcRiWZRI53++7hmQwFWALTqljSxgiVKDrAid03kPfbqQC/QWdoyYFstNAhQpFVXN4MEjhtBoXcnSyfkxy38IFdc44tdg7utRL5oAXyMjW4ZmOTiXrjbjcRMaZ9UIEJZPbaH1sjzf9peif/H5DMwbm3jD21OhBgo4P2A+mTPk0gmGrfdY3BJuZ0AtjXRuVAroXBRTUqu41fXNK6jtoCIz7ng2hNF9by1fHj1gR6M2VVtH/4r//77vL6fxjRfp0Npv1Ni7r65ur1+8ME424nCldmciDbfa+S9rcWJMN+cZGqGM7WHnZDP1WZbyxTL4T513m94sCNaINuCDQ1aKMcNRrsGj7pWXGUJZFdV1F3iWp7JQi84qMCqTQJSvqvZOpnm0d6Ovne9rZPdLpyaXwSZg8M5CoH0bbwLFcdb2zukCUp8joQq0tLEqlL0HJhFdU8TTL7EplMVVhR6qitJ6UbGxWEKLXKLB4VzWAq9JeVsaQeaxzlNi/HXmEY7XDJL/Fzqx/KNuGjJMXFRpL6FWKXg08AdYAj5qamw6YStonDweM1ujd+30zZBlWoyiyKUyq0L4w/sL4S70eP4U85koNh0O1YwFFoDnsV04SbFOExEaIYL12TmfsjJ2qfa/4bFvbO/u6YrFjvvc4rh30jgjqBNiXN+hAUJcJnkW0w+sIHtdpAnY3F6J7Gk3GWt/c1MOHD+Wf2fLnBJnOXBd30QaV/rbIn+hRIKTBzScI1o2ifS+7hhPr72b9aURKya/fAvfb4EyHpk9EyLgaba7HlcgL2phOpzo9u9DrnUO92NrVy609HcAMT2aRQolJqU9ZgfKm2jGRJUANZLIbtLyqQqbxMvWNZ3wj/Xbyt6cqRQwEq7syBoMiM+GucoUOVmBQT5uTTlobS6izji9DL9mB/uXTbX3x9ZaevdrR3tGJzi6u5IXvwrYjkNaINo5C/RUMkdD5RP6S5sEqLBvYmcqA0wbTvJoOqZc/IRjG6wp2wAMnKyPD5lkEiN909y72R1CgYoMENNp2WQlQTlLuVFICWDTAu9/WRMHpMe9ulxuYo66uZjo+udCr3WO9eH2i1/tTnV9SCsEYRZYhg7/WUIHvBstaFRePqBXdqST+vO500yV6jDxGuP8SQ2ZTobaxuMcRoQQdI0Lc8sVQHbwF3jQa7P3jEJuOlB5UYn7/nGOeWyXhzDL16vSDHEWPMWaPU+pywRgZCRpGgQAKIBp1fBUGhmwhX/RJmVfjPmkDoz6eSOgX28dqHXYn4KkUapc777yWuHt8rylQEQZDUVZBQFZQoYqB10K/hXwykSwzMSXXXlbJAAAQAElEQVRKHNkrLcQ8yK6E5OPLg4uFtvbP9GrnHGAyuSwaSta4G2s0GsnK410m/0GLN2MriNukrCIrQO6klJm0QvL/zGIZ9Xvme613SZvjpAkynvCCCgu3gSPSaqNCJyOoJC6nqxQR9JmItIwnJuw8UtVY5yjn0fUPZb/aOW07yKcXlamLsimUgKhJNAEOKaQGfoBWlQzmR73vlw1QgyWZ3hrOwEDtjK5g8JgBF4VtjQbFQsFiBkukSJVdDykoY4fp6Ex6fXyh5zgZ/k76GYuGXXZCLrGBPQuFjbV1ja4dAfNwYHfV4HhEYL8QBC2viADvEvzeueaB4FM/HmltY0P3HtzX+r1NjcdjBcZw6WS75BuIiDeJf8TYu5p1HkNudMx9p45x+I++7JSnrmv5HqPHWzDeK3C3IwIZ7VQoYD1avTPFOvSjg66FMoen53q+faSnr4+0c3ShCzZSiqQM3QhwXJOsXwanV4AKqVKwhGRwZ0guX5OXiBm+WY/s3+umi/D1TRXLlni4rdYH2qqBHjJO0yGhk3IeZVjXCvHC3sxZJB3pa05/Xu2c6Ph8wOYkdf1ECQcoMxGmRG8Zc9Egf7rS5DanNrZqhHpzBWWCxjMgDIDbLXS04MQOeSzvwg6TTRUgUlYEHXpT/VvpW6/uor8HBWC5EFSp8a4j7KWMzKcM37KGIG5hEdJiO+TwGpo9qpIXdeaf7crCBjuy8mgMnqR5Ce0eT/Vi74yF0LGOiPt/XqVE42Ega1WhgXBRdY1Z7Uo8A9mQeEH8z+d2z6QIU0ASMs9TmA8Vj5+xpNRB0kSZ9sYPQYoW+hERgnDyFcoy/RI8GOGWjrt0xS7r1cEnn7818KTr6+Pdja6bTB5G6tYjgkYCFCgJDd8YixaBaYJ8KJkbiAg6JaGvTAqhyfWRLbYMHGrvHKkaWofERRWe38H7bki/PwUsjtdwHTTVdNzCbUAEhVhJIZQB+WPmDGSxQ+i6cSc27TRdSPvnM44xTziyP2VyudDeyUznF3MNi0AOk3IkIYRaOp9S5MREmtGZYEe2CN9DHc5q0NiCXswWc3lnKZhR73Gy8IOHG/rhRw/00eMNjSeBRM81n89AWZVQNIO4rBcEiogG+FdaFGGQQsKQFeByWrTPrqw/+H/KkbePmY4vr1o5O240KfdbzXujb+wAZztsUbW6AnSr+HsbejwrgOZSqDIwAyRrBs4ysIJBkqFABttFktwuWZWJ+dEcDI56/b/o+LOSpzgXT3Fit3BiTy8ru/NJiYKZtjompUToLlSv+gEZObgi3hA4IhQBz2GMF0EDHqD5PJpMtH7/nu4/fNCc2NF4LMsPRcEgFXB5cnIipUBOlqA/o8t97XBcvSvrnwrbYDxsaLTxeoxFEJv+RgR0ewPiSqlTwmlN0NNynlOSaRoRGhBkO3VeWL5kcbl3OteZ/9iySDUEbdR0xz6AQeQbzAuq074o0G6Z/5XM6pdyf1ZAmX+A+7orsow5HknKPaMcJTl9elG0vTfX0+1BX26d6MmrE2zPmQ5PFxyjBk5KbnVz6mW7YHA3Tc+B/g8K8CSVNia/MZTrXCkhNwJMU1ISNqOyCB66CY7sRPO8weJ9rCHomKDR9XxcgzhA1jtv47sN7yz0Pcos0MrwzSGv8iocUcpSNnQaOFnzgmJOOESo0Rvar+qbtqu4Q+tVBof57nQGj/OM93Kudlr0Yv+CTZdTHfg/YmGRbZlTybLzF5GlWPK06u0r8SK9nfWPnjKdhtYqtLihQ1JEAPS7SAsKzOaDZvPKCVbRgFwXBmeaYBLFBCwpUTiow3hJWc39nqgWC5AoNOr7gTn6QLkc/vvPj53p1w1Se/J4Pn/d96PxfSbvsRvp+7G8g8Ur7utirVWS3G7EYAX15O8/ZlmbdBoz4fedGu8Zi9zaanyJ3pnRdMYYgLv7jgJvKGCluA2rN036QrJDieln8htkUexwOkeTLPREhzixW3snesbOz4udc/mb2Mt5wsFNGISqjDCGMAU4wZZbOR1JIRQHT9l5gbTaQRZXoeycsrPZVCP2ST96MNZffvZQ/+Tzj/Sjj+/r3lqvRMtDmYO/UEMKjE5EUDPJF+LugP7SLg5StdVj4g+MoH/q6fRirm0bMfq9tX9Kn2fyj6gPjFUAqGhD9LCSNDDu1kd0HswVoDE/31Oojafm6zcHsKQouSYlYNKRardtSK2iboU+VRHRoCIUkFnn7PrtnU21dXCuL57v6snWgV4fXOj0CiManaLrl+UpbFtn3ovLtmwFJG/4umq7QGyXN0SEct9rgx1Y78KubW5ohBOrnOTyhpRC3pXVrYtqt1L/eFHT65utOc/9MaSUNOIkzWO559+XXZtI5A047q0eY3EZQwQyTmXTARKqorQRoWbf4VWXQ1LSjAnoHMf1EAf2gEWlTyCOOTE5mUozlLZQyvdKTxxS3VnwRw1MR3FV4O27KNAF6dtv3i73m1N0W4ZVqXCEh/tiYL4VQxVKCL8l/FJ5d+zw7Er+X8z+9smWfvlsX893zrBBA6dCmfcsrmtm0a0mQxU7sZIxy2hEtF4vaev+G4pbbuCyHndVqERSzeDr4Uc/VkHGSp5ozsJjgS2pIfpXG7TKd4+/NwoUZLhC/2XIPNGNFN1YtR81h3ZAGPzODZYmJMSiuhaRYu7BHASdlO+IUM5ZCfs/8NbfjR5fDto/nmGfztvGxikTwHQm2flTJEoB8DiJi5Dnn/Hdeqm47qfDgd7OWPRfsdN0ycCuUPyheeq8EDRyIUeBQr1KePt20fmwgKYh7y/lMt+6N+pe/ef/+X+0uF1u2TI5v/jVF/10sXggxZhLgdd8cXaBgoBd8KMFRYJRxYpJqzZkVqRMCxvr/smtdT3YnGhMmj4KFFoagmX37CTAG60u113F78LvJwWaWLXHm/FbWm7Lhg07YocwF5SkKqdQSkmIoOaI8/FZ4WjmXF8+35f/kGf78FJns4L7mZX6TjknIcFqf8EbpdUV2IayxBERvBeySp1FYSe0trgz19iF+eDBpDmx/+InH8vw008f6oP7E22Mwa3runS4XIMiM1GlBijQsgTHQEkFZezUYwBT6kgFztVCe2cYsqPz9nnBHkbNv3VK90UR4XcpZfekgKpeg9NSuGmDvmNXvTWeQhxY8l8yJ4OsxMMOcFIoNUIl+XOCfWThNTuvz7dP9dXrQ3316kD+Du3ofIqDkdWPJsBYwYQikFi2DMbfIEKry/l2Nhyu8lqYkrwTayd20zux7GCO/IddfYanFedV8EktjIhWZfVYzXer9D92mBizwe2WUoW4NzAt/H2sd2X9R2uTjXWNcWYTDlOgPxHRxmZaFIy6QwmJBsdqTI1+lIoIo0f+sxa1azuUR0zQ20dXerVzqp29qU7O1SbrnEO5k2hC19U8xVBXN5f1vMFNjhT6+7kQLXpsXBa6JQQDSvTAQPf8UnbYLxfS8ZX0ms2gpzvH+uLFvv7uq1dNxvZZOF0OWd41TblXpKyc87KfBbwGWooIRQQ4Uxtnch6gBjyxIYMyM2zWIkYqeazarYtVkup4TTFaU3OksCELhWpkCZ4aakgR0UBcSx4Rubt/KwVKKmoQ8ABYVRhUVVNSRUgrC+DSmyejpSMLnwfobbqvyq/CBMsdX/iPM7D9EUukVfDd8QZZ8yHpBCfPf9fxeu9cr/fPtYuenLEzW2rCtklmbw6JW0nLqzhIGalxrhN/GliekCzb9piDcTe47pZlcI6RuZzNdck457NBJBlLZmyMzyOgjhcC9Xp0EdF0w1gzOpSQ8dG4Z0e2m0+6bvvTjz/cDzuTLnANySGNxeHx4v7mxoOPc05tR5aCGo1Gfv0W0GZLU0deiTvsYPQGR2wPcWLvrY3U56qKKz1n6xybR1erjC9HqDWoP+V11/afGwWa4NMpKwKBFLq5MCEkC4I9KCKWwo9RISHPDSeX0t7RoJc4Li92T1jZXujoctb+6IsaElZgYFoodaaqOdWWOHghNlwJMAaxNF6WVR9jGNynnsfjBxN9+uG6fvqDTf2THz3EoV3T5x9s6uN7Ez3w/4oE/oiQ9aDQQtUbCXdeRNCmcwmrFGiDfDEzuv0p4Rm7VvvMkK8Pz7TDLuIBzhgLdQyrZB9NORQRrQ3jLK4fyz47+j6DJwHDcgyMcRm5eVbTrBb4v5D8eQWQoGEmL0OTrsvKKWsBEnwJ7bIQ8GcET7aO9OWr/etdjgU7gAXZ6ZQxjIHXVGjBR/410g1dTVsDrxq9Xc5pUNNiBeiC2xz1muC4+gj+Ho6sHdoeQxuZ/odrS5g/2eGLiIbLuR7LCpz+xwSP45vtOc99dEg3ldiAGE1G8h+qra2vy85sx1jtzJoG/pzCE7PrRIRMy8xkbhBXgTd1MWfcCzTBtEqKNNK0JJ1dFe0dX+r59qFe4gQenc3lP27MTDGpk4I5I9pPDhXqorkwyPqtb13RcmwrDC3xRzze4kcgI3A5AR29yBEa0TfEhZMdibUmu/zS1zjjX7w80i9f7uvl7rEOTi50MS0qyFJJWTWlxvNE/Y5To+S0iiq6Hh5UTcqUbfnIcQjZZgyVoVkeB1avixjLv4Ywy2vsvo5V+jUJJ1bdSM2pamWplKK1FbEMybm5qwd3k7qL/KEUKEFN8zVbGDoNOLSDFxII7kIBZ5Mq/KzY/kKa0td3aXzO2Bzz2plNhzAOtYIU3lXAf9XvhbZ/veAZc9irg0tZPzwH1CRlKgaQa5W43USF34Mzyf9T33Zml7roDtHhVYeI+jMC78hOcWCvmOemsyLvyFo2rV/h8UBBQbtVtRaii0JX5mxNrzYT6mI2izLsPVhLLCdbqZsHTUn/1/9KOY1GH0eXPs9dN6qsIAQSK11EVjRSql3+g4oVUxasNtwhO7zrk073N9e0uTZWD3NyDiYINYMeMDkiWn2XN0ihiNDd9f2mACZAhkYFxMEiYeE2ON/HlRU5GzhecJnOjksfQie0e7jQ862Zvnh2pK9fnrCjOWWnZyH/APNQA+dmIaVBuauKxESCwnghZ/mrJRTgGvBeE7NVZoIoHAfOUbQFRyCjlPXxo0399LPH+g//2Q/1z376gT55ID0YSx/f7/STTx7rB48f6CNgPB7Jk/ucldvUE3mElJnQKu0SX46liG4r14JSLORxdX1SwgG6QllPLmZ6zfHkL7/yXz3vi6QqdrOnvdEoNV2hq5AgAWr2TNGi7/VjYCSwwpyRx8OcL0OW5JHmGNTbwSIj7Cjh/SeMXJ+TDKxRWOlL3sXeZUHz5ctj/c2TXf2S3bLd4yl0HJSYgMZdBt9Coi4sUUlqIK5EwxFBbHlbPiwtDhOdGTgaM2+dnuDA3n/0UA8/eKwHDx9q3HYt4TXVjSIitIBRLptzWiJ8xxPxlOEdr/5BsiLoIJgRSRmIKjE2Q8TynfMc7diFtRPrX1/wWEeTscRLjykilvWqJOYInrLse86ICEUE+P1SyqlXxdGNNNE5evWaSfrpqz19xgfQ4wAAEABJREFU8fRVc2jPOUKdh2QfTcwXBd6WOqU++pELuMDDe7dxQyuyJGcmCY6qxfVbL4/Z8M2CdJf2agPPdwU7wwjoezTs4vIw/T3j1u5Mf/PFK/0PP3+hv8WR9e9Sn82qLL+571RctvG+yHghUHNeeSjR70Rm4JkkoAJBxcSYk3gZhbkyNKPVaXTyH3TVyQPF+kOV8aYWeU2LyJT0uMGPHQlAzNXmyzeBrtCHcHAHv4UCUP+mROPT7Qx4VhG+ea3wB45Gr9RNpNFY0Y2V+kmT8ZIy/A/KmI9q8mSkEdH0wzqySjtUCmXmiJyTMvbtgh3LF9sH+sWzbf0K27XFqZL/eFmwsB9JHfJRF+zalKnATls8eUfXSP9p76Xs0R/o5nEyZGFC5ND9m84WOmfVekF4hUO78IKOcackEbSKBclWyo1uSxxxM6jxeKz5fFpHXXdZF2d7fZT5zcvrCKikB7sv+tH6+g+HFJ8vhlnfdZ0SrbiDQeeuy8qduom3BEyAGS4/QZHX+17ro6xxn8RCFBz0kf4Mt3CIa4WzEL+7v78UsAG3LAQG+SZ+LRROCyPN8k2IEAKfFBEYCsmTyuHJTP5vH3/+BMV/tqsXr091fLK4cWIjd8rIoVD5ijNUYqGCMZBuC2OoYrkGGymcFSuQStUoJz3cGOuzx/f0L372mX72ow/1gw/Gwq/VwzXpk/tj/fjjB/rZ5580Z/cepxAZPJ7MrTNuISKQf0YB7mAcwRjFpOUwR8WOAUnqfRyNUTtj+b29d4pjfqiXO0fsJF6KrOaw24iWmuh6VigryVeR8Tr2/kK08VRGZJpVHvgBakC8mic4FmUxU2GBYNphlpTDdJVY37ATJh2fLvRq91JPXh7qy5cHOEmn0G/WFjVKPUa1a5AgnHk0YAeHazlo/HLDEDEilCiU7PQSRqZCCpGJLPWyE7v54L4e4MDayfOObI/NiwgZReu3pIiQL+c5/HMGy/ySBmp0d589fk8edmb9x18OM+MUtCjQzeU9pojlOB1fQkHHljE/8dOg+0jWxdmi6vh8qvaTc/4mHHi1f9p+Hs2LtgJeZSnj0Cb0tWqhoeDpOt/IAESCp5B7SW3+Ifwd7wjBF711GYXzK4+A1wHfPZflnIUZ0GxedHwmTkkWevrqTL/4+rX+3ZNX+ruvtvVk64TTn3Np1Mv1lIWYJNoIJRX6NzRwHNMgXw5RffofOLaUlRRJ7aqulWjXC+p+ormhYwLHaVp0aypdr8L7GhI3zS0a6O76gylg+fx1lc0rv7Osr+SuQvkhYsmHPBLCLS/UinmGvWh/eBc91ZJqMpcS8XfcUW4yfXrtzZUpmyD+7vrl/rmeMg+8OrzQDqdLPmXyxoxtX4duZJxeIV/2qfxZneoNqj9BxI0vx1IZKqQRA7/ph/MqdFjQ2SkL2Zsd2UVgL6siAqjL8jUxqqSKQkQEeeCFTrZP/q9tU0pkzA8hwau1BLEocfumeemr2ct+SP1nKMmjgiXL9kJBEmGEq+LgoSkBZq5zHbqhgOsm8rgPjSG0WSn6Z8MOOhe9gXQT+42Ru5ffSwpUiw2GnsF7JiFIyGBmYsmpkzAWLOh0ysJ0h922ZxzxPdk6bI7LHitY/xJAYVc1SiCmgwJZbcjCsgsypx0AiYkjU4KoFsMMf5nyOJvrOJaP18f64eMN/eVnj/STTx/pk0cjkQWqgVpzrY1CHz9c148+fKBPP7in+xsjdluLoiyUo4J1OQ53w/itJwbxrgH9QDEpm9TjIOTcaY7Tdnh6pW3/SDaO7NbhiY7Oh+bMzsCoyApoEKF2eaKv4FGjWMt6Lx/YnLf6bRJ5SA4T42v0hC8ulBh/zxZ1ZofatG0LGjux+xc4sIf61bOd9r3izuElMlI0o1AwsSTkpu+yvNgQu7oFPlXjzEkR0cD9WIFtmk+bDI4n6o8m4/arBP5DKDuz/uOu8dpIHQt3v3c5Q6KjXQp4C95a5bRBf6ZXZvzuX6WvhkI/I4c8Xn8ra/B3s/14pEAPeQ1XKhvhdTkZQcdo4DdLWNHRqQwu669qkr+PO2Fm3jk813Mm66c7h5yinOvkYpD1OuGsrRzJhBA03tOa8bwT3NA7X/z2TIZL/4XeMxZ0z3MVHKObWQvw+mfC9k+n2j260Av08auX+3r6+lAv2VXeRU/P51lDnmCSOjHlCe2U+5uu+2taGtyTJX1MWaduAe0IYJ7X4DCyKs6rv4Wt43UtRhMNPTt+5A2JWZX3rh1tQYydYRAJ2jvvd4WoaiZoFeruuqFAMm3MP88XK7h+W+BPiQS7kgr2oOYlr2T+pJGG6ICgdlJNmVoJeMcdt+WgtE2TDh0x/vaJGTK3hTPrTwye7xxr92SqM3Yzi6pudCPiHYj/dFkRgQ19u32yBJnodaDbRWcXU52cXenictbSgSzbbprmrompVoH+jt+G6KBlTpqM+6EsFq/XU33xLzd2370je7g725hNZz8callPENWKVznuzAFTUJaVQrqBga4tWZFoGMYNUtADqilF5eh0IdV5MxJUla8agsFSBBH5IrzutN855w6+hxS4YX5CXiqAXNwiw0rIkzUiRdud9O82eqX6Yu+cSeVcB2cLneDRTIeqSJ0yBianJJsRy2VEILFJbqqSW0mvmgAlOZgIdvvKMNeEGenDB2vtVwl++oN7+stPH+jDjaTNTmo/h8PuIEW0MUn64F7Sp4/W9OnDDT3eyGIDV2t9UperLO23daa6IXKdZyDa7gj6hpIk+h0Yw5JS+57Q30u9Zrfqxe5pM2QXV8JISkHjFBGjoQnaQe/0nl+mR1EIUjAutZBhqkHKOAdJSgH/kgrpkiU2yoS91/75Qv6/7L/aOtZXW3t6uXfMDtpc85qUmWDGo/XmIIBAvsIPwDsgdjoycQiJ3EFL4hHLEthB6pW2uLC82Ilb/TW/wxFObeR0bdPU+hwRhKE/7fX7t56grSECGiOL5oexZAx6N+qUR71G47HG62sar01kWqSU4AeUw/vD5MvgOlXL/CU1JetvYR7xfNLnjNM/Fg9dDcFu02VzDL96tSc7tj59KPRB6IJxRYQy84+4EuA2gvAPuUEFb9RAXAyTp1q/Pd6IUNeR7iURzhjA0UXR6+Mr/er5PjuxO/Ii6SWOxfm0alCv6MYMZdRkxzio2e6IZS8tYxGOl5b/1sODIaPyeqGsEp0WibADHwCRpX6k6CcqdKz4HbQdtOQRVUmpgeN38IdRwPLpmsFjFSfa5MIscp7frfjrTb5CRkUuU+6V4BFCAI96eNhrgI8DPC9wpgLGZTAuqjl6CwrcLKQr7dU2byV4X6LHtlUWeJfox5GevdrX3vF50xk7yCmyIqJh77L+pFe9PagqRQEIxUUXlZLQD3GysdD55ZXOcWSnbC8Xz9UU6LqkSBQWFbVE5lhDpGtEvPZnXfPFbMhp2Lm/3u/+q3/1rway37rTX/91TXtH5x8NOX68KHVSfQwKB2OJ963Cag0us1bMjQjZsPU5qe+yegxWTiH6SL6YEKTlorH1GAbE0sAF+W/6qrvr+02BgmRUk6A9HFlCtPwkS+7VTEyAVyj4sb56fdx2dXbPr3Q8neK8IE/IXUauGqBlSVlBKHZpa+1VSataDhNqQ0PsbAh5rz6j5rh5bVT16QcT/dUPH+hnP3igH3+4rodrmWkLOcZ7WpRQdL1GI2lzTfrwftJnjyf67NFE/tzAZdkslNjx87d23qET+hERUgopEos/qdKnqqTqNGvLKLxzvzBS/o1CO2mv9jFkW0d6tXOOsz5v46P4svsSI0lKTHBE3/s7MYIAxCNgi80MUUXEcsfM9MqdBsZ7hSAc4thvHc3l/+jgS+TgyfYhu/LHzeBPOW/L2KC+72WIiEZv1iAaTGeFEnlho2Te10pzlTJuWPBEighom1p9O252Xh88fKh7Dx9obWNdHc4dSKgj+kcdqkZEqycuUPLUTVp/xpfp3egfav21XXf/Ibl8efx2YtfX12XoRiOlLreydtZQMDXQ8oIUy4ifUVRZIAbER9o1Qne68UQzNMq/+fx0+5id9D29Ygfq7AJatjp+JOEjA4W5ooK+OvPvHWCZkmqbqzxeVFzHnPYgUvp691xfskD61ctD/Yrd2K85+TlAMefIUN+PNc5JiU6GF5MmmEPA9Ft21FSVKC7jNizzV8+iQuuL6DWLsUpeBwjBLeikrpOgs/GVGKQoyNsAVJlnDTwALdso8M9A8p13K1/f+eou87dQANK+VSKCnBSq2JmaO1UWNf4liZpGKqkXYgBvKyHlbmoWBbkBD1bgVzenPlj0UbZujTkhTDo8udDz1wd6itzt+FcM5qFFJCEyqjA6BvBZLIzkTwgR8a3W6aVW2YtaNJ0PusSBbZ8WzIsGaLCqFBFKpAs6VDw+ibqhTL6gl+fQgROTYTHM1/r+9b2NjXO940r/9fn/e21R9YPJZP3HtZaJK7lchyJVkLsRp2+DO+p3tNOyVxPH2qjXuM/qU6YzvKKDPH/z/buU+c0Y7t6+pxRAH1UV14DYxjV4PIkpBseuwzMk0KJI+Kwc9V3qGRPgi/0z7XDEdzadaopD4p9OqVGaUnTgNOQCjpLB1iGqS6jXyuLj5cIxM9tuKE1tu7EPNsf65PG6fvTppj7/cA1HtdNmL3nC8kpyvkgYGQm9kncMOVnWJw/H+ouP7+vHnzzWh+zmjlJRmeNYAzZSNM746Ac6YUU1DDWWRg4HO+hfUpbQtUq+v4c9w2Pf5rj85faJ9g6nOmXn0X/cVkKyfkcQwaKFM+S43tsrwv2vrf8Bj2Gl8A9wgNTClLNyP1IwqQ8UZZNMrw8HjnuPWcwc6Sm71v6ubO/0UufThWw4jSwzW/iTp5SyCrQq0NogFgxRxcmRVFlwJOgXEa5CewXeDg2E/HWjXmubG9rY3NT6vU1N2JXMfScl+EcNutvqEJVRGByvlQaIrNJE/2zvwqzb6L3sMuMIANqQ9vg8D4xGI03W1jRam8jjd35BqhFXJSYqg2Ce0xZJw2rAGVpxK8l4Q4mdrIJC+yeHdk4u5Z8c2j+Y6uh0pqupZD2vysvy9CFqyNfteYhsZ/3OcM0OOTS4onljGI2zek5STIPjU+nV7lRPXh3oCd7sV9tnesGqaftkrmNWUJzwKuj7GjKwxkJpgoy4X4FMGafotXlvKKoq9L2SZ3osgdxGp0LxKl7Lnyf457Vqv6YERDeSnSNBNMtvbQox0PdBCUmO1eCpDOlVIoHr7v77oIBp+01o/EVQEhARrRm4gYIkVXMkeYIA8ljCZxLyYZ5UGG45aBW+9Sg3ORHGGYoIpZTURYf9qTo5n2H7L7XVvpWdcupYNaea2e+5x380nNiIcf/0J7wYZmt9pVctwcNz5GwhzTjtXMKC+NDGZroYVItMb4q3u+W12JuH/0Oi8Xhcc47Ls8vT5+PpJUveN+9XsXQ8399UjU+U00eDauKfPMmbqEZsaIVRwBbyaHk1iMFPRuCyk66p2ZAAABAASURBVHGvtclIDjsMg18OrBh4jbJJrh7XdXR33VHgmgJWBMN1sgXoNIotINrq7eKy6uB4ru39Y73aPtALduB2Di51yswyi6rA2e3GnWz47QFZubNCFrwoWWI3NoQzhJEQk47lt3qP1ztFFHuwvqlPP/pAn//gsT7/9IF+8NG6Przf6f64yp8L5EiKGCux+hblPdl64ptgvz68P9GPP/1AP/vJD/T5Dz7Ug3tM+B3lmYC8KPTYmthHlq6hRFLR0sEK+pOJ58wTCOKXeK0HBxd6vXsm/5LB7sG5Tk7nwmfHEKhdrldx1FviPX5EFdNB4BDp5nKeExEh8zVhuWdFOjgt7FKc6stnr/WLp9v61YttPT881d7FTFe8V8rqE3XgbYL+UZwJ+6HpAO0LoWgNIycxCWTeU0URAT9qA8tGs2eTie7du6fHjx/r/v37mpB2vvv1TXB/V6BStYrfDm/VaVH3zNASfw6PVb+hhbvjvpkWTtqR9beym5ubWsOh7ftet2lh6rnOEhKBQdChQO0K1WsLIbpM/yGSZqxKLubS0dmgXXR5a+cUWZ/p9ERi7pO5mHF6qYBshINvgwn87dy3cjz/OMPhEqqT8rjwGzTuJERGlwjQ671D/erpS/3y2ba+xsa8ZCds6+hSRzjY84qDKQpDp4TsdMNUaTFTtgyB0voIJgl9LrJ+J9VoTamNnvgq3XKZEJtt6ME7Xlcab0ijseJ6zE0avdCOBdhWEPQ7qG7cprGB5N39908B+CMswm3Eprz5a7BuGIQsR9fLJxW5mygyMhJZJQJe5dvVr+PlOlwGQf2EIBpySvA6ME1VM7zAi+lc/lnGrcMzvdw70TYL+HNODCzHI9oYWXCjLhH9iZ4VZ3TA3rp5hiyGIFRCU3ZHr9iQOT+71OXltH0fP9BVbtVbihARrgog0zxXd4A382o2n+MDDDQzP1jMz7/cOPvPoMCq1JswRcRaTd2H8/l8I0qNUR61jhR6E+hJAdmb4sKovEnVWkV9dSk0QSHXOTbCe1ZvZlIMFDxXdyViIOBOb6Kk7u7vGwUqCmh5thgYvilnfmc/bfmzSlc4r6fyf3bw9PWRXu4ea//sXGccWRSFMoJqQ2BZHFAA/zrBbXxWiqSi1WW5NajU5qh+xE7qjz99qJ9++kg/+mhTnzyY6P5a5l0wGQ8onnsoYWUalrn/qz0msVrmus/884PHI/30s4f6C3B88mhDm5OOCbJXj5fkdgoVK4ZxCZjHAFe7kxb0wdGcs7z75XHMWXofcda6zyTqD/6f75xoC8f24Gwu/yi7R5LR8ox+vkuPTDvj/POBetMV9/c2mD4G8ytCauBxXQNegOYLyX897v/Y4Ivne/r50x2c2F12ZA+1x1nw2eWMip26Ua+EHYpgMsD4VACbJlKKiAaCF8u2Qimlxlu3jzi29+bDGGft/sMHevzRh3r46FHbje3HIwU01/UVoVbXOJyFKVS55qXTBuc5/LOGFFrJyyp0f933Av0c70ZZk411beLYe2d63HZmoTW75Gpy7VKSaWje6tZVFwN0KdBqaLlLSYC58EHskp/PknZPZnq5c6QXr+HnwakuruboWShFluSyBLfvkEoYkzXh9otlvLZ3y/hvfIL64EzIUNGL3XN98XRPf/flln7+5KW+fLHX+mR9C+bEETLRj5ABGO9dUtPGIPcP57WFNBYRyFG9gRVNK+UMQyQZ5oxtEZwS4fyU0brqaKLoJyopw483cplD4ApqE1HRzVUpU5x3k3MX+QMp8E2Z/Saa2+9tK24A8psFxTxDRjBA7LD3WqSu8XFAFlb8D3hneAt3TeiG0I1ouhMRqlqosAif4/VNF6Gj87l2WEm92DnTq70zFvMDR/VSSqE+p1bvLZzvSNR35HlMhne8+r2ybCfq9SDpfqtrKV2g9/6U4AxdvpgWXeHYDrwokeh8RaYN0crL0l2l0JurXifura1pdnZW82K+/9nHH7381/86wPKm3CqWLmoep/Howagbj6CfoKPs7UcEBK0aIK0gWqtQa3MaHDexGxXrXLCDrKKIUEI5g87SXYnOUKU5vxUcBVyGVk9q+UF4d7+/FLAy3IblSJBKeI2KKpPh9yvxQ0QkhKOQYSduCMmQyAsKRp4p903qdHFZWZEOevr6Un/39bF+8exYL/evxOak5pS3APXskvSaqLLzWpgYC8c7M4zGDEGufVGNK+U8RxSR0zJTiuWEWtCU3CU9mCT98PGa/sWPPtC//xcf6acfrOvxOMBaZWX07itF6VOgDxKn0fK3gQuFhlKEz6p7a9Lj++D5cKKffHJfn3/8SB+wezXGuFUQzGYzdqDoVZprEH3IRckDRrMTu40DtBB9Fgpo58sObccRo/+IbZfBPtm50N+9PNJXu5c6nlKSsXdZGqXBvZAwerVKjbYhnGPKkBbl3PflxO6MFQi6APp7uFYoHYJu2R64cSbcrkFtfJXuAPQPU7CUC+JDSXAqBCk1sNOVoM14zNhGauOZzaWd/Zm+wrH44tkBx74nerJ1qpcnC53MOlb6VRmbUyOr0oIcZiYSUgVmua0uQj39yfJVeJOYbJJAze5f0YCnbKck56z1zU09ePRQGw/uy/9b13hzXR0OchvX9RhBJUMGrzG2d4xFbuwaVnmr0OVuA6yR4Xbenype3DD9jvAgJMuS+2Z6+NUKAqFb39jQ/cePNLm/qQRdSsqaLYpm04XFlzFlJRQaUYZGScrMDgFO8JsWA4s/wecxbSVlJri+/cGe/0r72faeXh0eoCH0iKqRpZyj9ceneyhP6wpVFQk+UgaTIdaucp+phRbBTwo2ueO9+RohWpLNhUZdyPIlZPLofKFn+3P9/5+d6b/71R46dqKXRzPtoGTHZzPkUQoQJ/A1gOm593hSk52SemSpE5gB3/QgFtBgCcLWVKS7UH9g8At6MVenISPg43vS2n3VtXUtRp0W0GnAJgT0NIjyGhA4h0okVyDitEX/g8Fzt3GtQt688zaad8E7C3+PMk231XDfos81zVfvXM6QLQOAae93FbkuyOg8Z/g4Vpmsq7DDvujXNMBL9jxgI7MFMm8ZClcybuSgMF8pMrJbVZGRyvxkyODL415e7JzizL7cv9QvXx7qyfaJDs5n8h9Gku2qQGA7qxCHJgerEFFqLVWehUYdGkguy9FiAB6T8/4wCFQ5MZLMiCSG26DWqilzmz+POL0ouphK89KrpI7+Juw6PYmhhYVown7nCh7k3fS17i44jfDXARnF//T+veFeF8/62dmufs2VVGkh6oZqyglOplsFTQBTqAYKSkOrV4HloH05n6EoRCoACngQBGIsDhrRKNDiy0fB2OjtLN1d3wUKNHlBFhCjm+Es86QINVmwXKxkxBlsbGrAo3B+IEMRoQUCfXG1kFejnuCecuz4dPtc/gOo44uFbBwid8o5K5DLJreEur7cvmXTEBiFpmXIcMVYiDB3VZNx1r2NXh99sInjuaHPP7mnTx5lPVyX/MlAUyg65b4ORniNm+4xlrhOEVAmgXO9Dz3aHOmzDzf1Fx8/0MfszN5b74Wd8zDRh6V+RKAtFSU2JOehW9QHU7ud1UVScMQYTHhH7DZuH53jzB/p+e6J9k8u23/F6i5lJuX2R2UovYaCQWsoZCNmcrjMMuf6edOO273O+wcKzHeD0d9uzfR8A1LfSWbRgBAYWp/JwzpqSNL2wZX835o+3zpkh+xE/jmk02nVbOg0RFbuR4w3NZ6YT65fVFs6IqDJAmM7V8WplWlOXkQocqdkGkcoQbDRaNT+mGnz/r32R13tGJ1dSOMz6BsXoirDN7LfuyTS1/rs0NAStx6ItwwRoY5FYj8Za7y+Ju/Q2tGvGdobeB8RIqUcqUFEaHWtaBgRvAt10DxDfw5V5AXbDsenrw9O2B0919HFTGezggsoEYjNnNYH98MgrhsZSoLXkmiKW0HbCeEvrIwWGJfV7umATChLBtuPk4tBO0dX+hIH4VcsEp+8Om725ZSDy0FjyvVKqVNELKFSl5mrtUu0KsljGlS1lPNCbhES55wl0FmmSqHtqpEo10ndWKWfAGuqk4lq7sTUy7ukgTYMFcQRWQGIdkB8d/8jUQDSwys1+F2aLCHk1DIQGnLWwAZE6UfyH38VxxMFgBIwF4SrOc71CrJFVrsTr/2t+fJ9VUI/Av2YLaTVr9jYDm4fXciyezW4Xcn6Y1k3VHA0ZDxs6m/S5BfyCl0h+Hu7PaR8LZ9ui2Ya3RY47TOU7HxadHFVdTULzfFYK+P1+KSKPldsc0HuBSRsaQFTEGr5LlLr59pkpEnK87UUvxzdz6ct8x2PhB7liFhXKOvWZYW9lfyNUZc1LIlZ6chvLH738jtIAStJDYQQWMZDNYAqBFUiqtVVK4UQ207RnEZO8dldlHqUt5ROXsHtHM/arxI82TrQ11v7erazyyR3rMvpXBHUQ8knwBJnVajgMBoWCHIlLuSwaqAz85JxfKI5yIsF73FoNteSPnw41ucf39fnP3ikzz4e6dEDaTyR6AZKttB0MQdrbSAumtUSglRqsOAIhZmKiVl6sLmmH37yUH/J7u4PP17Xw82sjlX2wIRa5kUxdPQt0bekoFLY2qi2flp/QKiIoP2knLMyXt6U3dyTExy4vSPt7O7p4PhC/qM30KlmynV9K5uyqKt2LY0i0UHNMETV8mKCX0aun3Ed/hFBou4KiN7cCR4bGDV5SZVxOT44rG30wrZJOJgJ6ECSMPwMXqxVtHMiPd1f6MvXR+zA7uvJy/129Hx0fKYZ27ReaPSMv2OSyKYVeEEBvtrGTKPQI27AadPYNmpglb9ADmxwi6pSlzXCQVvf3NT9+/fbEXpz1Eadvu/Xkma1kcF09rfCGxsbMqyvrzfZC/gASzXgtZmejruC6zr8JqSUYPMSIkJTZuvj40vtH15o93CmnYNL+RcCvPNUYKrVvOvhU5ZCXEWq2IkyZJmfqLjqsou8kHIkIKtDLsZ9UspVXtTiEzTZ2mc6fLaDE/viRF88e62vn27pxasdHRyeaIY+526k0WiioOEaWRFBo6BmYPUaWoYfaYmbbKcaJGxbkNHA9dWLTqiyEKg9cRydMh5JhMr5Fn5w1SUYUUQ4uIM/ewoE8lcV8D2nXpaflHuFgbRlSMh8ocRSJ4psv7J8JQQLcJT6CRudU+J9okoCb2jKnHd0fIr9P9Dr3WPtYgNPOK30N+ZB1b7P6pqcSymqbAARI+qqXRQRTesf4koh2pQiZFEWXccOhC6v5jo5udLR8ZVOLy4159RLXNb9iJAw/k13VeknExWzbGA/pKTCaq6iP4oOPRxpsjbaX5/kn2+MP2aZCZJ33Gko0ExpLSLSO97/1izqtTJm0G1omXeP7wUFSkiWu8JoHSdALLWE6tQbqKSta4kKSaExdTsyEkUWILATu4sT+2z3TL9il+TZ7qm22JH0H3ZNLe8p1KesnJJSUJl6ljsrRrASzDRgSLSMF3/QAAAQAElEQVQjjEIROx7K9C+xs0MD7F6Oc9VH90f6EU7n55/eY1d2XZsbUs70mXo+4i7gsqI13LTxzTtzLBTgHxahAcUL6q310kcPxvrRx5v67IOxPtgMrY8KTnpVog/BhJYSExjIvFMUrOUDKrmu6oBCg8TvUkiAlb5CJx/dnl9c6RgP9vDkTAcnFzpmR4mkIif6HRL0qBgCbjAIykpaoiMSwD/8nWivjeUbTZVlb8RQGK3kndaVnKRa4ae0Nu61xuKiZIlNBz3dOdfPn+3Ku2VfsyO/dXTJmBe6tAcP/g4ZGKdOEUFKN6FuXRHR8iPehJX2msPFjp35ayd2vDbRxr17uvfgfvuVgjFnz6ZruYXr+xqNiDZ0083Rros2uZhGK+j7HhmEcZR0OQPR33hHhLJCESEp2s7rWftedqGvXx/rBSuZg9O5Bl4zn2mEochdQUcGFSZBIWuJuuRI6BEo0EOJNZGsA3RTIxTak3wgK94ROmbmf7U/Yxf2RL94fqhfvTjUa7zag5Nz+Q9rZgjlQK9E+Rr0DvwJvRJ6TiM3t8dncEZE1RsIhetT3mGg71BLgTOjvKboJlI/ZjcW6LK8g6egDqC7672lwEoWbN+EzKljIgAq8ZpH8pF6ZR4qrQDDxNaL+SWaNZRqJGKJF9e35ScykhRKyF8Qn6MIpz6d20c3tk84PTiT//h1kMS6S5kmicp9qTh1FYx9kkLLy7bZ4FQhE6mlXclx5/2h4PYCQxkCY5ZSJ7Qx5P+p0vPU3v6RjpmvrtiQ8acCCcX0mNR6RgdFH6jrGDuqJOg5+BYsUsW4IydOT7uX41H58r/4P/8v5xR/551SVmaLaMTb4CL4424P7I/DcFf7/aNApcsARl0oa0VICci7vut1SLBSJhf1qlRljg830wIv9vJKHJ0vmMQu5aO+Lznye8aEtsdR4zSSEjsYue9kOQ3KF1Z5K3xCm4zTaQMqRWudEoakIuRFIR/ZT1CkRxtZP/pwUz/74UP9xWcP9dHDkVjUypPgwG5f9UyYwdBhYCKB5+3b7QRZERnDQQzDkwnWe+nRhvTxg6xPHqQGHz7o9GC90wjDlqNXLUkV4lQNKtV6WcD05r5tWGz4qpIGMq8Y7/HZVNt7J3q5faTXhzh2VwscgIoxgsCMv9YK7kF0BaVWA9PCoJYbZk8DiToN9MddEAOsEmEDaRXIl9s2FBK3wa0X+hwYdL+PkDiNwlmVXuxe6Bcv9vR3T3cJD/R0j7GyA3GJB1xwDgRNWnMCYym0B7ZSCWnk+vZ7keek6eIwIqQUigillJS6ThN2Ff097MPHj7SJIztZW1PgZIgLcvKUW2nh9/mByMoA6ZRzUo/zakd2o/0s2bpG7Ggn6FaEDIbksrdBXCs+OFyBkIEOPqhb0wVHkK8P2SllAfvFi329PDjV6XSBpog2gWReL6gCr0PwUMqRlFNS01IY1ibxgfYrUCTUhl1W6Ywjzh12h/wpwb/7ekd/92xPX20dy/8j4AWCZ4cjurGUcjuuXQxFzWGm3xHB8/pGpppskbQD651eQ6GXRRVZqaqRVNUBPbkj1TRRNCd2TXW0xvFzrwWex4J+uw6o2h0RTTYjoqXvHu8PBQo8F1JYAUWWnVcx9xTsvmWrIFeWi1IDG10VSIoarMaYNPAOYWnvl/rhd6GceiXqX3FU74XX8n+Z8xxwwbG92oUotbAwiRmCOSx3LevXP9zer3/7O73xHFyGBbK+oI+MCEX0XsMJxyn76Js/BTs6vdAlp5L4mcoZXc1i/Dx4NnrJFzQJMfbQ4M2hYgp1Sn2quVt8keZXOy716yDl6NiN9poXrL+u1O+RH0Fvfo/yd0XfcwpEfWsA79QNRII5BiFdFrUIG5zyJFZT5hg/cGIWWv5+6rmeX/+V5j7OGxspqihznowUOWMqchNWO0DGcRsimEQaZJQrNAyDKseFPr6ejELeif0hTuyPPtrQX3x8T589XtfGREyO0mI+03BtCEQrKTIvouERl9uLt4dLeTGusI5qlKS1TtocseOLM/vDjyb6+OFEDzZ7jVHg+XyuOROzF+RJ1AEiQr6WhmuJ3MbOQM+ZALOSjSFO8AV1tw/O9Hz3qH3f529FmdYVKanrkjJOepIEBeiTbiZisv6B7mV/PZF/s4EVneL6hWnnaJBhqK2joYG+D9AZG61TFjKvDxft1wi+wNH45de7erF/puWvNVAhj5Vyr2xZMO3cfMFxsHAZ+a8B07bg8NppaHGXo91u1LddWDuw7a/xJxPoDfXo41tlXf57CqaXhx4BUYiY1I6ORqP2TbE/MTD047EiApkr8mcb1jvTnCo3d0Qgl2aaWlhx89qOfM+ElTtdlaTD87le7p3p2e5J+6UODiLkiVFZyuh+RMjKGkXo9hKPuGAnOhDqxgkgP0v4pzqfSWwIaf+46BULoq9eH+mLl3vs+h6RPlX7FneQUj9RNxqrMhUWDxItSik1vZYVVtJKpsWVFDy5KVt4XwkXOA92nBcIt2V6gZxW5LXgIA/IbsWZLc25GWmROtyYgALRaAGmu/s9pUBEKCKE74X8iDAk7HWF94LvxTy3XCFTRVWeIy0vlFK7nEEkIposNFuJXROQFU3uE7h8Ium/kXixd9zs4jZHV5fshaAKiqyGNzKSmYRuMHsMlRYrGNRA19ffV+B+0pxQE4BG6UMh8MnG+dWg47NBhxj1Eybw2Rwlo+FEmURvAh1RRQcggucPLwqdn6r7XliAJlXKrY1HJ8P84r/e0L3f7MjWEhGJfwS08wffrm4wglXo+B189ymQGGJYGQ3EfUf1UwoLKvGCUhJV4hGtgrhCcwqcMdnsH8/0fOtET3Bg/D2kHVqv6mbKKtYUb5kSRoCAmgmNyRzvswqToqDzoQFjMahrYaWeuCrOaRqmus/R5I8+3NC/9+NP9M9/+on8U1ufPFjT5ljC/xOzL/PVghpSUeCgVlW0LrAQ1022d36k6ucSKgPCZKgWUV9Kc2lEfx7fG+vHP3ysn3zu728faBMPN4aFZrOFBma7xESWc14ioUVHIkJq7REKfLTT9yPlfkx21uWsavf4XC92jtpkv3s81Tk7TTMMlqgSSrJBEPgCM9A6pF930eFf9+r3yP8mFpufBvQ9DBSgazKka7zmf5BRedRupPMhtH1U9XTrQk/YiX26dYgTcyb/709X7NJNh6RBvSr8DZyDBO0iArZXtTbqNWKCVbqGKE/G9V20LOSFk7/zvHfvnh4+fKjNhw+0dm9THTuKJQeUe1NvwDm5rv6dD8wbwzcHajoKGXe+yWFRg6VK7L720Gzj/j1tQL/J+hp5nUwzg+sZXO82RMCYWxnBQWSm4ZQSOixdweuTi6IdZNs24PXBuQ6IX1yIhaYUEaKoZDR0pLJQFbun4mKu12gi1V7CHwbHoK+3zvTLZ0f62ye7+uXXR8jYmXbZ9T25muuSuotKuykrrHfYjIgAf6dMnyJCdjjEFUgGJeVTpNVfrLsLN/IGcaoogWwO3UhltK5hvKYy2SA+VkGHi/N5XyNpBaB+5x0Rioh3vrvL/POhQMKsGNyjUNaA0FsOqm07CxjBc4N3ZYfG+yyqwFtxFeDtO2LFc94hXAndSykpcqchos0BB2zubHMi9/LwTDuHpzo5l/xJ3gBil0uUtWH0YlLIrVqL0gqzuAoJA9E/6s7IcgKXV3xun0NSnc8KmxKlbUydXhZd4sQumP8ZkVbzk9CVBjWp9YM503qFGok9hwZ+n6N8nWP23/7f//V/wjbHr+9qonK9ft3CleJe5/1OQUTclIt4E7/JvIt8JylgBUbXrDNtfInnN9MWckRVQlBrO0pvYoZAS/5r5L3zQa9Opvqa4/Ivnu/L8HLnBOVcaIGEd+xGdkyaGbkKdj6snAYL+21ZrShGQakWTErFq2Hi7ssoBm32gz651+lnP3ikf/9nn+lf/PQz/eiT+3p8P3CPpOTFIorW4SilyOh9yE6sHA+9uQrRZfeJOFHU96HEIO3Ilrnkn3LqMBwP2eb94ccP9Zc//lSf/+ChHj9gxycXfEu8dtpSu6I9/YgIajkGGF8yNSXvDnmcnquvMBDHp1Nt7Z/iyJ7qxe6x9nBsTzBsF6Bd0KWhGmeCvkG/kr59+f0qlwqr6B8ULnEV0/4d9S0fkmzjGkSVclwXdEj3TqDZi4OZ/t3XW/rv/uZL/Zu/e6Ivn2/rkNVNYcWuNFKAvzKuAp9MC9PaaccTdIowMn3rioCmtTK5LMeZuk4jdl39LewHH32oj3/wqeyI2QnLbaEk0YyoRhiE8S2c38cM08Ngeg8IYluUktFBz/WNDfkP48Y4sv14pNx3Te5yzvJ711nRLCIaTSOiZQWMrJyACLtQiQ8yrxI7s2qT4B5Hky9fnWh750KHhzNdXlHCMpSTclcVXjWiS7YFxSFoFwAbQO23aZ+hHz9nV/9vvtjS3/zylX71dEev98/ZhQUPctXjaIYnfeSLYamAqCIvoSKHwtEVNsfpRP9Evju+kmvHDRFJthcVe2FnteLALNixLuAv44nKeEMDC9JF6lQoW1iAEwEdnTWCa2htXscdRLz93nl38OdFgSXPkkJZviICKU4qiTQ7sdULGMIBOSs544wmWJ9Ur1lbka8alXRRIFgr8HwZyFyoyHFxVeR0Rkvn00G7HNdvc1r17PUB88EJO58DzuwgRFA9tizlLESNWqJWIazA3/Ptfrv/tWqOrlwtJM9D3o09w4H1d7IzFHIxBDaY9sP9MIghVVFdESFf4YTHSmJp58mvQ6l1+m8nOLNk/8Y7BWUpjW8wwBMISqdcI0MIK7bjBl46WCp4iy0fzjcsU3fP7x8FogljZuCWxYycWl7RySaopS6USBjQKFnRDPhkOr5caJvjh6/9TeSrI33JTtwrnLQjjiPmrOK6SFpnQvB3rWp//X8lTtBl2ay8KwCyDlr6wKQ6RM8kmHXFmeJssVDFs1zriuzE/uVH6/r3Pn+gf/75Q/3lDzp9cE9K9LVMiwypYozCo+gYT6/AxWVe07U6tLFESAbduopQyCxV3g1D1YDi1nlo1PX64EGvH3x4X599dE8fPx7r0f1e99Z7Jby5BeelZUgNU6URdPAmjjK2STUiaL8qo4uZ7aZCiUvGdnoO3dipssP/bGtf26zMvTPLEHDUMn0MGUeE61Pp+nYfaarhpLsyXL/6g4MClko7svPtEEy2G7VZo0I2NgUDFQwVn5O33FXsrhUdnC70Ym/efh/3Vy9P9KsX+/rq1Z52OTKbY/zGozWN4H/fdeqgWUbAzO9ixoAmIjc6EVXEcjRFldZowJnA4MmAd2Ea4mStbay3n9e6x06snbD1zTX14446Ahd1we3dA6re4HT8m1BpzvDN/O9aOiKQF2jDwDxeA0yVeZl7KY9CYxYHa+vr8qJgnbAb9Y2eA8Lm8gaqQ1+40zzG2vTJiHucUqZ1BTuzI+rBUgWIa4z0eudML7bP9PUzduh3znU5Rbb7PuESPwAAEABJREFUXoERqHmhjG53fSjnLPdpxkR6dCltHQ0sjE/0xatj+Y8Fn2wdyX88und8qUt2YmvJrc54PJad7eTBSHSnKtHnFQSj6JCnZBmqLlAoMwB1CSUIAfAJ21Ppd8kjzenjop9owfbwgCPr9OB3kcCYGHuiHQPdNl5Q+44IBw2aTSilxe8ef74UiMitc+bXChALSw0SDT+7XupG8uKmQT9SSdgt+D4gV5ZbxZLPngMW5C2YM4WkON/fuxqvGylKEu1V8F0xd/h72Zeczn31Ykf7J1eq6MEgqVCso13jQzrJeXNXoreB5G+8gyG4AGohxw1OG1IKpY7xE4oxzZib/GsK/g3m4/MpTnvfaJDpi3XMdttjibhGKvp6LeOmWQS9paGckmaXFxolHS0uT/+b/8Vf/+8OKPob71RrWaSIi67rBkDZxMC79kTo+G+szcuIN50iiWKbTPrWoHV3fXcpYD0EEqzH31CySBAvODPBTokHXp2ZMeSEyLtOLqccJ1/olxwl/+LVob5isvE3Pxd+yaSQU6dMWbFjk8DTRZFxq96eSIScuTFCWaHAz6w5G3Bihxk5U33ycKSffnpf/+wvPtCPP7ynRxw9jqlCaSuKiCrxL0omnqUKDtKg0TevVraSS194qhJWFI+hE6eqdSGyAjAtxIv7G0kfPVrT55/c008+e6iPP2DCHydsVNV8Pr9xOBPKu8QpRQSgdiXirQ0UPhiRUq85fTw8u9KrneP2+7Jb7DJ5B9OLA7ouSKfIHgedpY82bsTooBre5ELgCGX9MZdphLlYjp0GGG5Dl1KSISJaOiIESRSJLoTk46ej00u9Ysfsb77a0b97uq+vXh9r53TG0XJWVYcdUXN8An5jpKBXUdCGEUaEbPgMSiAk0zQiYHzRwOk5chARSjjCk/W19sdc9x891P0HD7SGw5VHnXzBQgcNKuVb5O7xTgpExE2+6VZIBZPZGPquszu7trkhO4jmy8KLSQqZFxRrfIl4Uz8i4CkY0O+qAb7PlVDyyElzmHvGDuxL7MIrnNgddu2POL2Z4qx6ok45K7pQj/ObCOeg2T8t+vrlmf7uy215J9Z/LPqSBd/2ySVHnTNdDmJnKGgnKaWu9UfYp9Y/+uk+GkJFK5DjljsLXyRF8CakCgwiXjrREdU0lvp1gBAHdsGiaQFdZvRzkZIMhfpSki8v+A2O38F3kwI1pMHyguNZcGDtgBbsd4mOfENSxb4JGVuC5J3JCCrKV1FGfgLn1qmIQNQyspbbcf3x5ZVe4Mi+2jvlZO6SOVWaDuIkU8g5GK9lu1J/KXVV8g0s8fn5uwFNt4JWE4MTDhOyLeR6TrunHIUccrq6zynhMfPT5dVMSpn+BuNagpD/cOVryLlXRdftbw51oQFa1DrX5lpfx6m80tXx3/7rYBK7Lv/rgjQIN2EYrkC0AG4aLEycGSKuKkbcbn6VC108GpKV0ED07v4eUgD234zaTpwhUNJai5BTKQWrsyQ2QIW/om12R57iiP3y5ZGecHz4HGVcOmOhxCRg2bMCV5wRgSNQPoO4Ko3ZSBgnyeVNgxGBns6lcqUcc22Miz57vKa/+uEjHNmP9PmH62JDVHTE/rGYPxVK8tXwOWKgLRDJEKRXQPQb97LuTSYF8Q9VyKDLcmRCkQ/vjZoT+09+/IH+4pMH7MpmJZTVv5BQWDRSXKlNrNlRRYSygjK1gdjF8phdpvNRlXp5xevV+JfPd/WM3Wx/93c2bU0qZYch67CuL0gmw4qGmTbS9TtJf3jMtKK2cS/BGYWcQnsVElRV2nLuglw24XV8UXFiz/Tk+YF+wXGvd2LNf//xWgkcAWghJfgzMP6igFEJgoaqECPpehA1iIJb11dEKCJaitZbWEn341H73dMHOLDNicXZyiMMLEXZRKefrWira7oYTJvbsCzx3Xuuxvi7jCwCgl0XNN1WEDlpgiN7j13uBw8fyn8417F4MA8GhMJQXRXmRTiyRBIRyEeovWO+MZ8zxyQ5R1vgnZ1f6fXBmbYOLgin2uf0hnmy2RAv5gwz0OHviiJM6qf6+ZM9/dtf7SBXh/J/pHKE93qJ/gw4u7lP8g5Sol1PjTEs+yF6YQhCg3MdNpmz4CJvVTTEiwEnpKjTEFkFOR1wYIe8LvVrCnZftbauMhqrduPmvC6SKGvsWo6TNhpewiVGkN7d7z0FsFa6DZ7zsFYylJQUeSwhE8ojVWSmIDtkqpVDR6wrFYFw+QaOA/7UQMFb5kGfSOWcFRGazWays+jPzF6xkWEd8fx5wRzgT8zwYVWRUcttBIhuUfjt1K0X74jStbdynfZc5LDwJnMiUtH/Rck6vRi0y8JxZ/9MR2eXumIhmxj7Cij+rTtVyfOUcZaoyjk0xjY/vjderKXZ327ky2ffqvSOjBSpgKPOcGKLd4hIyEbIIXnfqhLxbjJEhFYdJtomh2Jq6u76rlPACviG52q895hX8uCwoObTEjpG0XaO53q+e9GO/7b2ztpq8vSqaMb7yJ0yjmzXLxVWOMNCjpBxo1SljCMR0eTNbRcmwWEx590Vjs9Mk27Q43tZ/nWCH3Ks/6OPH+hTdkX9h12BUzTMZ1rM5losqnwZh8PCw0CwvK9FfdW2DUoD3q7qRE1avScqY6S7Mmo2k5WwKhtMop89WtePP32gzz++pw/vjcVpNoSay3oGunY7bmiJ64fToQL1AiXP6vuxMit8f3d0ile4czjT68Opdg7PdXA8iIVwW5W7f20sGBKIotuXjQcoJTra4rdf/h5xjxvSM4brStAWpMtECqlBajShq2Khru3Dohe7p83JaLvwh5cci13oclroUs/YPL5x463lJtxH3iyRthG1qMfXIjxMI4PloAEtum7ue43XJvI3nO3Ymx3DEekEP+yEzVlEuJ4BNO1GrJgoWvTucYsCpouTEeGggSezxWKQedGjr3Zm7cR6Z9Z07nBmI5blb9O4Vb5+1MZSdOi6XEQoJ8nO7xW4L9jqOWYbdgfBfo23unNUdXgqdlirzqZVRyyKto7mevrqWE9eHOorFsYvt8+0d3TVJtZBIOt69aORepSu6xKyJcS0qiAEluFlD8l7x+2xVYUGVda/GSAeWUPqcVTHGvqJ/BmB/7hL/Zoquhldr9ZIym8w4owIOU5VYGuDltM87u73lgK/vuMJXnuqWsDtigzWjEw0+ViTPzPxAsjObKVQ9RwHKuuI5Y2oVJP8rtkzjKzfJXB1wRMd8bs5k8zlvMNprO1zrO39C2xpEaqC/kg55wZBHdGfsMKCnOo8f7/7dh33xWAMJfEEikJX6OPh0bn2Dk7lRah/uzlQgYxCp9RRIjNXJqadoFIBpIoOZmV53EVVqa+arHVsQnW7Mb/4//zw4x+8bgV/y4PFIbNNxND3fU2JRiBaRLRqCzzqiGW8ZVw/It7Oiwi5boZwDknq7vruUwAdVI0qbLOaICIW3uQwWAZy7pRwJmoO1Eji5EF2Yr9+fdp+lPyrl8dtBXfKzgv+nhJHcSkJWYJ2WPzIJGRY1q/Fcb8LBTgNiQpW9mF6oTI905qm+mgz6a9+cF///Ccf66eff6hPHm9oMqYetw1AMc7oVSJav8kWUSnULmyIVnGGR2nXAKqWlwtcA91ULmRT1zQY6OKCOD6S6qwok3mPnSD36bOHa/rswzV98miiB5u91tiuxaeisjA8RUXQEmNjIxGk0HK6UeRfZmhAKiIUgUFgIi0x0tXQ64Aj15csCLxDu3s4iBMn15YnbiUpwnXULtC30I9K3xz+MVCrmp9sOrnfBvPEDkPuQxm6zyWdXEkvDxbw/Ug/f3qgL16e6MXelY6wulfTOeMPVcZVgw4nj69TYPwG+mgARbsrDoFBbYRQzB1ob8gpRXN2LiwPdqL8veZDdggfPXok78TaoU04MqCk09zIjvt7XR06rWJ34YoCEcvYAJ8t5iuwo7mA3g6dZzlL0JN5RGtrazLtHZoPEfAWPpkvK3o7rFQq8LuyyykgKStYuPhdRChhD2bw+WQ21evjExa+B/rq9SELoRkLogWTtvT17mX7zw3+5uvX+iWnE96dOr5Y6AolXNBp/2ciK3zXQ4HPsQRETb/hKoFMAYMqk29+48R6V62bqI7WNEzWgU35e9g5wj4wjsI4jNY6YciVnGtggLwq10Bwd7/fFPA8wAjM54DHBqSGnOVt2RuQ8YJNa45r7iXkZyAs2HCRH9g9oQs3QF4NC2dqzmzUpIQ+NIzoR5tzSHfI4FwjHV1W2f5/tbWnF1sHOjiZa8Yk3NZTTDDWS/fDYBxUlQGVdPJ3Apc13C5cg5FeA1Od/Ade+0eXOLJnOjk9Z9f4inaqEkNxH1z3TR+CeaPIdOsyjizIF/6tWVWtjbvFOM+/XB+Vf/O///F/dqXf4Uqz+WI+vbq8pKH2jezK2ESEMg3oN1wRQUeX4GKua6BP5AsI3V3fbQoMsHhAs+zArUaKWCgQ3iboVWLzsynbnv8KefuEnZOD9jnBy91zVnELBFqaeMekz0Jj27HiUo6oHOThdKp2asqdSNPQwB6JwW14RZvqQutp0If3O/lTgn/+k0/1L/7qh/rJDx/rwf0RsiicJSYkOhY4SK4n0ItHxRMtQcxAv0Hf7mASTYBugGyMiss2IGlFNBCVXB9ooZUAWEuh9U7CbxV+LP0b6QcfbeqjD9Z0f2Os8WQkX140esyOG5YKj6LTdoSRSoUxDnjIlQYSY+i8G8RR/CmqvrVzrKcvdrT1eldHJzNqSZBUNiKu3vq7RGP0GMgW/NEPhidDQATTKiIUETJ9LRv+TOrwQnq1fykb2l8+3caR3dHT7Qvtnc60wNno4Om475WpZxoMjNFhhX41YAgNGJ9h1eH2jverdAsplxhwYLdGk0n7Waibb2L9OQHyVShIk61/7nhEkHN3/6EUaPSGhGZFEZKZk/rJuH3K4d1Z/9SZnVnz64anLizJeVVdcxKlhNxkkZCGokhV/vwjjXvNka2Dyws93z/Qk5e7+urFgZ69PNPXLy/0777c1f/4q1f6my9eyj/btn9+qRmTPciUc4dtSQ1UYtkebbtdxUAPCiB63YKbh98XyhUErtKvggwWZLSgcyWPVP2942iiOp7IP6+1QNEWOLGLyDi7iXYCpG5XLGSvoYhJuzQQlxdjBqJ393eJAsgqksaIitQW3YgC8jN4gWMZYse+ID/RscJHZmR7hdyIq1jWGmQq4dwRD95FBMXQD3EhlxX9yJHUIYsDc6NPJvwLBs9f7erZ6x1t7x3qHOfWEq63Lvr0Vvq3J2gaeaY7dVnW6dT6HC2DruhqLp1h4/1H2sdMRqdnl7qYzjTjlDRMj1TVwqaDy3olFfKWcY9szqapNyFQVm1ujI/Xx/X/++/95edP/tW/aora2vpNj/Tg4b2jYaivSy3nOUNASluRI0LusH6HyxOPv9m4urrSdDrVgiMh6E3936HyXZH3lgIVIS0o64BTueB4pCKXLDRlcNN/T0QAABAASURBVNwOw/nlTLuHJ3rxakdfP38tf9P51asjjsOvOAIJhbJ6dsnGfaeOUCpqH32zui2eYqLjaaUGHEexK7LpSdGfwhgS6Y21kT794IH+6Y8+1r/8y8/0T3/8iX70yYYe3kvCboBT7NZVDeEWpEqInVDNVaJNG50WOv4W+HAIpXMxSq7uVRIdte5dZ1MuLSQc6qa49AvyqCvSmAprIX10b6LPf/BYf/HDD/XpJw/ZvRqjJ+nGebfORVCQPkQ4FPhLA+ulwY1ldDUwhIVdWX8Xtct566utHb3c2tXB0ZGuLufyH8BgO2SwPrpe+AEkwH0j+KNu4zUN7ITaYTFUkF9cLXR4NNULFi5fPnutL56+xAHZaTtqz/fOtXO60MUsKUfShJ1b89/xNj4QVJhjIyneO96AzptvRTbRBQM7iGfjZeSkEQ6FdwLv3bun+/fvy9/Ebm5uQuM1ZCvaOC03pVTqLbkdEbQUiqplRlmGTt8Gct+6r4u9lfddSqzGtwrNF8PtMUaElJi2Q02//C4jl+PxuDmy5sFqV9bvVvUjQhGGLMHfYn6305ZEPnnwJyKU+6RuvVcZJ12UuXZPz+RTh69e7OnJ1/v68umhvvj6RF88P9aLnTPZiZ1jh1JX0fnQeJSVEzhwlpN6RcGWWIDgfkX4i+XIwqskX35VVOWw0i9DUVCa96TVgaMfK1hAirAC/h52wc7sgt3jgbFXcHmcNivW+45da0PGngWNGPxfdRaEqzhB3t39D0qBfzTkZidsfWd7Ta6QjUhZqR8hQ4ZeiXQENdEBIWuqWU2GIisiKRwqY/95a70wSMq8s61NeawpuuO/mdjZP9Xr1wfa3jnQ/uGhjk8GnEnJp50RoZSSfCGSMjj+24BqrYhl2hGnjcbg9BV2/vjkUrv7x9o/ONEpJ2zTeUVnbFCBqPJcuGxZ2Ozqag3szHreQDU0nw9oIyNPqXZ9fJ1V/pv/6C8f/dZfK9D1lf7Zzzb3708mX6Y6vGCg8xQmYG4NFn/kR8GIUFNu4qs76Kq30UsZcFwXumIv25PX1bSwAwfb6G/rfKxqiBrkwKhkZGTfekXq7v7zoQDM07vg7R4GfEwUswyII10LLLZc2HQJ5tqRYoGmnaOZnuHQfL11zIRzop3jS/nXCWrulxNgU2JxpSZ3RBQRStFJrR9SRChLQFAmUMTS5G4+vVKOhR5sdPL3sH/FDqx3ZD99PNL9NYm5TJl66L9qIH/cdFtBv1Pw4vr2xHYdbcGtV6Joy/Oj3H5BBt3iKSWkW0yOESErObrU+rzAm7fRMNhPv+9+fripv2BX9rMPN7TWFSXqVdOvGk9WNHqkVl9cgypKzpjdcS3z3UbOoQQNTeczjlN3IfYeZ/gH53OdTgd0Uo18NhTmE81IQVaSQCNlQgiRwL8Ccm7u1txN6k1kVdZhDDMQDqIr6nE80khaMI7Di6JXB+f68uWBnjzflxcvPvY9PJnq7HKhKYUqtmagcxGhiGgN0B2Zdjnnmzy/8Fu/W8HKsDo0RIS60UhrGxvavH9P6w/utZ+DGuFU5VESTen2eCp9LGaKkd/B702BCHOEalasgghAT1KNdyP4MFlbawuIfjySeUkRv24QEY23EcvQ/Gu8gEGxkn3wRvCeGrUEE3LRBYuzg9NLbR9daYsd/he752qyflV0NYSqslLkhjtHkkHgkVdE1kPKBPijlXGHC9gl2y1ZfyV0T+1ymwP9WVC+pJEGdtJqxw5sP5a/iR2ILzqc7JRV6WcFZ4lWVaLOdexbgVtdZq4KL1N3z/efAm94+2YsEW/4bPmoOUk4n7UfqVimMiHz3EC5YqOEkQ5kMQEBQkOtIcujoSgpYfwNOSXlHK2xGc7jCfrhOWCL4/2tg6v2dxOXmGebuVY+ErWLrG+1tmq/4eEChmWRVR26ib4IPMv8k4uZ9o6n7AIfa+/oTKc06G9jm2bRHsqxLHjrWT0e0sYeOYMs1JxtEa/DeUzP/9t8tv83/8f/+CdTiv1Od/rx1//xLK7OX4y67quIuCo0PgerDQskV2Jnt+DQtoGgtEUhMtUzK3eqIsBxneuCievgdK7Ds0GzoRObsq0D7meEKEmSsBBURtBWrMQ9wRLc3X8iCpj+t6FxCp6rwVyR4FiLFwX8a0BfW3YhAqPHSsoJaWHSqORxy/815M5B0bOdS5yYC/3q+QlOzYlecc58hpM1IEuZo7mwQqdeZGk6p/UYKdg9YWNFdo4TRw5dnSsNyHSZqUNxvRItTBaW0T4Nuj+R/vKHH+h/9k9/1H6d4IeP1/RwLHWD+9fQEJEQbZSYUBJomLTcUxL0P8B3G0Ra5JfoZKhULqRd2hDXjwURFsROgS8pijMA50SodKGLoerSjluSNunrDx4m/eyjiX76Qdanj8ZiM1njnDSKXtUIWexlHNSiSjeCo9XQAI3s+ENixlCVmsGbMU8voN1CZ/DhiEXkNnr4Gj3cPi06OpcuL6VMXzqAjU/ZqM2Z2FFRLaCdf2s30G+xIA2Yl2iTou1ZiDDsFq/Efd/QjfKum9KM7CsaKTIdWKALH0Mv9hf62+en+rdPjvXzFyccCZ/Kf6wzHUJ932uM08tJvzqMOd1ht7y0cUWEBPMrfUruT60K2grHkYwESIk2l5CQuw7HaTSZ4MSua/PRAz366EPde/RQeTxSxUBhzuTfGAWVXD7TRlSpOTpgqkGTvwUo9ta9bP2trO9UYjU+08lx08zg+Aqc7nNq3BCC5TkCdgjRVbc21nhjXf3aRP06AC8iZwXlG6EsyPBV8DWnqpQDOUMGoiiBJClLTM55HkroRD/05Iybjdg7PtezgyO95OTh4PxE5p934kcc90ftMF1ZsUgqrPAyvYtIiogG4nI/C8JaqVhZIq5gqQNSVJcH2MmtGecVGEb3NEw2tTCM1zTtx1owUONKjMOQK32HYBkQF+jFyDTQvsHxSly8SLRhoNjd/T5TAHl192EpbE2qshwHWUmINakiy5WhyUXKqujBgDM7dGPN+jXN2eFfkFeolsSmAPNd1JkSNtDyBTLsP29aGcKGdUDlsL3zS+aNQT2yX/KaDmZjPTsa9OXOlb54faYtFntWtaii1qARdrdiXxe1ChFUkURU7msi0UKXpUzVgvEUtU2eJreUpcy4k7osXV3NtH9c9HQLfXx9wonJhc6ZhxbocsJBF7qHWRBDQqeKUjAh00ClzQXaXNGv6eIS/FUu30GP+133enG8/9/+p//hP9mOCBel9G+/07/+11FqisPz45PtUExz16lEMDiQp7cRmKilZaU28Lh+X6DUdJCm04pTK5zYWJbKBC1awCkxn5OxvN1FwzJ19/xzoEBpvHq7J+b5Kud2HBER843sDPTIzKTvlXAa7DAcnUhbews93znV01fH7Maeamv/CqGf6exijuNVFBHKCHwotXjEMswKRbRceUILBD/n3MpaAa+uLjS9xENj0tiYdPr40YZ+/OlD/fTTB+zIbujTRyP5W9RJlnqMTKhodXl81gwbHfGu5deEdl5Dy7j1uPWu0M9bb95EwdMUnRy62nCF65F2ezYYC/q6YEzuSQpprZMeszP7Azr62YfrjGFND9ZHGoGgYgjm8zk6NNBzDKMrgMs3rx0oVAmNTUoYB+t7zR3zftLJ5dB+rujlzom29q50hiPLZq8yQ2yOY1AVzKir3K9EvVBShF8k+u9QN5cNUaW5N0CCt0HRDP96DGhggKaL0MFpZeEy15cvzuUfoX+xfY4MnMm/qnDILqy/pSoQP6WEQc0aT3r5KrTvkFcOGqxsw9KZFeyqzSYVOmQQV+SkjNyN1yZa39yQv8lcZ0d2vL4m7wR2oyzjNFD8rZvuX7f6VvZd4vekgPlkSAroiWTGUoQsTonZboIzu7a+LofmSURoGIYGSz5ajm+Dbq5AjwwZpxNOw3/qEvdcc8Hq5Hy6QE+qLP9e3I77iRymhILdYHGk+iG5o/KVtOpvBB121jVYVly6pKzCIks4rGW0Joe1G6vkvuUXbJ51ztUS+tSAiisddb6h4aOJVeg80foyvHuuKPBdCasN4y3+Wh6abCAjq/mzKFQot0jIEg7fgEyJUNj6VgYnMlgcKQpkKaoh1VZH1COLu5Xjve1/Qq4TNrWADzPbNhO32JV9tX8u/0cJ5+wzVOQ8504E8pwaAVLw+OmoWyJ5c0cEZeMm7YjLkK2apKFUTbH5h6cLTlinen10iv2/0pRdiYRudKOxkvWHilFF/4cG3pBYtV9AP5qMwTWX9XaYXl3EYvY/fnRv8m92/g//8oKqv/NNl6TPHqSLslicdzl7fsNg1DaIWmnJvQZdxDIetN46BtFDSxZ5QvQ3spezKSvmWTNS4kpg5yZ2fYPiOqaG+lZ6lX8X/uNSAHY25XC45EmoKl8Digb/nQ7yInhXJWSYtZrDooQzY4gsHCPhSEkv9i71qxfb+sWzbX3xYqd913bALsrldCZ/qN6BvWc3sEfLEaMmaxnlNbSVqLHHosnhQqEFguRJpURi5w75YhW3PhpwWif62eeP9S9++ql+9qNP9MnjkR5uSONOSjg8gQNJE/rHuKCEDL+uLRueWsWY6BtKsYHD9dHjR/rpZx/qZz/4QJ99sKF1vO+UFujPHMCA1TDVZXp1MUfbAOgkrlrhkZkGLTNE7HOGL0knp1O9enWgr5/v6Ck8ODy7EidOKplKtFusvKViIw3UAWtN2ViAUENJ0QBMO1DL4LQXEoOX12SkDMIO+cA4Xg6d9s/Yfd8+1i+fbOnnXzzXk6ev9GpnX4cnZzq/vFI75YGXdvpv4HosdEvuloFm375zUqU9AxSRP0VwgYRM2PhNcFrtwPqPuh4+fCh/EzuZjDCMEkVc9A7+ASlgmW7o4ZEFxekGIWVkxHLub5UN3jU13+zAruB/Yu9PY21Lsvw+7L8i9j7n3Pm+Oee5hu6qHig2TYGkSDVImCIgWjZsNgxDkCXZECFAsg0JEmD4g1VfDNgwLECyIFOyaKlFihQpazIkUqIoSmKTzaG7uoasnN4833m+Z9w7wr8V55777nuZ2VVZmVWZVXX33f8TsWNHrIhYsWLFirX3OdfMSvGzHz5Xzl6fjfs9L9vwpMY3fK5PArOkYhH3+py+y1cbkhyNJTXWggSZKVwvWJa8nGWk7wQJ+WwsqkGu22LAdpRZaI1FObNhErIeQ1DFvKzIG6Gh8+OcA78LB8xMZnaaw+XXL8xsmo7RZ8ibgG+MfL3DFkTLnhWuRJGsoo/PJOeirEOhE5lrlQVlNokHB4fa2NjS47UtjMxD7R2PeCIoTaDCg0EWISTfJwDWnk9bkiWTUgAeOpgdxsoj5kaZI5bL2uU0eFACPdMhThI3lDf3jrSxfah96h3iybJQKdCvEILMICYO1hwWKPkVqVBPVNZoPGq4KV1aXcpXVxcfXVyM/+3XX37+9jfMyFBu/UAfwXO9dOFaWpzv9usqThq8Qa4onDG+c/b7Xrmo2uOOMhiqrm/tAAAQAElEQVR0MDsXgDPeF6rxBIXBTrlFkzmPp33INB6Q5gOBDlABhJLy6cLJ5fn5OXGgjIedqXyWUMLA+JmmY6kizG7Q+OsmkzSRhSiXuOnPb6i8v3Z7bVu3HmzpxsMtPUDAtzCuxgiEsRh0eAzcrU0xI8AYpIHSDkwoBeiFnGTsRl3GvPoE/ZaFqhE5TELc8GhmXcKj+fLlBX355cv68itXMAQ7WqpFTknIYPKf8vhd5kJSIOOP/gw0eDahmQJi/cVIpZ1RYs7p5csreuP5Vb10dVmXlmt1qqxM/33uRfqM/qClBr8yYQsaGTzK3BMwjMGKRduNumCVBsNW/qPUj9f32EDsyh/D7mPJ+iP/iSTnq++Io5kiiq/M3Sy1JkZCIrlAHCRpykIylLvkYVBogRxjko9Rhrvs+B/vjuU/p/bB3U3dvLehR5v7eAaGci+B4cnyHbq30cxKG9p2Ah+8RYmavs8ZjNpzMWITOsNiUN3tqDs3V7ywC4uLcszh+au6tWgitKWJa1ydHz9qDjCkpzLjMs5aOq2ScevOdcsYLS0vy72y7kH38fMx8rGcZnzy6fLpV2fDWdzMqMcUQlBk4Z6ilpgViY2rz5mGueN03ZhNWJrZGm4jqKEtckHmcvpaxLNIZfRSpjGJjWGrqAa6CU+Sf4mr7XaVeOLQorcyHrNEvcpBYs4FJnKgowHJLATPP8458H044HLsOM1myJIbsMiYsXGayVgjU3aZNnJakiG+HuWKO9Nrj8+QyRshFSvK5cyT8ZEOj461e3isnYORto5GwkFbXvfzpxkKURGCmTlD9kKGKaBMRVMg4sy12T2i1GBKtMXtUff67mPEbh225R31AxaB/miiIVZyy3yS57ZY6JrPF2I+3xxmJvcgC0K+GXUHaAcedEM6Xu7oN5d7zd/UP/nLPNPVJzpCyf3aiw3myC4Tm+bRDBiXqFA0wsxkZiXbNHOJlrQQKmXZdFFjUo/BBJx9hSAaORw5acYYp5AgmSjr8R8fzmt6lgMuuGIUp+BuBpwMWZlAPuYOH7uWgXUjlnmgCmO0LgpeCLCYNOIR8lD38MrdWT/Qvc0jPdrpa7ff6phHEI3VilVPbsxUyJNhyKZmJLHwOIwwMFEcRoW+ZiQWwpa8Y4R+yMKRUqP5runqSlevXVvUm88t60svXsAYnMOwlbpRsknDOoOBhLzF7ydfyLc+5ZHkSxkN/l3omJm8PwRCdxQjSxxzddQ1Zu8rl+f18pV5XVqutDAX4FOrTPtF+zMaxui/wa8IyqDIj6Byj4EyEKjAQgcbvtLxMPNIaaKN3b4ebu7y2OdIe/2JxkmyGE7GQOVgSIUtKm6JrshFgWGgGlLYWKR2THJS9HI8qo+02cfFv6y3c8yY70t3N1rdfLivm4/2dXttr/ymoT9y8l9TSBjXoaoVMA6cCZkxdYQQZGbUowI9c9BtOdwwcbTwI5M/VBVGbFdzeLQXl5e0uLRUDKXu/JwCbaOxhccJnnmZZ8ieX37GHMiGyIAZ2TZnZDAxBrkkhSD55tV/vWCejUaPcfL3mUOnlstiJn/J+MyH2ZSo35/Bs5gZYhSKDLv+iRaK/LS+7gDXT2XBRYgTkj39hQBkuUi4hzo5pvMn04GsqBQqtchorubkBmzT6RLOaYKOa0hv6UhGuJLoF7IVkccAmHon9M6Dcw78YBxwefacZobc1VKslasu6ChFgCymEIWCRMcjb5aQcYAMu7wVSDJJCfklKCczAQn1VKHrM4ZrxrF0rHsbR3q4PWAtFnNTqiDd9fXbs6L8M1UIufa54khUgGiLJVlMIQXuo3bV6QSlIB1gJT7emeje5qE294Y6xEvSqFayjjLzsaVNiYXubD/NTGZTeGP9fsOa7k9VguU0H9OD1bn83/zKLz73ib2xTo9mSZcG+5NmMnrQtsPNbhXpGu1HKUR2p55JuWSbRkuvQ2kUH9yKeEqkMd7YYbHKWxbqtgwA7SaLwdxUYMryg36exPzqHJ83B5Klj22Cj6EPOXIpFz7P6HJR+WyogtxY2TrIur9xoPIbj4+29GhjX5sHQx2NskY8026QHzdoWh94CJiZ6mCqEHoXdoeZC3mUGzhO35jMFoPGzUSj8UATwDzScxfm9eXXrulrbzyvr752Wc9f6GqlJ3WD1FFiwrfKZQZKTldnDp+Qs8uz8VnajyKc8i4V0qyFJfQ0j3c70sq8MGZ79Kurqxd7uuJfVFvqyBUNPSg891d3vC9OxY1W+XjBUydmTClYyfwyLplh8K1FqRyPE4/7J7q3sau7jzf1eGtPR/6SahCKLAjWFgVFIcmLano4PaHFctsQoApICDSW9VzoWylKOH21jZf9IYrs7Rvb+u6Nh3rn9mPdfrxb0gdN0NgqpVCzyY3oB9pFpzPjn5NNK/oBPsmO4m1BUkY+ahjm78IurC5r5cKq/HUCf63AjaMKI9tom5MlqwRTvN1+fY5PyYHvUzxnyTHL5rLq8GtP93GpGLs5DNkFNh9LK8vqYdAGVkdGlrK5wPM7zMwDmdkpPMFpOjzuMDOCUGBmp7oDcRUtUmYNI7nE+Shnpkjmw+kkIZfMlxzRHBgS5u/CdnvK9bxUz6kYFeUeMsxa2IZC4vTjmcvT9PPIOQdmHHA587iZycw8WmBGPKCw0JMNDohU1bK6VyCeWibuZQvKAnk6P1DFpezZDzMrdL0ed/T4+hBYm5MqHv9LD7eOypNRfzq6zqOzo4mE+KuupSoYF8xA6Iu1M+fkn4W8JzlIELlE88R+Tu7R3dwb687jLflT18esK4eDkXx9rzpdBaso7yXEUhHL+kWCsvcHlLh/gEwFCcOinQyH83Hy919e7v7mv/THfwn3CDc/4Rk8//afeGuy2K3vpcnklnIaO3GHwUipZPFsH4KhoXxHMG5aHY/G5V24/nCkEV4xT4fHp2UyTPLdMm1/knYaO498nhwIOchYjIzBMRriCIQOJRUJ8LGMKHMDZGXjknXUT3qwOcAbt6v376zrg3vreGR3eJzd1wAbqEWojUcmoe5IsVKWYdRIVCNDdiKWkVGPUb+oxe8n4k2yks89wMwEpmTSEhPP/83sl165pl9462V9DWP29eeWtIIH05gM1iYo0FjkDJKyEKFhNL/0wpMKpv0s0R/LR8651OOtcJi3L2V53B/vuAG+PGe6strTK/TnzZdX9fLVZS32KgzNJOdBm0IxCBO8T17STLIkP4jJssHT7JeKoVbsduVGpBuzD/GO3/F3Zh8yLnsj+StJZC95nYy3YUpD8qZBCXoJOqYKHlYYGwGFh12s/lDaRc1s7DS6t7avG/e39Pb1B/rejQe6eX9dW4dDjdlOhO6cIoaAXPOpUKQ+Qnjh/Q6ZS+KZcSP21Oltm6H0MARoVer6F7qWFovxunrhgpZWV7TE42pPrzqVnC0tdB1ezvsWaPdTxM8vPnMOOJ+dqPPcx83MZMZYF4j553elCjnq9XrFg77ohuzCfBlXnx9nMc2tQkMcZlN6RMtpZiWclUnK8np902JmyK4UmF8RWSgax18DoISB0xO5SCGojeiIWMnfhzUMWOvMS11QM38qjNvgFCJ9II/oE0LmdU3pUHMR5OnV+ec5B34YDrQWlECD3s7InJA9VV3lWKPDY5HtjNzJkp5CDpJD06PYVujTwByosVID823MOuo/x3Wfp6Q3H2zpLk/ntvYm8i9/4aeQLItpoGgs1q6Pz8AgH6LkoCK5bwizTvtHSffXduROq7vr29reP9Jg2JSMVewoMqfM28H8M2POQJOboialbGKZViY0i/I5uzDfS11rH4fx/t947WJ6oB/yCF7uG2bpwtLidkjNvfF4PEi02hWFG7N+3/igz3xOT9o4jQS/IzWsHm68Dtwji0E7obXJM3HbzGRK0/x8GvATHstBn/zyLM7jP0YOGAPgeFJlZtoweDZF4nG2jxPyqYi9gPwJ57sO+6129ke6v3WsuxuHurO+hyf2gLSB+uNUBDfWlSIFHWbTkc85F2F2Gm2TkI0oM5eQoDZHTZic/jt0IzI045HmcMOuzEVdxUv58qV5vX5tVa+BKytRi9jHvVrMxxaDD1DrVO6CDEWgEFUOuuLhSZfk64+3xuFxv/ejQmCOmHlN0xq8/z6vmOty3eShPxFfWaj03KUF+raiFy4vaKkXFOF9Zi5x8oTH+ROUAzghZ/QrMziZMURLUEFWqIOqTkfGFnpC+t7xRBs7Az3eOWaDMRKO1GLMttAIvtrnLANiwbfs2/UGtmVVVZArRIOH41ZsWqTN/ay1rQmblyPdWz/E07uvNehu7B5q52ikoY8nSrhyIzZGoUYYkQD9ID+iTGaG4gwKVomYpOk9IqK5Hijx6fDruttR3evKXx3wXyRYWFyUe2Hn5ufVmasVaCck5XxsYVSLF27K30xahtL5+aPmgMu01+HjEBhOX6DMTJwsWiqhp8dOLX/FwH9jtoOMej49c5jZaYrZ03HPb/Ykzev1+T4dZeYFMtzyuDLhWHHRri3IyGCsT07U5ckNhwYaDQ1qQqVJ3QG1Ut2VOl1ZdCOiIyaQlKuik8ocK/Ms05+MfKLDaEZi3jhNnR/nHPgYDriM+i0zYx6YR0+R0H1JphY5zchjG2u1VQex60mxo1boUPK4jGUPkbfTwkQ8nUAKBhUV2TQWBTcoA7QS8otJVt6RXds90vr2kTb3jnFGpPIF4Ja54WsATZuSgSDFp3FloVpZv1Xk3Y3Y475Y34dF52/uHWn34FjD8YQ5khTpQ6yMppj8mOrg5NHSLo942owfolIvg79muDJf/8Zqrd/4F37tDww83w+DMCv0pZ+/Mjw63Nvq1RWGbJIvCLN7XnlGScw66ddSkCnKD2/gaDJRHxfzAN+ze32mXfC7UlEEJ4NA+6eJfJ4kETs/Py8O+HiELBS+MaI+qolxbQFGjQGmU8KgMoYaG0UVhiP2irZ4TOFeWP/XkO+z23u0NdAexu1gnDF0szKDW4WIMdZKbP8Mq8aYHMlrIT2HWu41zEwerzUjS8YktmqO8hIbKqkdaQ7j6uULc/rFN57TL77+gt68tqKrSyb30NIkYbfIeJQiaLYpKKMAHBMM4mxcm8phuQSiY5oeicBB8CM+QzD4Idqa5YtxjCioJE0AukQNbVta6OGRXdWrL6zolavzurbSVTc2csWUGKSWBTbBmwY+tfDMPamO4P1MpnJYgsONcmgZtawh2qffmPaO2XQctCiyvja3B9o/zjoaJvIklFWrysYY92MpjZTyGBot7Yzy8YadxfDd3J/o3qN9vX97HQ/sI7zv23rIY6udgz7e4qDY8cU/qsGinDDWPv4hCvuYNuUMfclot9FeeXtBoC9mJj+45QF8yvCpleuUwiuMH/e8Xrx0qXhh5xYX1OOxtDHmTRL8ga9Z1JvFpTL0HM7z6AzSz8rxo+mnj6Pj46g3CLDz3Rjj3DJ2bED9kT4DKB8QY2y8bIxS5GNGy8fWzMp4+30zxsJZygAAEABJREFUYyzNo6eY5Z0l+LXj9JrsmbmFKClRP5fy15VqdEykUYHdWpUjskc9TVBqQ5HVxhf5DsYCcpR680q9OTXI74T01oKy6xGI5mzoL0FNirQvCDpeXzRBqkDnxzkHfhcOmFm563LrKBd8eNzRpIQh6HLFBGFxjS6XdU/lC4esh41FdFqURaQvVJT88Ol0HGYm8/w5I8NRIn+DMTtJEQdG1uPtQz1yhxOe1I3toTLzUZSpamgTBkWxKCiPGwWiwQ2DIOoPOhxQfnOoR2sH2tkb6KA/mupc2s90UDAmOnqf2VPixuT3tEgfRtCr2ChmBY3RD0a7vBcL8x1dWum9Nx/Gf/mP/Inn73jaDwuaOS06f9Qd15Y3ldujig66QvA7ZkZfpxCNE4ulpzPHPVCTU1l4JiyaI3bDA8IBjaXtwqZlkAQjVGicVqbpAelp5Pzzc+PAyXAyPtMmmLJydkOiYVwnKgsFyrs1aYys+k9urO1K93lccefRnvyLXf5D93uDRuNUyY3IwCwIMoU0kUErMjsc4jAzpCgUuGD7BCS5nMwJ6mxlRGoaNs8O79pKrVevLOlLL17Um8+vyt+JxTlbFhjIijlLi4N8AUrU6/C4y2eivdwstP2DLsjnprdAtGAKv/OjhbfRazAzmZlHT+FGbAhSr2Nang8YsD29eHFR11Y7urBQa6EX1YmVhBJImX7SsQwSfG1TQ7qBIJIIpVx+ZCUpw7+MUhszcP7PKfaOkzb2hnq8dciu/Ej+gv4YPsMyVTELHSqjIVOWVcxraYBti6NVGwdJs1cUbj3c1j2U2cbOSLtH42IY0ClFvFmhrojCXehm9II3aPoLCVmW/Uol9PabDw4eVPmBfJkZbbYyKhaD6m5H7oVdXlkpBqw/jl5YWlSn11WMUYJnDmynIgNmVuo2m4aZ+hw6Pz4VB8ym/Pw4ImZ2eivDcLMn12KMfagQVeHnUIv3ZjweawIa1grfrJwW/qEjGbmhsMu7CwRRP40J4QgJWcmVZJVSAFYrsTtr8cQ63IBtEP6mbKwj8hehF5DTUHRFYM7FRHHkSRweFNBNqlAiJPn8POfAp+JAQpiyTK0qtej7NtaEtXJVKaGXW7/P/MpnZNwrJNmDZxDKdYZeQM4N2R7hNdndH+jBxrYeYMxuHIzkut1wu8aIrBty78QQaDNTFAcWaobUgLLbGK+PNg70mKev23h13cYjqwJt8yngc3+qiBO1Jgo/Oed5ejZhTfD8ZqZB/6jkWV2c37bJ4X907Wr1d/70r/zK5EmJTx6jmSeFnn80yXmyTiVbiWcz3sDpHW9UKhVPr/m0JClJlkpHBHN9TWpYNMd0ejBuy+Nl9JaaVhyh5HtCkyQ/LfvnOT4nDjAviuz5UE4xHQ8fp1BFhaojq2tuRfURs+0DYbgmXb+3VTxy/nNLj7ePeWQ90PGwFcNOT6Iiq5fvxtwsCRg0DvMQSmTgNGWXKIRawbgW10lNM0KkJupUSRcXYjFaX39uVV9+cVVfefGSXr3a04VFqRPIn7J8IfS5l8X1R2FKmjuiNpWFSZ/xUeo36n8Gs2qcx7P4syEzSBMsWZ8izgp/TWJ1QXrx8qJeubaiF68sahVjtlPR18lYbgT443PnWQiSe2uzF8xULhLYERtQnnCPtBAlFu+GhfwIb/mavwbyeLd8Mc83HhPVEoqy7nRUuyeABT2Fjibk3x9KG/6LBGuNbj7c0Qf3Nwk35b9K4XR2DkdlzBN1G7Li70A6Iu0xt1wwsgOdpwXy0RZz3cPAYEVSQlGVgTFvyubFFaHDzNShPe55dU/s8vKylpaW5L9H2sOI9TqoskhSSllUodlhZvL6g6bH2XvTlCefznvHk5Tz2EdxAJbK8ew9HytHNBWem1nR8VUI6iAP0YIPuRADjfpDHe0f6PDgQMdHR+ofHmk8GCqzaJiZPupw2h+V/myab9hUpOHkjq+8qthgxVMUAxZdlnjEkLtdqdNV7uL1qnvKyHwm3edBoi0uWyeUmFFGHxLQh3RHIpOD4Pw858APxwHsJ/9Vp3Aiv4k50yKDyWrksoecApfR2JGnNzJyovOQzExepPL71uv6MrIepxS0f9jXw40d3V3b0ePdvnb7SSOE2NefGaHA/ImKysHrUrl/gJNqbaevB2v78p9V3Nnvs26lss477cjq7evODDNaHk7YwboRO2H9it5+nrLmNNbSfN3Mx9HfevNK7z/69X/uj2173k+DMCv8z/ze39tcXJ1/kHO6gyEzArNbp6F3zTI9P02RKhjqeUOo6E4oXtj+oNUhls8Ri6F7Zn03EUJUQMmVolkoh1SUg2WdH58DB84u8tnE2GW850mtGwcKUuhIruSZWDjeeIw80Xu3d/Std+/qu9cfYtAeaPuoUTImW2Bx8MlnATqB3gSmghWEIi8JERZjDtmT8c40wGHIhEVxNIo20VzVyH+S6q0XVvX116/Jv9T16vMXeAQRNU81FTmdpHuNzQxDJtMGFeQgeV/IMj3TNDCCkPngNE0TXRE4kt8k/cdx0lw5vC7vO62lNdOG+SsSk5HKnFierzFkL+jLr16Tf/Hr4mJHFcZhGo/k//kryOQ8C3isS3+ZW07TYXx4X31eeb4uC7axI+8zEf1d1vs8Vnq4saftg0nZnLTkzzGw+zc1jOGgrbUzwOOO0fvu3U198727+s71B7qJIbuOR9d/iWKIUmwUZchIUoBCkJl5ip46UNSBdE/z9niYgymEIBF63PnQIgsOT+tgrPo32y9cvKgLly+V92G7cz0FPAdOqvRXP7HHT1zDGRrm2IebbWZlzP3+7C5JYs1kfFXmusuqG617u7va3trSzuaW9rZ3dIhRO+wP5K8guFyYTWmJw+XBQfQHOr38LKPLRkPCBHot0jhRpQlGwCR21Vboqe68rLOgTJi5brnnT5C8wW4oJJvpLygiu64rjKiIi5la5pVfnwApPomdB+cc+OQccHkK1qL2MoWTUjYM1kpl44VsqurIqjmVJwhGOtmSkFGEMnuJk8mHyIvJKD987jg8TraynnjoaWOcJvss5ht4Ztf3+lrDW7Fz2OhomFUcjhANwSBFOxrpuN+UdWJ9d6CHO8d6hPFbfo0Ip1XDGhBiLdflZubVoScgQMzs5Jqgg+5OOFd6dUdVzMo4q7rWpqod3hzubfzFV3f+8E2KfOrzdC6aWb52+cL20kLn7vxcdxgjDMupNM6ZIOXSQa+ROx4UFIMiq9zLFrDUsw55Jrl3NNA+vushHto20aMQxFkYKw5nvoPo+flj5sCJ/Jdas0tAlAwBzmbKFuVGyqix8i11ZF7rPEa+fX+7GDTfev+u3r3zWI/Yofnvw3Y6PRUhxbMXfIAlJmRWMowjeUjC6ZlkSshAViyN4D6PHFyGKmu0WCc9txr1pReX9fU3r+qXv/KCfu71q3rx8pzmOhLiKDf4stOjnYE2e9S7UJQCNzzuaS5bBVz4PYJSd3ZFANIJPP3zQIAP3j6fZ7CdfmWN/IuSo0Zztel5vLFvvXJZb720qhcu9LTcMXVgQDjhl/OM2ansRKDlfTAfzGTyMJBgZopuWShriKbaOzrW+u6h3Iu+tjMk3sh/E9A3nA6eHmnrKOnuVl/v39vWt9iw/Na7d/TO7Ue6v3Wo/WGDbAQFNjgViingrY+KjGeQWsYHeHMCnHZ43GizQ6WNSd7uJjdkb5UtKdaV3Gvg6PV6mhmxFzFkV1dX5T+3VXVQ4qKKzAcn3dIUxijqKUzrFDx4Gjo/fmgOuP6fYUZkyn8xnieDkrJym9VOpMkoFY/r8fGxDvb3dbC7Jzdg9wkP9vbVxyvbjMd4a1vG0WYkP3E4HetWgYVy1r4WvdPQuFGsNERORxgDE3RUi/Hq78O6J9Y9sDl0JKtof1Bmzoi5U0LRpxMIxeEyKpddZFUO7nmLA/kNkIWU8/OcAz8MBxK6y1ck5sFJ8Yz8phCVMRITxmxChjNxIc8lHeFrs6E/mW+soS73cvmkfC4IfEpkQzNLPjdYXJibiaBlHUja74/1GEPWv6TtP5u5ezAqDshQSTX7vchaM2kkf3Xs0cah7q4fFP2/hid2nzVq0KRi+GaMWRltDVHJ230CcZgZn7QspVKvsXJYmmipG/Nira3QHP2V1y8t/q1vfONkUpXcH/fx/dPD2SzXLq30LYQHMdpejDG5YZJoSM5JGaZJWf7Om06Okka6malCYUQYPmmzjgcDHWLIHvm/RhtNRL9FFgVq89DwLgUlTRVD1vnx+XEgsQh47Tjt1OlF1Ty3zyYNRgjyfqtHjwe692hP/m7kg7UDjJ9jbR1PdNiaRoYA+/gjFzEEBVHQiRFLEGkZYhGfgk8Gf/bKgTH+AQwnQ+RjIuRbl5Y7eu25ZX3l5VV99cVVvfHckq5dCDyGkGKQEC0l0yka6g7UaYgQyaIZBR73tEjEFxpTIlcqLfMPp0Hz5PDrHxdorhxenxmNYw47P2gc6caEpyOtFEz0Oei5S3N6/uK8rq10dHmhgzEbVUfyMCcb5qT/683WVRqdZR/qZKUMR0BAjXnfSZD3t8V4HKeso1GrHXbla9vHuv/4QA82RnjbG/G0CQN3hNI60s1Hu7r+aF+3/FESu/Gt40aHbEiHDEBLYzODYXhIAw01M2WvAOSPYaiZlba1OTHWbYHH0SoKbIA6nY7mFuaLEVveiV1aKu/HVijUWEte3HWNfwF1qo/oFWzwNP2Ah5H/B8x6nu0MB343Hvu4sFYUve5FJjxG7Pf7OsJQPTg4KEasv1LQZwM1Ggw1HjLXMWBbVsmMcnDaZsb4mhf/IZDkT3xMSYZscaUUAt7XjtxgTb15+Re5Jr05td2u2rqrXAGEqrXI/A+nsivk1xvQKkMjFbQBObOks2IdsqhTbMRVQi9zjnMO/LAcQAKL7LocO43ER1alFJBP5DTHSlbVMuJWkWYIZTByCZH13A6VOWQ2Tfd5JQ6/qpkPlJLPERdkp93HM+tP1+6h9B9vHslfE8PPodiR5uYk1HExbN3AvedG7OaBHm0f8qRuqLIGeBusltNK2anTJuaTTupPOcvnTOZ6yJzP2HvDUZ8Nbl+rS73j+U76m0td/Ydv/P4/9ohmfiYnLThD58rmsFeH9+q6vh1jnASYkP0lJxZOo3GnOS0RTfIGmpn8vSjy04+oBqv1uD/UweGxDo775TdlGxZQsskZezIGlM0y0iF0fn5OHPDxKx6HyHgiCXxiZEjIXvlm4uPNfX1w84Fu3FrTw8d72jualN8JNR7P+aO6FJhwyIbcGAY+gRzeHTNGO0S8s6asADx1iohR5QiELmOdbq2Lq/N6/YWL+tprV/XVly/ppcs9rTKpaqnIjYtKlk9eCRtaCYpZLZQTi8oUbqw4TrpTyhk5KeUllWmSr1ceZlIKSCP6IzudDWeJB9rj8LToLcwTlUWdhV3Z7wR5mTqqeKEvLXb0HMbsi1eWdO3ikpZZkIMy49Rqwtws42eNk6OcYdL8sjwAABAASURBVL5GFtjA3DIFCPnCW/oPPYNoYkz8i16PUGC3H2zpg9uPdf32mm7gcb+BF/b9Oxu6cXdT91Be2xiwE+tKtQ/EvPwxbEPdhd6sH0kyGGoKKsiEBSLdc2IauL6gId7WxJg5aKSsMnXpz+Lioi5cuFDg78S6ZzYEw7CXinhRR4v+yfRHHC5jDqKnpzGYH4fTTCcRyJ3EPjo4T33CATOTmZ0mfIjv3GJoNDNi9/HA7u/syl8n2NnZ0eHhIU8aRshCBipSElkIg6xcm9kp7U8a8ZKIlSID6u3KJCTkO/OkIPU6ynM9NSB159R0umrRVw33W+qWtySHMl9i+TSZAQhmGuJwOU3I7gxI47TN3Ax4o4zyLnNkPz/POfCJOeCyM8OTwmj3YMqqCgyZNYzYWFcKVS2/TuK+SWZ86OwRuJhiRjdCJXKBqlXNky2nNW4jxutQDzFSH24caGu3X56is78s+taN2kOepm9sHZf3Yh9uHWjzsK8+a1SOlSrmkmJkBYhoc6llPsvbTJgVlAkTYaDtNWtOpyKNR6mdqHGnSt9ane/9pVfeuPi9b/zqycJFqz/t6b0+pfGNX/3VZmV+6dbKQvd9Kh9lVhHOqSfsJJfZlHmuOKTg69HJHWmSpeGkxYCdaBdvrLuwx21QYsJ7JvrnAUhKhloAUvnQ+fFZcoCB0AxP082eTNJ0/KQqBpmZJq0YO4mnB9o8yHq4PcQ7d6gbD3d06/FO2ZEd4s2zqsuE6KqqOlCRWBcKiqeenReDPVX2FhWtIk8A0/Ok6jL2lCyys9w1XZmv9MKFefnvw77+Ikbs1UWt8vyhG1ql8VCGJ5B5onBCygx6LDiB2WnmF1xzGvWbW7zE/Txzi8uTwsR+3OesHc5zx9n6axjoKsvM6F+lyHi4J9nRo8mXV7t68eKcXoEnL1ya19ICeei7P/lwheP0fC6pHBSQ88MhlXu+WVBSJD3AwKyq/BrB1v5A93lsdOPBnm4+PNCtR+DxfvG8313fkd/3f6hgPGuqMGTrupaZQdORGeMs95B6tWZG20OBOLxeB1HyZw/kRoaZFRqK5EUx152OevNzmlte1NKFVa34qwRLi6p7lVAtlBV1ZELUI20vvKGsmRU6wYWiUH/y4fU4PGUWevwcH8+B9PG34PNH32RtFGKlFqXfjBu5x/X48Kh8qctfJ3CD9vjgsKSnpkFeVOQjWlBkEXSYWUk3s4+u5GNSjYodfjshzw3S3VqthL5J6KVUd5TrnrIvuB5y7ZvuNgTWMi8Z5FJpZtP6leinQYVr0uQHBqwH2fzzaZS+kzQLiZ6f5xz41ByYSmYq66KQvwzFhrnS1lEtcjx9ooButChDQRqhTo9wGjsrl7NfBzEzWawUeALWYJAeHQ+1vX+o9a19DNkjDNuRdvrS3kjCrsUGmLDmH2t9h3t7Ax33x2rx5FqsCx1jtiSMw1QmiEmSjIqz/2oOzpkgZiXXLQZsH8dm26bU7Xbu16n9z9+4vPgb/84//QePSqHP6ONJ708Ivrkcd+t2cH2xjvuZlntD2yRlMxmLSFmg3DANUdlXUNCpaoUIc6uoPnnX8cauH4y0dTjR3uEYNRFkQQoA/qvJZGIQXPGcVPsDBD6sH4UfoOhPcZbCET7SCXLhbYLNU1TwnHEUGrxMEMPYC4xIhRFYs0WqGLOGxag/yNreTbq/PtSNR4e6/vhI74Nb7Mo2+40OyePvxpiZOnWlXpQ6wfDAI+AIdHYLGbmIeCoqHjdULePtBqiyiueX+w1e2+FoJP9PIBPy9qparyx19dXLc/r6y5f1xgururzS1fKi1OuZ/AgIjXssfe/G3JZ3D1Jl0iQiLfSnPQ3KyFSmTYmiBVnKcCIb9wgTcJqWJbJMQVyf4ii0oPFsOCNJE+XwazNTpo2Jdjg8zQ1/R4RATds972iU1bCzCGq1WLd67mJHr7+4oBevdbQyL1k7Vm5Mqakl/6JdrtTSxwR991YX7yVjbIVZE/nrC1UMCvDSLFBd0OFwrMd7x7q/NdLN9YFurx+yeRmgwEbax/M+GjboUhOZ5UZ1HYNqFGGkfMhBAkFRMsaXulLbyCHiRpqZ0e8sKSAjqSBnk6EI605Pc/OLWlxZ1fyFFfUY8Hq+p3q+o6ojeCQXVyh5eUhwUqNXBU0uOM34OHNCupT73cJZdqc1wyztpzUs85LOMSSFf0+F8DBxz3nm4Vl4OUdCsTivq2CKRIK8UJYbr0MWqNHxkY7wvB7ghR1gyA76/fKrBEMWymbcCtXAgAYJOQiK6sQOn5EBFqFNdRIjPWuXyOfIhI5E45KmcpDRXZmnEELWHDmZGqvVVMtKnWXl7rJStQjmleKcrJ5XRt7EnHM4PXF4vxxtbuRPCQrUKgNL2XsIr8Ipgss6KO0yiSaBdAIInp/nHPghOJDRpQnZzKEqpUNOqpDvkLEmWStba9Wid8dVVxN0ZoM8O1LVY8ZUzC0kupRFpzPRMoaaQQM1X+j5R4qmBoluSExVJUrIvM6cyybTXwFd3zlG9w91a22idx5Ibz9Mev/RkR7tDbWN/XY8mCizllfM2EomhzuuzIhjB5qZ3GBN7UQxtOQayRqs4pbQ7QDmaLe3fJSS/caVyxf+qz987Q+um1n29n1WCM8SuvgLg34cHL896h/eCxmbMxtMM1HxaVZXAkZzxeHNcRBFDUj+pZIDFNzewVB7GLP9cZa7rOlPWYQyjPa8GUYmlMZn2hsn/DOEGe+SifGZgYsTpStfDBDAwFj5+MFyxiArmwm5lkxiCHQ8zGXndffRjj7gsfJ7dx/r9tqe1naPddwGNRaV8WoEDFj54ZMtJUUIRrwgAWIOMwhaUnZJIHRZ9fTIYhJjlBtULk3BWs13TBfwun4ZD+zPvXJFX3rpkp7n0bl/qYs5zMSQDLpm0FRgUdF00cukA50cZ6InKU8C50sB5T18ckeF3kxu9UU4GLNn2+iKbXmpp6sXl/Xi1WW9cHkRnnWmvy0bzIdPlcGbwqMnncjBuZLkyoa79F4yI382xgalx+eE+iZUeDBM8v/+tX040gG77hG7bllUqGr52JmZ/Ah8eMlCmvg0VeSZwsd6CpvW5eVoY5nn1OehIQOdXlf+n7kWV5bLv5hdXF7S3MI8BmwtmlcMWESWGr7P+X1uOy3PMgs9fo6nOcD0PU1wPiXloh8Sc9vHy0MzO5EfldAVRotCHwwGxWDd29yWG7FHu/saHBypGYyUeFQQZPI5HwnNTLOjpQ7ETmeR/eIkg+VELFFqiqIzzpQX8bJpC1Et8tTWc2rrnnJ3QerMF6TYU2KBT8i42OSJlnt/IFxOM5MsqRyzsFxMPwLT5yymqU8+nVczPEk9j51z4JNzIFlgLoRS0NcjU5LPAVKZKVIjk/8KR4M8t+jkHDpKgfwYh7JI7qCMODsBM5uukb6oi7VdCDKh30/MgURkNtUCdI3y/g+s/B3Zezgy/Au+376xru/cfKD3H27qEd7YUUN7yOcb0EqYslky9EPIJaKM8WopK9KPGIMCbTObNsjI0+lUWllcGlVp/Pa8pf/yK29WN37t18zNQX2WR3iWmL9e8NyLl27Md+Mt7JZJi2s403uHZPLGGewTu2NXMrKks8eE3bK/I7t3eKg9FNvRcV/+47lsFsoiJWhESZGaIyNnxH+w03M6frDcPxO5nB3w0KXX4GeRH4Q1AGPM1JKBeAgmdL6CMz6QkWsfNTZawuGqB9t9Hi/v6v07j/TOzfu6fuuB7j9c1/bOPp60RmIS+KPlih0dF/KFKjOggbGU1wPKQoHbtA2NHBNrNVHShHwTvIsJA6miLfNV0iXWnFeudPTlV1f0lTef05feeF6vvDKvi5eoKUjD0bi8V+cLqdd3FqWPJYGMtIsS5eon8SPR/myuiIKSqaidTEeydzJ7WijjtrhkunK5p2tXLuj5K6t67tKSLi12tVSLoW+YipMCZUYVeTAzZTuh5yHX8rHS9PCxMpSPhxP/gs5oqOPjY/mL+Z7Dx7rDY38f7xmXPa9DKCdIimoKPM3HyY0gR0sbZvB7ZkYfIoZqR/4agb8De/o+7IVVLS4uam6up6oKTrpsYBJtE0dATgnOz0/BATMrpV0eEDc5PF7gY2kq4+jjGZCRSP4qhLIwVSgMT0fVT18hGDWaDEcaHB2XVwj29/a0tbmp3a1tHe7va4AMTXjiIhY61+0MqXwzJUvIY1JSe4riBaXuRJ35ZA7o5DByORBq7iaanCkvJdrjC3qDh6qp5jQB/iUusTlSryN1u7JuLasrySAuIVOU9X5myfsSoD2FQXeaR+fHOQe+gBxw6Qw5oOMD8s/stKhcRVlk0x+jFCqkGcE+abvr25MoQSowM6aCEVeR/0D2EIIKMIxHKagYso839d6te/re+zf1zvu3y/q/u3eosS//Rv6qIy+TmNuZeSxLzJ9WwcOCVj6/Ek9jx22lQRMAeSw3XQ0+uDqff/3Lr1346//Kn/wVXLX6zI/wURSvRNuZHO3daNFabTvJDYuTKz6zKUNgq2aKxhkjOmI2vefM9M5OsORHLJKHg3F5lIz+Ext5XLxJZqbKIVcyUs4f1YrztO/HAXPG2UQCznfY6UMh92jO4FnE0OA4ldDvOQZ2eeLxcavHm8e6fn9b793d0vUH2+ULPpt7fe0eDdUfTjTGCM2JwpLMTFEmF1avyyE/EAxkmzFkEIMpMNFEHSRTT1bDRsg3Q8KLO1+brq729MYLK/r6G5f0i1+6qldeWNbli1Hzc1JZf3jc1zQjteT3OpwOlOWh/ODC22BM8GnoiT/BoB9JPqOmffB+5mm0fE4mXCWJ9VkXl3vw65K+9Ap8u7qo1TmTJgO1Y8eIMUCZOFNKSf8IatlA+Hx0eIrDzOQGhmf10PnsY+Sh3w8hFKUVUZZm5kkFs/vl4pkPvzeD1+VxIQ91t4MBO6/l1RWtXLygZYzXpeVlzS8syL/UFaPJq3A5TRiwCWEqZU/om/l9O7l6Enh+x5OU89jvxgHY+NTtGY8TPJ/FPQ9DrxhVUBOK+w0bSzdey7uvGK/7J/BfJBgfDzRGuSdWvIQnNqMzilwhtmbG2E7hlRfZNvT9WciUgd93BJbmkJMMBeahv06QkInEzdai2thVW/XUdhbkv0rQdokzOdq6VurUyrGSLCiDVr6+ZH3cYUZDPu7mefo5B37EHEiIn889x9mqSFZgTph57MwdDNeAEWts5ISjIbvMk69FEc7mltOclXAaT+LMO/L5tZnJdbxCVGsdHYyy/LdlN3aOtb59pO29Yx3i5WoUxfRXJl/JLz8SbctEmJHZXyVICtbKmLNOPuVKrTpqMThadqvokAdzcfjnf/6VK//Jr/9zv/9T/+MDKv7IM3xU6j/03O8/jpq83TbDR9mUvTM0ik5NGWs2DWdlzQx2SgSKoVLAevfONynwuHKkvcOh9o5aHmGnsrCKw1BYuSgrLj7RaeR2EPysn2wgBB9d4Ts/n2WHjwfjpxa1LI2yAAAQAElEQVSFnrjpDtqW8GggBLavWw/39M7dHb37YEe3eLSwcdioz06q5fFF6Myp7vRkLAxmUYYQTCdcklku8EXGkCAzowbJhT3HoIRx0pDSItxWmarYar4rXVyu9frzy/r665f1C29c0c+9coHH5qY57mG/qmVCiUlR1UExRslpGfRM8n44aH45aYIMI7Bc/AR/JPo2a/7Z/k3TErvxJKYJobQ8J73+3Ip+7tWreuPakq4sVao1lhKbGQeKxcwJJmUFOb0kK/M2+zWY8k3wTn4lH1MzkwXyyw9CCrpB4pjlh0gp4wrLQaVkTjKzUo8wWh0UlYfG2FmM6s7NaWllufxzg4uXLsmN2A4e2OC7Fsq0GUpJtEPlMLNC0y9cMXp4jk/PgRkvZ6GZTYliJBqJjkDKbLw9JFkZ43Q0HOrw4ED+awTuffWwf3ik6T81kIKiKuZpFaIiYZApOAEEF2lCbhhg9JRAizZyJEtc6SMPL4pUiYLkyWqDNDVia7ywXbkR23QX1PYW5R7ZSd3RBHnzR7ATCjfA51X2D3Ggu9zh4uCWk5V5BOrcPT/POfCF5MBMXiUmgIO55Ru1hO50IzYj94k5J0c+yUO+ZD4j7bRPZlbk3fzRCnPC70bzDV+tMR5U954es4wMMA7GippwL2HHJdaEBO3sNGXMlixfL5xwmd/iGneVrz/T9KBgtWLVVax7uVOF7bk4+U/eenX5z/2//tlf2vByPyp47z9E299hePHK0vsL3XivU8Vk7mULkU4YeR0EdMs/XTnNwoRSDGbyR5KyqOE46ag/0db+MVZ+X/7SsGBShUs7wmxXcqipUtyVZomc+fiotDO3z6NwIJjJIY4i+Iwo8qdQSaGewhV7nwXpEENx+zDJfwz/3vqR7q8d6fbjA93fOtLm/kh7SPIwQwBBDEySyIYkOhHScjbGH6uDesyMz5MzkM6iJAW8ryb/+bXyJQ88sVypW2UtL0RdudDRy1cX9OYLF/QVDDE3yF64ELTUkyJk3eszwbNoyFXEiA0hlAqMiWVm+lk6yhpLh308fU41PK5teKxbw5LLK9Krzy3o1atLeunSPJuDOS3Md1SR2eeTUFauVByJMRGCkJmL8jg0Z+esDr82MznPHeLwsgSn57PXsxsJRebw+95OT/dxM8av6nTwxNK2pUUtYsgur6xoYXlJXVzvVaeWRVprKjLl5adlTQF5MuOGpvcIzs/PiAM5P03IzMq4hxAUiTP11LKzmIxaDXkiM+qP5V/ecm/s8cGhDvcPdETov04wGQyVmkZ+RFmh48as03LIDyqcje1M3jyv2XR8g+cBfs/heR0JuZIFJdqVQlSyWgld5J7Y3JnHeJ1T8tA9s+gnz9OS31uToJdd1vOMuuR1kvzU6fU8lXB+cc6BLwgHAvPU54PDm1RC5Dkj44n5kFmfW9bnjB1lOJrkacwViqnMHQq5fJvZdNPGjUKD9KfPwEyLmKKBjWKlxDwLPPHwdd9YN2RRwUMKOT0pycwkoxbmtplN9Tc6mzv4Oqzoj9RkHC/puBfSX5+34X/w6//sH3ioH/ERPo7+6uLy4/lOeHd+sdfvdDpyJrYYM22Sd4cOoR5OOmJG5yDknQ0wtK67XJkGLL5bu0c8wt7To81dHeKuTmSt8NLFGBRjJJ8KM0rkE31ASI5PVOinK3Nm+JopzBnrAksPA2yNtYRjVYn4cDLGUD3Wg7U9Xb+/pfdvb+nG/UPdXR9oc3eo/eNGA1aBht1ZC2RRZoFxgYaZAhBeDXkdCjLuIwpCnMlApQGBJt0fY4/7rdphUkWGlW5HV1dqvfbCkr762iV96bWLev3FC3rx4oIuzkndIFXIUzG+2kYmDq8DlOpIgYyoQR5yt5zYbEwUUaMXLkk/FR+ubBx0W64sBIcbxs6RCGtlzTGuFxakly4vwNeLeuX5K2wSVrQ438OYZRwwZP01ATcszUxmJvn4eCgfU5MhN85DcRjLvBhPO4XJDzOTmdNz7osyJyDNzOSHz3eva8KmpUWxiblfoSv8y1vuhV25eKEYsQuLi+rghY1Y4oG5b5HywSk8DSfhKSfkPXqOz4ADPk5n4SSdxwyXePSH3KiMb2KzW35GC2PVva7+b2V3t7bl/5GrGK++oRqPiwHr3vqiE1ymUDhMWTmycOtYKrIjDkaaz6dPlz2HpyKaQsrQNbmgZaK3VqkJwDpSPYeiWJQbsAV1B6O2p4SCyxWLL52gNk0RJGRbtMlpRyg7jIsZMpEZkqayze3z85wDX0gO+DyZzd3W5dWCks+3qqMWGJs5VfU0jUk9XTezylxEoWafj0qlb/aMuDvd5HPFmCXQFfGSM1REK2XSBRITJkPBIvOLCdvisPSyZiYVQ7pWDrXK66ToiNwMBksx/a1ri/q3/0g1/y2K/shPWvbRdbz0e0YHi53qby7U9Z1uXcksFr2VZIQmsylE52cUnOkBxRIxUDPpQxa4TQzZte19beweah/v7AQ9lyhA8ULDGcLl+flDcCC4gLWGHehAh2PEZMtymXR7NFXSKEsH4xZDdqS7Gwe6eX9X79/d0u21fT3eOdbRIGncUNawkBDgjKCaGa2hYPaRIsppZmW8iJYFp4TGJ2WMRSUEJgPtYUum2E60iMFyAU/sK1eW9daLF/WV15/DG3tJ1y7Oa2muUm3UOQGtMEqTasrXLGCG3KQ2K2OBm+iAnhxO/vTKnrTtNO0nOGLedj4YvmJUBNhfkgrfsyLjAksLRzrM2mV4eGV1UVevXNDq6rLmel1FDERLWW7ETucVcgFNwVOnNU3zmMpYmpmH8sPLzOD5PO6h3/sozO7NwsC8n74PO6f5pUUtra7owsWL5V1YN2JdCSYIOai2qNZi/JLmNGb1oXvlIPm0bR4/x6fngPN5RsXHADEqsuaDkVDMk+FIw+N+eY3A/6HB3vaO9nZ25f+lazwcyjctM/mc0fE5OUMSssfgzeoxQ/64ng3o2bLTeEIyM+OcIUdpFFcCjUWNjYUxdpTqRfmvEiQ3aDtdCY+RuJ/QF5nSOkHIAT3iV5EUU5TxpwKdH+cc+AJzwKVfSO1HNdGKXIfpLeItejaDhPwrRmVsM/k84bpldUjQYQlgShvTLpdywayEH/Vh2Aw+F4NnxUuZsdlYQKAiRcr5XHaYmYKvz4QpScnnNXPVDdhM/S1x1w9pMhjNafLtq/P5z19anvvNb3zjVxv9GI4TDn24pm/4P0dYDN9c7IXfWuhWoxbjpBXMoTMJK8kwYMaTiXIgLWd5Z+Gl6Ccwtdk04PHU0WCsrd2+do7G2ufRNZeiuGTieFK9L2SJEWCM5DS46ePkwU81Zn19tpOePoPfg8UeFN54erngIzIOHXZFVQUvfSyQyBbeDhGf/X7W1kGjh5tD3V070q0HU0P2zvqe1g8GOholxknq1T31OpWcRLSsnBolxtswZLN7SgnNIrUFZZ2AOnyMJ3hxGiZA6xMgN5qvslZ6Qc8t13rj6rK+/NJFvfXCRfk/O3jp6oL8d2I72Mz+VHI0bNXwGJO5xIIaJGiLyRhwJXt93mefX4gS905OkxI4ufrCBz4vzjby7NiVdHhtLvd0NJDgKJxmIsQY5ah5wlGx63ZazuZAvjoGzXc7Wl5Z0pL/S9duV36/gbEekqVceziDmcnMyqXnmcETzKbpZlbyBBGWNhmj8mSOJySgjIfLmkmZ/FWnlv8iQXd+TnOLC1qkPf4urBu0iyvzqruV/Ej0s0VWxk2Sx81MZqZAXx1mpvPjk3HAx9BLOOtm8GuHX09DK2MYLZSQKS6fcy5L7TgzBxuNMFQH/b6ODg91uLevg929YsT6f+byXyLIjJsYP6fhvydchchCF8QA8mgyK8mFxWTR9QNy4ZNXQn6NLNzj2rgOirQhTuc7aSmPKdkqczMhBw1zv8HL1HaW1HaXNeksqKnnMWbn5b+fKbywRh1iI5uZO6g7DNggyyegjQEg/KTpFKKFU/DpdZ1A58c5B34oDnxGhZDbJ5RCiT67vpkZcyhO77VSw3RqSXMDUlWXedGRv26QmBtuUCZmWCa3zxMPi9HJ9bOnz1RTVsRrayBYq2gqpY0133WLw8woSk7mqzsfrKItsWLem45HY424679OFCwPF6r0QS/t/vuvXg5/9S//C39gwK0fyznl3MdU9fNvPL8W2+O/GtrR2lxdy3+e5+h4oKrb1QQDZ35+ETaowEm4ggwnCsOMzlvUEK4fYazsHY+1czjQXr8VJEgXA0IeCoZgCiEwWNNr+KWEMvJQP+XHR/XRWTfr9uz+LM13Q22b1bKwTLgo94MUsRUClmiLGB6zOG0cjOT/uemDO1sYsPu68/BQDzYGGLZjHfLov4/BM/LVDMLGmPnYufAW+DXwNphZGRezaejjFJBjDyNS7z/fNB6P1UyG6jIRLi119Nq1JX35lUv66quX9cZzF/TSpWVdWTQt9aQ6qCwubviOmommR0UAsoMMPrl9Bjq4c3raSYxFTKV96SThixuYzRo9bWMZr2m0fDof/ZcDygXjmhhT543D3zeWVcqxVlnAYZ7zninF/EsaTpIOj46Zl/AfechYAznY6XiJmWnP8rBU9OSDIqz5ueBJ6tOxmTLzvLP2eVqF4uxhvPq7r+6BXV5ZKUasG7M1HmKXRx8hL+dwqhl+mJlHz/FDcsDZ9wRTXib0pcP1QkKGfHwSaZ6PaarInGW40LNCt6bySwN9ZOdgf1/7e3vFcHXj1b/E5a8XNOMJOoZVE1oJOL1Zc81MlQW57Pqim2mCj7PD8/j1TOy8rKc5MpkLnRKaptcmX2gTgp0jss6mrcVwTR1/D3ZBk2pOTZxTYg5kq5UtOCmM11QQsxSpuITEjbsu8w6i5fT2eMTD5Bm48LiD6Pl5zoHPhQMBefWKLWM1IZcuj57k8HRHNoTbIwVT2c+s8QJutLahKoZsckeHzxG8o8nnEvZUgqCvCaXoyYeZncQkn4uRuV2Qk5iJiiehx90WEDaCz3Mv5LrF6cVQK7AutaxXmbr8N6WVJmNLg5vd3P/zX3v12n/+Z//5f2jLy/y4MOXMx9T2jV/7+nguDX57qau382TYdmGWK4Kj42N55/r9ozMlE/GEkZLkRB1mESUVhB2rA7yx2wdDbRTvrNTHjMcxo0weeA49yXmcszNYPzOH9/dsZ50Hfu3pjpRgCAmzdKLwyeDXyUISpQZmT05whG34eGeg63d29PZ76/rOe2t65/qWbmPIbuwOdDBqNEFYcwWfYysr+6okF1iHYSAG7kdlxjEpIehuVHkoPxBs0aZMGGlU5n7AtdPBiF2dl159bl5fe+uyfunLz+sX33xeL1+e15WFoAXqozqvQhQRc0ysREpGw7PRDlM5vLuOciHkaQo9cySyO55J/sJdwqLTNrnicMwSntxLkissYGbyuZWZF2XhxgLJFuRjPKbPx420cyytMZaPtva0trmv7f0D9YdjJeVSNlLGjMyaHsZ4wuXpBZ+wW8k8WrCvWwAAEABJREFUxUHCR5yZ4mchDGSHK9bku/fK1JnrlFcILl66pMtXrujixYtacWN2cVGdDsa3NB3rk/HMZ9t0Jk628/OH5EA+GSczImdouCH3LJQkpq3cSPUvcPnPZ+1sbml7Y1NbYHd7R4fI0tQD2ypAb0ZDzHmPk1ROM5OZlThk5e0oF2c+psMeWDDJl50a9SN3WaYC4kUDsQAkvDwJIzb56wPdnnIHD2w9J2HUZk9n8UzkV6GTZhQUkuQGgWVpBp05XF7lHT+Tdh4958AXlQPZpCnQ5sSn7UxFxqdxFTnPIh+zIFUdlU0enlnVzJu6UtkQMnsT89NpJfKRXWZTgmYehkLTmBvmNkBZI7JMmZLZs5/Cc/uF2wC+fpmZzEx+PRn0VbWTJo/795aqyX/wy1957i+89S//w49s+rMgXuzHgvD9annxhefu5/72f98Oj3ZouuqaXXGIWlhYYLHqyBnloOGnpAym+IUpymBusk75MtH2QV+Pt/a1tn2k/X7SOElVx4Qekx8JZelGjpkKo/QzcHhfZ930uBuvDk/z0AxmcOFxgsIr7BQ5LAijVOo3gp/S+l7Wg82Bbj060Af3dvTu7S3dur+vBxtHeMNHePAkYwdX80i6rqO6LB5mU/puvE4XhCSnK47ELRdcouX0eGKAmmas1E6U01hdVpLVXtS11Q5G7HLxxH7ptUt67fklvXDZtNqTerQzY2CPh7R3JDw9EqKhiLHjU8blx0Hq6Wl+Y3ZlRBwET06IMuWeXH9xY3bSdjM7lespL7Ocx2bT9MBEiNEUamN8TTmYRkk6hHduvK4fSA+2pdtrfd14tKvbj3b0aGNLu3uHGvCIxzeGsiinwxSFO+kE+tDh/C7wD+6aTdtgZlxJ3j6HjzcqVY4Yo3z++zuvcyevEKysrmoVuAHrae6JjXiOqVgNskLzoSXKF7Kl/2ZWLkL5PP/4pBxwXfAsnIaZTcc+POFsxmvinv0RG9hRf1zegR0cHk1fIfCf1NrdK1/m2sczO8BB0fB0xcfcZcjH2+FxhzhcJhyep0XPm5kiMJuOqT7qyOFknQhCxROnfYGtctVRE7tqWSNajNapETsnce0LtLE4J/I5hFw/SzrIXMzKguy6S88cJ6JNfSp45nYxCJ5NO7/+qeLAF7szOdC+ExD3tWCGqeyiPQ2Qy0+XcYfHfbYlC7gUotrQVa7ciO1IzBnx6MW9tQkl4SuA589ewCPA5y/B9z3PFJFxEViPooz1u1XiiW5IrbpKbZWGj1e76T9+6+XV//DX//d/6P437Eyjv28tn02G8P3I/Ft/+lcm82n031+7sPB+noxSblr4VGl3d7d0KBcOTcmYL1ds+ekzCsbKQhxipRY39DFu2fXtY919tKUH69vawyWLjhUbCLE+lmak1LDo5RJ3xuVptFz/tH54P2eY9ddDh/fZ73k8sQJ46LyqaxWeudD7rw1s46a7g5Xz3u11fe/GBkbsru5tDLR5kLQ3yDpixwD7GR3GxCQzK48GicohDqfVKitzL51cO/sjAxSqWpFJE0QK4+tGbGrHCu1Al+aDXrrc05devqgvv35FbxC+eGlRqwtR/mokTjt1KiEPgOIqR2ZBm7bF62UOy0NHuX3yYeQ34iX0OMgkZKjNwO2fiBO2ynG2sZkBdbhXKsn5QeeiytiKsDXpCMN/86DVnfW+3r29p2/dWNN3b67pfQzZe2wId4/GeGMbjEbKU8jMZAbg1RO+Qd2NDlD4Z/KRPNMUn7+BclR6kurtShiiDcqqxeMuJQUM1N7CvPwVgtULF8o/N1hcXJSnxU5UCBA+La8yl51OSz8D6Y5IFg8dJJ2fn4ADzstn4WNUAB0fW9cPDh+LIGQCfT0Zjqb/ThadvbON7sXz6t7YwcGR/LWg1r/rwBjn1uVEzC47hZnJzPTs0SJB3paQVQxCl7Wg6eFxL+HIUPJ2JT4myEEjc/+PWl8XYkd5blFtb1GpC/DC5po07qnIUpJYEw2dI4ckr1OiJuhlaJFDrjcS+dz76khsrh0eJ9vJfZUQEuU0VzpOp1ydf5xz4PPhgM8fx9naMxMoFZzILLJNjCwu7Uh/noIENaHSxA1X1ujMfLISRiU2gG7MFvn3jCApn8wfLjiT+YoOPASJ+ZSBh9wup5nJ9YtxVbliYQ77Fz/99aPcjJuVjt1ajcM/+wsvr/4//9N/+Y/eNKPh5P1xn2iE71/lS3O6EZrjvz5X2cbi/II6sVIPb1qnfrLw6eTwQXHvnl8azImxhn2mPpbU1t4R3sHN8jh0nxUa+0r+vp/BJYeXmSFnhi7xMUv4KQ+9v97FWehxR4IHU+UtOY8CI+byJA7WKB3iaVnf6+vWgy29e/Ox3rnxUDfu7+CdHepglDX1bNQKMSpbQigb1oQktRDwFSBDEOTMILB4ZCopQMl7mtl0jL0NDt9sROi4cbrQjXrp6pzefHFZP/faNfl/nHrxyopWlzrFiDXqYH0UXZBRDWIjh5nJqD57/QhM5sJBkjyf3yQ7LfAUQH2+oBVw6VJxCsqS9MU4P6IVmYbO8OxtM1PDbi7ReUbk9DZFNIF3w4m0f5R4gnFYxvftmw/0rffv6Ts3H+rGw3093h1p2IYylM7YgFKzk/FyYrks/mcpeypgvCVTBjpz+PjOLs1MZuSh8e6Ni8z3bq9X/qHB6qWLcvhPbPkXvKLLVpbcYE1QLTUygF6uxGdECSHHp+TqzqHz41NxwGw6TgRy3eBh4SuMT2xE/HsNfTytB3hc9zBgz/6cli9IIo83IFqQj6OPmV+7LHh5j38UzKb1sjIqpFzg9RZQwMvPkFy+yS+L8sW1YTfTIjOp05kasBixuTMn9yolqzE4DQpCkpgEbKQsI1XIshEvN/jItFcK8hDyhOS3KRKhwzeCDrJ/6AzIq+NDN84TzjnwOXLAZdmr9zD7ZFKSyzIirRnk66FnAi3zoFWlHKIyRqwwahUqplolxaBEHqfVKjNVM1dPn20IzMkKBHJ4fBrK5xYwi6WAz2WP+PrfTsY4MScNpW722sGf/dobl/7Nv/gv/pH7fv/zAsvN96/6j3/tT+0vxPjXLiwvfGdxvscmfohDeSL/RquXdmZ5GOCTwQ4jDDL3D8HQWs7kJmX1xxMW5qF28ARs7x9pd3+ofl/CISAzKaLc4KtQR4XpZkb8p//0xX2GWW+9684LM4MvphDgLHzlyR98T9rZOdL65o7uPdrWHbxzt8Gdx3u6v0H67qC8kzxkkfKf4LKOFECM2UVTYmZYG+VQjkqCNncykEU5XPgdYwZnMm7U8CjBhbmLh3Zxfk6XL63qpecvYrxe0ldevVg8sS9cWdCFhaBukIy2+svgDZ7bpkVe8kg5tjKExEwSxlRAQryObI2yT07KcefJSVqgddONUXqS/hMUc57NkJgDHvfmRxbzWJsi/DTGVhxjdnX9QdLeftLGZl8PH+3rzsN1sKmbDzd0k7G+9Zgx32SMD8Zyb3vDmCUUWSLMDhjqdVgWozpDIgL05EAEyoWZD4aUXFZO4DfMTDFG+b+R9V9F8FcHPCxf7FpZ1sLSotyIrU82s27Eer06OYo8Q8PMZGYnqSpyUdpG+3R+fF8OOE8dntHMCi9dF8wQkSMzY/wyczRrNGo1GIx1jPHq+tlfGfCfz/J/aHB0cCjHEKVbXiHwnTAyGWQKgdkYo8xMfnidDo87ECvmqE4hZNbMnhpPH1cUN+d0cP3TyykGqYK2yzo74IDX1YAvvG3dU1vNq4ldpVgr0Q4aQZUJ2ql8+SRiyFbKJFMfdSoHGhJIcRC1JK/HZboNSS3XjkTocN3iELoEwkIFQVsFOj8+dw78LDfA8od773LseHInEX0CL+MgUVnMgcAaDsT8lRuxVS0jbu41CqHMG8/r8Dnt8LiYw1kRGjMwywx6DoWS5fQDPZF5YhNk6nY6aa7XeTBfV7/+1edX/z9/4f/wx9ZP831OkfCD1Ov/6ev5pc57Czb6KzxOvr80N5cHw0ad7lwpPiNSmI9G4ZTDr8OJ8vCMvrhNGmFkNdrGiF3HGDvg0ehoLGUyhCoowFwzV1hZxmiFcoebX9Az064ZiD51etvPYtrLp7Kg9EmFgLmguNfBEVpZSPBCqrtShRGKrVLel9w5avVoq49hs1deIfjg3q5uPdrTo+2Bdo4aHcPLCW4IyFE+sHNqS4WRBS/GWNJCCKRZqZvIU6ePWQGC7MaJG7CTBqL+Piwu1sVaurJS6ZUri3rjhWW9em1BL2LAXlup5e/D4qQVQ8jCqlL3rM4cvZ8tdWbu5eliYjpdTMy4ODvWLEJ66vA2P5Xw2Vx4PTP8ABQD8jyDTsqVRZK4y7yTmIUed7jiKIZibiiSUR1SRXcRd3V6km8yGpOOR9LG4Vh3MFTff7Crt2+v6707m2WsH20NtXuYdDTM6k+yJizm2RjfFApPM5V6PTN4vWYQ9YiD/B58FLyMt6/Ffe4hZoEsBgWMj978vOaXl7SA8Tq3vKjuXE/+jmzoRBkDjd4UVTOmaUqatJwl37g63Wnihz+9zIdTz1N+Nw4YwzlDCFIBBQyGt2w4x/2BBofH5Qtb/gsEBzu7XB+V92KH3JuMRvJ329oWV78rCMr6GDnMDH07hU9gM+LIgBkhIOtTp5cRNNzIjMi1vy9n6C7PlIVcytQoqo21GhbW8uUtf3XAUb7M1VVG+FsEKIVaCd3Ulg5ZkSen4/A1YApTYD3QyZFMaoWgWSopfl0ifMAaPqfn2binuBHr4TnOOfBF4sBZufR4KAoSIaeRATEvl8SfnMh9DswyybhpFpUD843NYst8c+RYsVo5opQriUlS5q2ksmYRftwJSfJI7oH1+UdM/lN5FXbJYq9ztDrX/U9Xes2f+wv/p8/fiBVHAD/Q+Y++9Uf33nxu4b9b7rR/t50MjlvVGjRBzhhjxxyKsgtFebkCS3DCF0VnQEDlkFMVC2Ooa/nPPz3c6ev+5kB3H+9qe2+gAbqVcZAYOy/ni3xG4eaWxR9FWerIOj3Q3dR9evm5RLw5iJOwG+WhX88a4v31NmM/ImipIFqWp4tHZBmeOcsQMbkujsFUkzmY9xfD0SZq8lhDLP9hKx020tpB1vX1ob57b6Bv3xrqt68f63t3DnRnbYARmzRMQcbCEesgp6fU4NEQoFYspcR9Wa0WJvv/JM+RdBhZwfjAIpKJmxkCnHhM3CiTMwapV2XNVdJqL+mVSz195fll/fIrq/p9X35BX3/teT2HBeu/SoCNW8YkJ+dChicBCqZklZT9rodBZp5GEgwzn4yATHLQBC+sBKdOYUHyPMCyZNITcK1PdJzJDOMDjQ3IVwm9VuiFj4PfV1awtiAyVhkkxirRU1cOiD05qIMmW6TZpbFJsLgYr4EOGAaj4X2lWjxojO1A2jqQ7u2O9d7DY/3OrR393Q+29Pdv7Ohbdw51Y32k9f2MERtkYU49vFg95lKXwamoLZTqEveyXOmYeaUkwi+B7I1SUP1TOZ4AABAASURBVAgV940SSADe10zfRZ8c3tbg1nUwWYzq4HVfvnhBK5cvauWS47KWLlxUd2ERklH+xTIHzno5+UB7jPbo5IhmckzbptPD857F6Y2fsohl6SxYBWAziSmXdOcLLGJMSNYUzpdEvCljQz7j4uR0WidDJbcXHX7d4oFNeGAnRwMd7x1of3tHe+ub2tvc0N7Wpg53dzBmD9SMh9SbVDG+VTTkIDNXkQMIu8y47CZkOCnLN7BZAfKARiXAKVHW83prbXoX3TIBLWOdaGmim8YaYJqwOxtVHY2qOY06oDuvZn5JeX5ZaW5F486iJtalHSZqkSX6C2aymi3IkeQ1OTI1ZpGxIHAVabtOjtmcNeTdEQkdHp8hkHaSXd4fx+z6PDznwI+dA6w/Pu+ELLtcBxdvZNQQTCshOpuQiVeaRrKewO9JPYyPGk9p4unKmPkzQneP/edRe3NKzDmLPWZQV6ElP3kjNoBRj9fbYl8Ycz6gTELOOJeSQpKMdcHnucPXhAZHVuNPVZuBapxsl1fm1prR/v/vj/X+5AN9QQ7Xpz9QU9wr+wuvX7g1l4b/Q8/yo5xzGrOSBQwgX5wLEZjuyscZbyiigOJLGKLCcCsLeVUphVqDcdbW3kgPNw8K1vHOHg8lxkNFuTsxBkUw1KMO+KtkHlPJ4/kc+gIcLhgfxcgMD2bNcwH0eOkHETfWWa/k8PLel0j+iPKvQEa9jzF2+hNh5LS6jwF76/G2bjzc0fWHu7rx+FD3No61tn2sncK/VlmVYl2p0+morqPqWCGUKhD8ZBjk9WaEVuTOpeIsPzzN4R7YZgwtjOCa+/PdoEvLPb18dbH8e1n/UtdXXr6kL71wUa9fWdKFOdNip1JlUPQ6kAmvw8wUYyDxGejDhyE3VPXhG7MU7s+iHnreGfz604M2wu/vS4d2JJkSg5mTnYpnUJSZFT47D3OSfFzblhGBMTVj4uMRO7Ui49Iyzv7O+C67k/WdzDg2uvnooHhebz3a13U87LfWDnV7/UiPdgbaOZwUT3tr8Dl21EVRdaHZqU7q9brBR7XfzCTa7e069bjSuIQVnVFiSYx/MMYqqobu3MJCeW3AXyGYW1rU4uqK/B8bdPHEVrRf1JlNoosYs/6p8+MH4ICZTWWE0LP7FHRMkBGfL9kv/MYJ/NqTzKblPNnTfH6Ox2MN+0P1MV79d1+PDg/l6B8cFmPWXx/wVwn83oTHXc14ouzKFSLGahlCUIgqIEk+nlwRdfOQgBPx5lNISFbm0y+8/rNwb03irqOlnQmi7gXK6K+201XCgM0sprm7oLbqgS7e2V4xclOslapa2XzuOfXPBnRPH4fPpoafUSrn3f7RcMDQoY4T6lPZDacyfJL8kYGRWp6E+MJOPJHga0uDMZtY+xPzMLNeWKgUrAPqooOm810lbixW0zr11OHz3BPMTC15Wozduma+EmLYDq9dubTzjW+cabhn/hzxibTI9p9462hpuftbIQ++Xdm4H9l7oxNRRtKs47O+ZDrvcV88PYwwN8DcrKA+htLW3jHG2R5e2UM9Jr6Hj3fYOB1ypyxTVnQlFyKLZiURbxkoNhTygcCpwH19rgfNEUNbEEV7gQuFNyrRA8c4GVxyTjmCstEz+iL6lVmpysISs5A1odtldCyHqHFba/9YWt8e6DbG63s3H+jdGw91685DvNhr2tjb0cHgiE3BSONmAo8wPpGrwIj6TiojcA6Pz+AbjhmMEh5XMDm3qVji8UOemNrhWGLx64ZW11bnigH7c28+p6+99by+8vrzXF/R1csLWlmQWK/E/kRer/fb++Shw5xBHvmiIsMs+uz9dmPPwXDJv/H8IdCXck8BzlUs7WzK1JEYJ7WREAloJcOQjxiKERmu4GxNOea/WLMVT7IPYMxjdm43N/b09s2H+va7d/Wd9+7ovRv3dfvBhh6TvrN/pCOMFTda3HgRhkjIUqTJAbqmpw/jnmOWamYyM4nxNQqZWbn28XG4128Gl8mq09HcwrxWLqzKv8h1wX+VYHlZ5VcJel1VGOSQgMa0hkT/Ev2cXp1/PsuBbNJZKJDjBJ6elNnsJBKnp7kuYAw9S8VkcqAK2IxKVVDZJLnXxQ1T/0cGh3v7Kl/e2tkpvyBTXiU4OCjvxvoXvCaTiVxuHK6DZ2NliirwwUT+s0HcG0dcHCdXpKQC93oWeUOfm4M8dA193ypRdgS1kVVqWChT7CqzeKrTU+CpQcSIDZ2uYtVV8AkQpnpcIcoRgtcGwfPznAPnHPihOJAMPXOmpJkxI4PMoox5ZnVHGadHZhEqr+8Y98GTIoF5rIKzaVJQm01DHrkZhklkDnvoWmHctNf2jvq/75//1653n5T5fGPhk1T/DbP085cWb3Y1+G8XYntvoWeNKbnDVYlOc8rMCklfLA1jypWwKywzTw/kC5rgaTyGQXvHI20dN1rDO7u+1y+GG84GlbLkN7MpPZPciM1QTnyg88mD1cBOJLAgkPy5nF63K3d3zXvoKCsOraGZ05adtN2XrJZEhxmJ5BG8c2MzqcW7JY0w5B2wRXuH0uZ+o9t46m7c2db7t9Z16/66Hm3t6+B4IExNhU6tbq+nLp60GBFc6PqCNVu4PO68dATuueHqMOp1iPGhSZqOW1AMQCY3wBYZuAtzlV59flFffmVVX33jit569ZJefm5Jl1c6mq9oPUMwGYkFU4yHZGYK0DCb9u9T2Dn6sR7OhA9V6COW4M0M9JFueday5vvM4drMimlgaBTD2CyMQEANHiPsauERT33EQwgNIIlzVTjSdWfrWO/e39a3rz/Wt288wKB9hFd2mw3KQEc8Ls4YBx3Gtje/cDq+MiSlnahNgDDjNTc3LrxR+ujDx97vlHGJoYwPzfCkgoCHNaLo3OPqXtglPLArq6taXFqS/6xWYDw9P/a5EpOPrpVyZlbGu1ycf3xfDsz4Ngu9gJkpAhclH6fEhPHQr0lmrDQ9GACf0w3e1VF/IPe27u3uahcjdge4EXt0dCQ3YD2fmcn1gXtQzEx+mE1Dj3sdDiQboQ5IqtfInSLYhCfnVLaonGszK+PtouaQRSULakJHE3Zo47pbvK2pM6+MAWvdOQUMWqs6yrFiHkVl+awwtF1WmwkBpM/Pcw6cc+CH4EBmPXD4uiAlReaXZeHNDTLmZ7a6GLGqukro+BQrpRCVTuad5y3R8uENCPKow68cFRtRh+v/cZvF0qRRky9PWvsn3358/R/0PF8EhE/aiH/ln/zl/ecuz/3VThj+173YHraTBo9gq4m/QqCgwMJnZioqC6ZGCyq7euKuPDNcalmk3VPZb4PWjhrdY1G/u7ZTHpMfsdo7oyMMj+zi22woPsF8CTuv2AnTNkPQR2J68bl9mmgHQqSPaAu2jTIcDgCWyIF9qCpmdaPU4cLvjzHI/Xd2d4+S1vdaPdhsdIfHyncf93X30ZHuPj7UQ/9d2N2hdo+GOmQT4O/D5GiKCGgkdL6LI9EeWCaLQQEjZbY4usEMFxHyVCDGq8UYcqOowaPbAmfyAm26zCPlV65d0FsvXtZbL6zqjReW9Oq1eb14uaMrKzb1xEYpsMZNGP8GSy2lTO2kBVMA4vDxJvhCn3RBPk6zcNZY56HjqWsuPM0ntdusLV0ODstiGNTjY65TEUb5n79aMJgk7R0zrjvS3Q3p5uOkDx4e6j3G9Tq4uXFIel8Pt/va2B9pb9Bo1BptqhR5HFuzk46hlm9AfHx8AlCdKgsKIcikInqedhYJOXC4YePw+TnBqm5zlstFBy+r/3vZucUFuQG7uLJcjNeFxUXNkdaZ66qmP+GZsQySEDfqJoyRq/PzoziQSHwWDXNklsaAwkOTmeTe1ypE+BrKWGYEy1/vGfYn6h+N1D/sF+P16OQVgmOMVn9twA1a/z3Y48MjjQZDuS42xjdCNFoFvUoVY+QIZjLadDonUTxmnkJiueOhSv1TOUqkPoGXK7Ag0dbWAkZsVYzXCcZrqubVdhbU1IR1T7kzp8wCmgOGbKiVQ6U2BCUFJBNQXufHZ8yBc3I/axyYGrKmyGy1LMUUiEnKUXJjlk1mi1e2rSrmZjU1ZM1YRmbI8jVtBs0O9IOYqwZ83QjYYhUb04aMu4f9OGr1e21++X/7T/ybf/tFfQGO8EnbYGb5f/Xm4f2ri/X/t2oGf2syGQ8mk0mejFvW2Szun8IX2mJAocC5WdI9LaAIs6ImWBD7eGQf7RzjedzGWNuTe2knDIJVEpt5FF/2oso0FB0tmTiypvVk4p/vmWXKKOVpKNrr10/a1DQqHkvvBOpbMQhDx9TrmipgGD5DVdobjPV490g3H+zoezcf650b63r/9rrurx9j4Ex0OMzly3UTGNMiZJBVWRhPvDhTfpg8nNZORUQsVgosIMZCYhaV4b3nCaQ5mslAbduXtUP1QqMLSx29/sJF/dxrz+vrb72oN1+8oJcuLejioolbwkmr2qSIJzDT28qCnF5Z5BggTmoVaQ7TT+ph8BhmsbAHTUMC0eMk0uTDKRzaatoxSqFVjBLrt3oLjO+8xPqtCeO6jXF6b/1Q/s8qvv3uff3Ouw/wwK7pxoND3d8Za7ufdTgxDXKF17YucwJqcpkSB3scZTyvROEpUmbmUTZ3uYQf9YGuOU1OyEcDEVdGHipY8fAuLy/rwuVLunT5slYJl1dW5AZs3euqroMQDylABniVZsaF5OMMSTk8XhLPP74vB2a8moVewFkaYWuRnVqqoxRJbFAa/X5f/vrAzuaWtre2tLe1LX+VwA3X4eGxxsOR/N1XoVudpsNpejiDj72ZefKHYGYMLxVK8i96EMiYz7NwFndaCYFqme8TRK4h18SiUlWDjvLcAkbrglJvfvpObN1Tih0l4z46JwGhczJlfB5Byqs4xzkHzjnwWXHAWJSgFZifljJrufmVkpinkXmIEdvWXTU4tlqUTWI++j2hAVhoxKpW9LooQcGyvnnoGI1GMguqeepr2BKJMiM8OUf9YWf7oP+rt+9v/No//+f+zrI+5yP8MPX/2q/9WvsPvHHx2/Pd/F9Ea++2aLsGRddCLAsViDVDElecxEnxVPjEXRRojFEVVmqMXbxPWfuHQ4zYXblX9uH2kbaPxuqPhZdXCuQPJnlDK9Mpk6f0PVWf25HoVROiGjcuUdQtOFXUtDVmKfAYuMLsiLkpxl+AH7BKrFXiSSEGqrR1MNH9zWP574S+c+uR3r5xHyP2sW493sOI7etgmPB+dBW7i6o786pAjKx8cKXwwYU3B3gT4EVAKA0jVwXZojKC6G1NNK7Ar4GZqROkhY7wskZdu9DVmy+s6mtvPqevv/W8vvrKJYzYOV1YiOoxWawZK+ENbiYTjN9WvlDGGBSwesyMun8CT2/2DDTflUFI9AkYPPW4h8ZYRviHvCtYqxhAnChZw/i3GmEs+jveONF0iOziYNXGQaNbjw7KT2h9+71H+tZ7jwveu7GtB2sj7R8H5L+jXM2p7i3FWRvkAAAQAElEQVQrdOakqgv9qsDrdWvZ6y6gfbPTx935P7v2sKQpM/5TJOIB5WUxMt8qdVFGc3NzxQO7cvFCMWIvXrmsC5culrS62xEVC4egEgQds7jTJqnQLvViyQZP+BmH8+ij8CxbzExmU/g91IBgIfNI8n0KD0fUjJLGg5GGx/3igS3/xAAD1v+JwQ7hwd6+3Pva+PtXFHb+d6pKnapSzRi7ERxEHchqkRfCnExCjk+hQPUziNxnQH47HXlND3P9IaVQg0pNqKYGLDKb0UP+GoG6bsTOK9ddJfRSIk9DPS3UXd+0zBsn5oF5HQXONU89xzkHzjnww3IgWZJDhMx0ZpxkJ/M9h6gEGmytlid7qdPFmK3VoivEvJZhK3ghTY/Z3GS2S+bzM6lidx3J45e+uTYz+fcmOr2e5Vhfzb1L/7MHa8Pf/2d+67dqfY6Ha7Qfqvr/2//mDx1eWar+q47pbwbLh8GVE8rVFzxX0hmt5XFz7lBDWfxwYQVYXWP4dKqouq4VQlVeKN7Z7+vR5r4ebR1ofXeAMati5GEjCgeRYhD+LSkIBkPHabcp+xXUP5+TLpb6eRJcQm+F5SxHpI0BA3a+V6vXiaWvovXjxuhX0u7hBCN1rAfbQ93FY3dnfV931w50b30PL+x+8c66d/qQxa2hXGCR6HR7qjB2KgRTOSjzSN+y14rozXh/snCZWeFtgkdsoNQ2WRMieM9L6I+bhfG1PBd1abHS8xd7euW5Rb3x8rLeemlZr12rSZNWe9KcSWLxbMYTDPCGBXhaaWAcvTrultPMxFnisKEYPeXii/rhs9MaqQC58ms9OVymvR8eOiLMrtlV8cSd8cyqalON8ZcsyA3YHZ4urO1lxlS6sznSLcbzDhuU24+PpnGuH20caW2nr/2jFpYGWeiqU8+pgzHQ6XQVYwUPTTBPuW2QpZP2nGlbRh5kURYq8gWy5iko5rkzoSNxEdzIoY2z1wjmlxa1sDjF3OKCFpbmNT/fUacXFcKUVtsmNkG5jLPPM4eZcd8RCINidFCRzo8fhAOwj3FVgTgMwXK+umd1MhxjvA7k77keHR7q2F8dOD7W4Ahg1A7AaDCQo2EeJua9mNdBpmh8OnFND6c5jUlmT4+Py4RODs+X0BlCc1lOyFmSzsiYODJylpHHNnbUIGtNrJViT/4LBAk9lN2QrbpKdUeZxTE5QlSiTUguGyJDA+Yim6Uu2uz1Zk+l/4aOpJqftfO8v+cc+Ew44Guvz6cnxJKYfJrO+kByUGI+tujqlnmcmL/y0JjHqpSY32RStiTXAT4v5XES/dopuBE75ulPYi3qVLX8H+S47TDoj5RCXR+P8u9ZP2j/qf/2r+398udpzHpbafYPdz5/9YUHSwvhP764tPib83P1wL+B77ozB5M8IhGwx8dgcoZUpAc8lObXKM9A3A2+ilYYDN49Gun2ox29d3dN1x9saueglets7F3N1cK72eARhIEo4KI4Q5RkQicWiMOrnYHLT306LaefUMJObHbtaR530Bw1GIrJ3ay4V0JuhDpXh057C71/LkMTMu8et3qwNdD7j3b13Zvr+p331/S9O1t6/+62buOB3TpqhD3Eo2ZpRCWtMkZFqwaaHneDymhLpIaIlZ+p3GhYgA9mJjNHIMXkbQ7kifBW8uskN2T9x9GdxuriHMbqor7y6mX93q+9qt/zcy/qrZdX9OKVji4sSrWEF5mPJMS+oxh6yqlSm4Iyi1UyiSaSQTLjQtPrZ9NI/txOn+gznG2EN9fMSrvN7PTWaV76zEyXw7JUcsD3QKzLJszfhzXkbwJn9ofSJh93Nw71nRuP9be/c0t/73t39c2ba3r33o7u7Yy0M5AOB1lH4wz/CjW5QnCFkZEZh49tcOaxwHu6G85GvIS00duWMmWpV6D1dqGkzBhbZZX7yIPTFUdVVZp9iWsVr+vFS5e0euGC/H3Y7jzGc6cjisrpOBSkgLAaNCleTjMjj5W4N61E+PA4VRH76T6dp95D2AAfVHjsaY5Zuod+7TAYMwPsdJYKlj4F1IL8fVb/9QF/19W/uOWvD2xtovM2t+SvEBwfHGK4DtnsjDXVK1kuh0pZDo+bWWmPx4OMuqbwa50cZidjNw1KqouQw4xE5MtO4O13JG6izuSvEkw8Hmr5UwPrLpRXCVJvUeV9WPfKotgyspgsMFVoD61IwAzapbbph68NLscFyKqHZk/nmeY8/zznwDkHflAOmD09h8yeXLfZypws8zkwP92Q6s4p9Oakmg0o83q6hrN2sLlEsciwzQK2mZd0O0bNRHPdmvQstanoog7rhntlj9lg7xz0F45H8Y8+3J/843/3N4Zv/J9zDj9o2z/LfJ+q0n/rT//K5Ks//9LfnPT3/90Li533Ij0djQfq94/li2hZEDFepw3GMoBJ2VmbJxKGmSmrRqt3sPQVKvXxPj7a7csfqd98uItht6Xdg6xjDAXWBznNGKPMTL6INpBkrLhWgTg8n8Pve0jSpzqpqtAO9MPjTtOVvYOuMMAqBl+H+66cCWQuCCljqADa6P9ta+9YPGqW7u8Mdf3xob53d1ffvb2ptzF8rt/ZxhN7oK2DsY4mSf4erMGT0GEBgaCLhtcdkCWv17zT3hCksMKQmqWLOl2MzUwVC4vzKtBIvw8Z0qReZVqar3VhaUGXluflX+j66stX9PNvXNNXX7uo156f1+Vlaa4j8idlp0kf5IuToixURCtli5I3TF/sIyJfjtn4zVqb6BfiKJeTKRLxJOdvgcHsAjpvdJWCCb77wj5p2WSMpeHEtL2f9Gh7pJsP9/W9Gxv65rsP9NvvPdA333+ob19f022M2zWM3KNxUqo66I+OuiiGumNyz24o45MVGE9TlnHt8HSqfPo0GsJAJlJncKM1eTnuWQxyhKqinq7cC7u0uiI3Xi9dvqxLV6+U92L9/dhut0teqc30DTgPaAL9hzinmcnMiJ2fzoGzvPFrsylvpukw0BOfgctRSWKw2KuoQQYmo1ZjvBnuZXW4EeuvDmxvbMoxe4XA741GI2adyjiYWQkj89psGme09f2OxMC6fHhbPHR4vMBUaGYUhIMLFaM0RGW8sOU9WJ4WqO7J8L4KQ7aE9bxa0nLVUaI94kjQmoHLp09LyLcnwQg5NNWR6EmdH+ccOOfAZ8iB6fwqBJl3LQqqzNGAtmDtNuZsDh21sVbyeU5GMyavw+PBPzJ6J0/nKPO12DOEssTNk9PjOWg8SnY4GF86GFf/yJ3NwZ+496//lUsnOX6sgTf7U1X47/8Tv3T88gtz/01ojv+zlbm4mSbDYpxOsBLa7AyKEkz0Slx5inRj4fWF2tqxIjuBKppirDTiGf3O4Uj3Nw91h0fstx/v87h9u/yW6mAoObmK3UCs6kLTDEpZpweXJc7YlfDTfjgd1oEPkTEzdL5DtD+rW6l4jLsYnl2skw5tVKg1brN2eOb8aHuom4+PwaE+WDvU+zxqfu9xX9fX+3q0NdTG3kCH/YxhFOhjR4FHzFW3o26v1tQIkwKClF3xz4AxxfozbRsC5REz50fGgG7wvI7VsBBO2FikZqBKEy3UGeO1p5evrOr1Fy/pSy9d0WvXlvUqePlypWsXJP9t2BqpaMcjjYZ9+esLzoMkDpuOgU5CHw9Sv9BnaTuN97F0zBprZjIDjKCBYJViqOB9UOyS4ugR9oKsltogDeD5fr/V2k4j/wcVdx4MdefxQLcfDXTr4UDlVwgY1zvrQz3AC7u2N5K/bnA0ajXxujpBHVB1WsU4UQhjxnUiY2ynaEr8dFwlmRnGZVbGSsjO8DLWSAN9apGvhvnkyaGKinWtutvV3MK85leWtIgRO7+wIH+FoEdab76rTq9SqCivzFOEhPGeC3LOmkHnxykHzIwxUIGeObjF+EmRSBVMvin30OFpQYwdXoxm3GjYZ4N/dCz/ZwX+ha3DvX0dAX99wD2zbrg6xsMh3tqJGJRC22k4zAx5CQVmJjPTD3K4bEzzOZUoU0TafPxDGe8WOfANWsud1oJS4H7sFkM1Ybzmek6pM4WIT9EVEwVjtxJiWaCTAwq0O8lluEDTuGXpFNRZLvTFPc5bds6Bn1wOsDgw77z9hl4vIfrCYiV/VUhVR2UTWrkx64gqegId5iVLfuarh8HDQiMxZadQysQlM1OX9WY0TtE6i68dtvWf2jzo/qH/x9++j8tXP9YjfBa1/fX/4x/diaOtvzLcW/tt3A398m4fnaww7BJqTRZha5gy66RCywllnSUUfUkij+cb56ijsXhUO9Kj7SN9cG8LY2Fba7tDDUhH1yqetNr5WzwOMNZp+LWHZpIjnOTTJzycjmNWzOMONxwSdSWsI1/0CcpiYHQjRglbQlVtsmgaoOF3j6W76xiv97f19q0NvXNnXTce7OnOZl+bh40OR5UGk6BJG9XS7wTcy4xtgjHaYmhg2CBJAe55W+wk9LpdkqjCk+VhpAHusa6qoECDUjtRaoayNFLXJlrsZF290NEbL1zQ1968pq+/9Zx+7vUrev35VV1bmcfIlTpQC41kbSs/AgxMMJyREl0s9WTzOyrX09gX+9N59fGQnNcuio7SE/pnTOhYSexF5O52hqi87rF93OohmxIfQ/e2uuf1d959pO/d3OApwr7W9ibaHwT121qNehi/HbWxVnZiFiGf4GGDzCT4N+ba+Zzk4+oggTORJxHSNpPMTJmyhe+0y4zrnOUy6Cg7bkkBL2x3rqellWWtXLwg98IuX1gtrxG4YetzMQRBj7yEERl1WZnxRufHx3IAdsPvzLg9QeE9uovhKDz10PkbGWaPO7HM/cloXN51deP1YGdX+9s75fdfjzBiPc2N1wkbzsycY1igZV6U+lLRAeWCDzM7vcflaVs8/nFwmTEzoRBEYeTqiUyJww3XRsYmK4IKWXVgpHZ6yhix1l0inFOueuVpQoMcz8okC8glRM7Pcw6cc+Bz4UDwRflDNacyL/29V2Y7dxObypP1hLnua4mvSanuMren8zozl1urlLKhVwRyoWFmlPdzWt5jTxBQK4aOmpT8uweDjnWXf8/6Qfqn/+v/6nd+79/4G5kV9EnuH3XMdeenr8Ms/8EXLn9vLoz+woXyisFkFFkoR/4boymrhUFCy8NSpcJMFUZ5slc+XUxNhss7oDRbVdo9bjACD3Tz0a4+wPi7t3lMmjRKwmvgpaSM1RegZ2bThM/g0xets2SctOPptGl9vpglBfHEEINU5Qs/BzhTcMbp8YF0B6Pn1tqR3nuwo3fvbOjd2+u6+WBL65sHOqB/ozbLMECqqpYbom44RioLVOZCavCuIEuGpeU/ZeZAMjVDMhVeJmV4m4tQiVi3yniJsxbxLPqvDrxwuavXn1vWz792Sb/4xmV97dUlvfVCVy9c7ml5PihiU02GWe24VcIzHqyLUT4nC0EpQtGABP0puOTqi3+6HIZgiJ/JzDQ7pjI3vfIxR6yQU8nfycaBqn6jsqHyqlpqEAAAEABJREFUTRV7KG0cSQ/3xrq10de7Dw/03bs7+vbNTX331nrZbD3YONbeUYvXNiiHSoFdb42y8HH19wN93FqMFUfy58xUbTZtjyudU4jyIIHssKhsRSJkeNNkfucEJBeZqSvV3Y7c67qIIXvh4kUVI3Z5Sf56gd+DlJguBYgdNCVPMzM5DTOT2RQ6P0454HLi89xDx+mNk4jLjoMpp8wc8qFtJ1nj4ViT4WhqxB4e6nB3T/7u6/7Wjg62d3W4f6DRcV/tZEI5H0/Do8s4xkrRAkPDWGSfa7M5Pa3QdeZZTFOffH74XoAIeJKljL3nS6T5T2mNQ1QTO2rQvU3dU9tZkLqLyt15vLHzU++sVWWhwzZHB3ibvLP5RA2lkxCCz555WrfXdwqZssOezXx+fc6Bcw58Eg4E5pfDy8zml1wZnawTRtzB5JXrMUwKpRDUVnXZnJZfGmGtSszvRuiBrLIOYm5IEDTWH6GNzsL1YHKlh5EyP9fVhQsr8nXm4cb23OEk/pHcu/S//td+8z95g3zm7fpxYKplPoOa/u//0h8//j2vvfJXqzT4C53a7g/7R+3Av2nL4t3IYF6UxQhvQmGtYE4yKaG0c+a+MnEpoMiFUh1NDMN1ogdbx7qzvi9/Z/b+Vp80CftY/vh7jse+dW1iXORHZhAcs7h7TD3+aeD0zFTqqCpTp2Pq9QyXuini/XTB8Hdgtw7w1u1MdG8j6+bjhsfM+7r+mHZj0d5dP6YfR1rbOdLu3mH516NN0xTlX2OEdDo1dDuqO1FVmKGWL2iWg2aHmcnMyqUZYQC0oUXqRpOxnN+DwbGayRA6WcsLHbyw83rx6rLeeH5VX3r5gr780grxOb16SXp+RVrqSTztVm6yWiy4ydg0boL8PdCJj0uUCDDOCJXLn6jWG2Hw28MvMtyL7mPoKCyDZzGaKvhW19LcvOTvvnfhA6zXJEn9Qaud/Ubr263urk10++EI+TtgXAEe9htrB7qxdqjbm/ta2+9r+2ikveFEQ3jo8hBjVA3xXrdWHYM6KIMYgioLsC5IVsHHKKqS81YnR2ZOeDSTz9P9eoLlMEFWGubR1AhOxZCoqkpz3a4Wlhblv0TgWFhc1OLSUrmeW5hTTf0KVvInGtZCq8FSnyJpQmfNTOfHx3PAzBQYO0eMgXF9Apchbhf++j8GGWK89vtDHR8fy7/E5b9A4PAvbvnPZrnhOuDesN9Xg5HbjCcKLhEn9MNJ6GPrqJEh/S4HC8Xvcnd6yxccz9cql3YiPeVGpuGGnFrVlep5+SsEBZ15+fuvbT2nFLvyR5DCwTB7dzYhLk5vtqEqxL7fh+swB71Vwfcr8APeP892zoFzDjzFgZlDRGV1SYrM+5DFdM0F2YKnKGNnuRFrGLTyeR47cmM2W13uJ/JNIa5VDjMrYc4eBpmZQsya8OT3CLsj1j3tHU8WH+9O/tHjduEf+7V/9S/39GM6wmdZz5/5F//h7aX53n9a5fY/x6hap79phEWUqMRCpRQKW2EMcVdoLPCZMBnNyMDzwRzz9FirDV0dTaLW8IRdf7itd24+1PU7m3g0RxqPJew+xSih/1HSMDxnKExPyEwjn+DzTPHTUp7m8ASnOasPu0LDSdbOYaMHeIs/uL+pb11/pL//vdv6u2/f0jevP9C7d7d0e/1IG4djPHW0D7EKNLaDZHWtVe1femtGymk8BYZGwtBw+LeaG7yjBl8c9JImBM0ENalF8BLXpgQPG6z21r9AB+25+VqXLq/qpRev6Ctvvayvf+UV/cKXX9WXX7miFy/Oi1NLUZqDYkc+AlkRg8cXzxiCjHT/sCBh/yiTkI3tSGhlDmq07Jm++EjOFwbLw7PjSDeFONIfFZBNIwz5vf1j3X+0rQ9uPNLb793XN79zW7/19h198517+s7Nx/rg4Y7u7x5rc9hqr5EGMGiIG66BJ434xC2XE3xKIwXSuzCqhn8VTDSLMlcUeLtbdTGaa2VVgHFlDBNwRVNC4slsyv/MONBANyCCTN260tLCvC5eXNW1a9d09epVXb58WSsrK/JfI4jcp6j8cHm1SAMYX4tBVRULAgxw0Dx9FHR+FA44Hx2wS2dRbvLRot/8v2odHR1pb29P29vb2traOoX/+9hixI5GPIZrGch8yu9ojPuZOe/z3tFOmpI3MeZmJjOjpg+fZh+d/uGcT1LMKENHKhawUHVU9RYUunOyHh7YzpzKawQsam2o1BhQVEv+5IIEGTNT+VIrm2c6o+kRpoF/ZuIO5FenIKcBrpODfqcTeJFznHPgnAM/HAeMueZ4qvQZhW7KKsiSGZNQzEMWvlTAXEUHhKpSQB+4UWuk+xc9swJrj5ckD3EBT3NgdSibCr22HZFvrJWlBfn6pNCxQVs/l3vX/pnDw6V/5M/8mH5f1lupz+ows/xH/vj/5M6lpfAfrvbiX9N4tIV7MNFT2GCqUF7koTqSiDtTLAaFEDR9/JrV4n1yz5MzxUItwzPQxzv7eOtA799bk/+3q9sYE+sYt/7YF8KYEAwOhl3GiKAJ0JMitTgCA+jgspw+AGdREvmYGTlEORNkUwmdspS9DmG34nWTjgYqBuz6dl93Ng9149Gevnd7U9++/lC/9e5d/fa79/Q2hpD/hJh769zgpSOqOl3Vda0ab2BgIcjNBNY0UG8VEL4CeOF8qlhEHDRC3l4PyUSAgGmKnBA0Gh6tVa82vKtBl5cqvXRpXl9+cVVfe/2qfulLz+uXv3xNX3tjUa8919XqolRb4pHmUP5FsMlkrCm/Ic0JSQSSHmcuOCHPp/OCAC7QTCKptIDIj+T0/j6LUhHtLuGZj1m+M0mlbVMOJcHqgpl8JQxPbA/hDBMONO33s7b7SZtHjR7vDXUHT+v7/trA9TXG8f70Z7Teua/v3niom2xW1rYPdTjE0EDCAgt/PddTB9TdrnxsKyp0GRSymNqJMsaIy3Tjco0HFBtX3g2jvEOnR6DdXOTAh+TjIGWFupJB08NQB9Xdjvwxzuxd2ItXLrNpuazlixc0t7iAjNUoGJXHQ95Xf52AJjDGjLkbTfR/Oqb6whzpC9OSDzfEeZjbrIS3nSFl3kgNm+hmnDQZNeVLXIP+UXlVYHd7RzubW9oFOxi0/msEbsT6F7gS4+9zp2KhqNhYVHWQI4SgiJE4g18rmPxIjL/ZNO7XHwVT0lmI61m+rKAM/VRQKcVabd1TAv4OrLoL8tcHhDGrTlfCM5vqjlKo0EuGRgWZViAwRR/TFjdinb5lPpElPj/mTKQ7CJ49c3g25fz6nAPnHPgMOODrRpl1vjA6PQ+BmcksysxDE0nKIaoNtZqITqg6Mp7OuKfWzKRgXvoEQT7dTy5EQdlJQlnzoDMa9FWh0wz9EebmdXtt761RZ+lf/G/+2tYf/Ut/6e3OadkfUeQz1yjf+FVrfvnaV7/9wnL17y3G5q8vxLwT0PppNNTw+EiWJqXD/nMvzvTSL1Z3Q2G6kgwozU4wvE4d1bGSseA3rZX/brXl/ylp7Vhv3z/Q9+4PdH290aOdvkZpqKob1Z2vVHdMQfDaRxNm+/tqrtvdmHW9y5okyBW4Ydq0YpEX9agYwJ1KPLIN6nUdBj2oUXiIRbBzONHDTR4zPzrS9ft7eu/Bgd65d6B3Hxzp5vpAD7bHerQ30sb+SHvHI/XHDY/pE9U7jUqRBauuu4S1FCsZuyBvbEYqEqJSFgsa6aEb5Q55aYrnSnKv65h2jDGIRuOsIY+zM4ZozxpdXar15vMr+oVXL+qXXlvR117o6StXK711qdLzC9LFnsoXuqiK/maMcoNvQY0qajAWriwfD6OuEKVgEk0qoeWgKWiEAjeCUgmJ5pJNBCqTg3Iecmd6WpIALNRHwQ1MnzeFnJOmfBmMk/AJXTgEnXwCp+nxpJa2TJGJG9ZGkaWQhA3IOMaChV5kraafEPeNxUG/1eOdoW5vjvUOsvTtm4f61u0jZGugdx+NdWuz1cO9oMf70sZR0i4G7+EwaQDPG8bAm9eNgWZHdVEAFcaCOAKhI8GEzN1ZaBZlZgoMgPM20lYHlxKMzxiZ/qh5Mh4qYwAHJUUMHoqo06u1uLyg5dUVzV9Y0cLFi5pbXVVvcUndhTnFXiWLOgVVaypDWU7f2ertc5iZzh4lL0nPhmfz/CjjCeJet4cfBb/neKbZlJqe3jfvowMhhpfTPk/v6pQPz1636BmH0/Z6PRTEqkoqCPJLRa84ZfFoScPDvgb7R+rvHehoZ6/gEO/r8c6Ohvv7Gh0ckAccHaoZjJTdszqZYAS3jENSGXvGqRODKvO2kQ79zKTz+pOyMvI9myiZCTO79vsqR4DWCZARyw3XY+Bho8xTgOSgQAtt8diwrefU1POadJfUdJY06a1q2FvWCIz9XtVTS77idUWQKCrRDkMvB2UZunmKVi5X4vA2yxUF8adOyuksBHe5DrT1KWSVbj5V9vzinAPnHPhEHHD94JgVCqzVoUzggIIx+Tw9BTrP56/5Gsl89DJNNacxusE3t22MyixOLfM9t1Nd4vk9n2Qyg6ZU9JhRPrgxhZMR80NVNOw1sVZFHWLUDqyjx/vt79sYVn/6r9x9+Ht+1F/+mraMxn2W57/+v/vS6PUvfeU3X7u48P9eqPL/oPHwKDeTHJ1RJ8wwM7mhNgVajQYUZQmDuCOD2awA8kVdMs5a2BDlfcQHPK6/8XBb793Z0KOtI+0dDcVTeOE0EfaAsDOUUpIPgjPYizOGHsg7bNPqRBPkB9TlSejbkhbIFKJkDE4jadAE7RxP9Hj7WLfwvr57d1PfubWut8FtLJ2HtGH7aKJjBrXJHfmXfRQ6slBBLwKvAbnKLFSADFxQCbSRGeLT+6LvohHFuKuiYqeWxSB5Y3Io/fFFKjcjso1UY4YuVEkXF2q9cmVZP//Gc/rlr76EF/ZFffmlC3r5Uk/LdZb/Z67QqpCnSzJoW92RMKQTHCkw7j9zWpaeIEi04RQ6Obwc4DxJOBPQl9lVCknp2UzcN4yELBY7zsIa6vTL03gpk+RzM5HoY+pj2zCJGga6PX1twAuq8DqESsHgPQNp3uwoJcKJVH59YO94Ut5XvrtxqO/dYiyvb5Tfff3W+4/k3tj7m31tsGnaGSSNclcTMabmqCVoZzpS2s0uCLJlXLxdZ0FV5TQzhRBkZlN4MzEQBCwncafAsp6io5NjbqGnheUlLV9Y1erlS7p46ZKWV1Y0v7Ag9wYXvpAX9hUewSLokMBpZnz+dJ/e31kPzazweHbtoY/JLPT4DJ7maFEY0zQxDp4yRaELU1vc943/8kC/L3/f9WB3T+5p3XGv6/qm9vf2ijd25F/cIp8roLKYQMbMoGknbZrOX6+rFRJvKgeSzXhlME3IFkr67MPzu7x7eBan96kjUZSmiikB5YCssyBFR0f+28X+ukDuzCt35tR2Qd3TBON1bLVa9FSyqES9SSZvz4y26yGo0YdUMEv/RKGlT5T9PPM5B8458Gk5MGA/+4EAABAASURBVNMhs/DD9EIWcz3IjdcUO2oDa1usJAfrVQosmugWL0lWD9BRs1i5LB85BTn45LpBg6DdsN0a1rfjSa4nmvtDB033f/7f3fvtF8jwIzs/vqefssp/9596ffhLvzj3mxd67Z9dXez+9nAyHg+wNo/HKO3Q02g0kv/uoi/grj6nEIxA8cEE4WnIhIZqrmJQp6rlivyY5/qPNzd16+5jvX/rgW7c39GjzYl2jiT/0tUIg601SVVQ1SGCBZc1lkDAJDGMvwDtkJJqVqsu92sQSUt5Iv8CTH8o7Q8k/ycG2wfS2l7SfTx3N/0XCB7u6Z1723rn/pY+uL+h+2tb2trZ1VF/gKezVWQB6XQ66gFvc/EyIzLG4LrxIkKPF9DQoC597koWlU1qrKWVjcpf5jpXPAY3aEuVVcKxqIVO0oVe0tXlrOeWq/IqwZsvXtBXX39eP//WFX3p1RU9f3VRq0sYOzV0qd/X2PFIYqMl7CeJWsXyZGYym0I/zMFCZbQ2AA9nkG/TqNd3i2dRDNqQVELzChOeGUDeyNDHLHkyWUiXPCwyQnpQlMHfECuFGFVVleoQgSmGIDOjb6H8ioRvelweDhn6XcaSPYg2DxnL/YnubQ10gw3IB/c2kZ9NfeCydPuhbtx7rIcbO9o9Hsh/USLBHwWb1oN7t1d31K1rZLEStRUjXxjiZ+EyqjOHX59FUqanT+C7X0/zsQ9sMCo2L3W3q06vp7mFefl/UFlaWirvv164cEGreGLdsC2vM9AmRFgzINIl7tWbWeGHx7/ICDTOx9fDj4Lfc3gfyfqh03nncP6dxSxjRHcExvAJgjytIs1Rcz/CK6+bgRHOcDXoqMmoKTpqPBhqOBiUL3D5l7b23ZDdRkbADp7YI/fQ4qkdDcZq3ZJEMgLzNLIwOGRRoq7SNhrlm7HEhSMrIA0OEQIjQzlLa+SLjfd9isSdE3CjzCnKJ+i3oSNHg1e14elAIkx4WlTPSXVXCJNCpwPmFD2t6shClBxQPT/POXDOgZ9NDpixZqKfhJ2Q0BWOzEY3x4o1OgI7YUwmzKwvU7j+anNUi65rQyibaM8ZsQPcvhLGRjsa2mDcXDga64/f29j7w//G33h7ESI/kjP8SKieEP1Xf+0PDN782sv/XUj9f2+u23mvkaXO/KL2j4/VZbH2x6m+6zdzFnghV9SElmSsKgH17vAFJ1bkiUEN/Dxmkdk5OtZjPKG3eLx/4/6hbj880oONVtsYK4NGatHT8FkRy6/qRMVoqkAnRnVipV4VNNc19eaiOt2oUEU1KegQS3gbY+fR5kh314a6fv8A7OnGwwPdXjvGoB3o8e5Ym3hgd6joEAtx2DQMsMlCpYhxUWPsODpVJTNTEPfcesy5LE7i8MWJgDuBwFjFKsmiLASEQ7RFeJmbspgOWEgnWNehHWuxI11ZrPXy1a7eemFJX33lgr6E9/W1ayt64UKty4jKMuvXPPloCvQybctq8B46xngwW9qRJDgMMwl/6JNxCvTL4dQ8dDyhF+hffAKjn8A9SF6zw/M6Lwq4cKMPsirXKRO2ylhojkRIoxXIx7yT96/H+M51KnXqwPgGMYTCiaYDjPatw6x7bEBuPe7rvXtH+t69Xb13d0cfPNzV9bUD3dk45v6R1rByN3aPtX0wZAMzKq+EjNqkCfWHGBUjtBnLyusIXNMNgg/ZAd52hzjMTGams9ckl2tPcyTkO5tk0K+7HXXn5jS/uKjy/ise2GUwv7RYvK9z8/MqxmuvlstzQPl4WYc4nN4MXP5EneFTtHbW57Phx5EzeI0KYFxUZKjIWBZ7y4TxOtGQOTbAszr7pwVH+wc62N+Xh/4rBH10js/F4XBY5mUzHpdy/v6sy6blIBPyTkVmJjNTCCdppGcLcrSBOs1BRGcOys+uZm0zMxUahGbIE+VcbhytBY1VsXR0NYk9tSxACUMVJavs3lcWphZMvbJdqaqZH0GyKCHAZlbaKEl+zHjocYeZeXCOcw6cc+CnkQOWmP8oQDbGCX0g1jp/euM6o6262FAVy62p5S+fQJQRa48jU6YVOg0dlD3ErojYAx2cdWyt5fH+cBT7bXhrr+n9L7752w//gb/0No+sfwS8RKv9CKieIen/+WupN/ov0/j437ty5dKd8WSCDq3Lgl6Uvyt4ZwIQyDDBjSGHezONa2ei5y12DAtDjrWGKWh/KD1YH+n9Owf6Lo+H37u5ofvrR3hns/oTiSf9yujs2btm7u5u3ejESPEFjXETZERWHeNN2cOrsrbT163Hu3qHR87fen9N3/pgXd+9uaUPMILu8ch5fX+sPR45H0+ixrmWrJaFqRGalDVtZ1LxvuJRDqRZEQc9dWT6miyUO20mh5kEHWOxCfRPweQLiwuOJXiWx3hjW11d6pR3Yb/+xnP6B776in75Sy/q669f02tXl3RpXuqZFPBKI5sYdlJFHWamEAKICG6UZKJZitShT30kqGUwIxQw1gP0K0BY7tAX2uA5pwjyBZ1uK9mTeIYELaNEPgEcxYUcML6NcRPGuFupqYE0fVQiZPDaTEjZhush6bt96bG//4rX9b17W/rujTX91vsP9FvvPtA3P3ist+9s6c56Xw/3xshKo0P/yTGbU5nEgSmI0JT3p5mUiQb5ODiEYeubLzeqPfRro+4ZAq02owBtmZ0Wg3wsZ8gmmp3VQtvfec7kDxjJdbdbfkpreXVFbsAWrBAHc4sLqjB0DaHNlHcoCB5Oayltm0bL5+wa0uX6i/wx4933Cz+uD2YmM+QLJer9nmFGL7twIBcwXZ4G25x18mvHZDSR/+qAG6lusPpvve5ubcu/rLVHuL2xqV28r27c+pe23HjNLo/UV8bfInSnVBlSjGIEgvr8tsOQb2+7yxHJjHtWpgWpwO+cgSVo6QSBMGh2ZOhw15tc0MgwYpGj0JW/55aqeYzXRam7pNRdVNPpFSSM27bqqIkVei6wHMEr6m4RIm/DjP55eM6Bcw787HHA7S3vdYsObUKtFvujxYht0BkpdpSwG1AV2CIsrDN7hrxmpgQy+q9VhERV9FVE6XVRWz3WqhoDq0mm3WGeu7c7/AcfHYY/+b13vvccmT/zkyo/c5ofIvg3/y9/auvKcu8v9/c2/vxkeHhnvlOzePC8l5wZBe2eBQ8z1wZjkklmfCjJVxyDgcL45EIBI6/uYLHB5DEGx+Z+o3sYrzcwWG4+2tH9rUOt7/e1B/ljjJwB/G+sUkbhJ0W8bAapoEkjYbeWH773n1HaOk56BK27PHa++fgAw3UH792G/FcSbtzbwGDe1TZE+4OJfHAiRme321VgwCNtEkZhZsTdkJ0tph6G0g9vOchutEVli0rmcZ30U/JyTZPUTJLcUIpZqi2pYxPN161W5qQrS0EvXV7QWy9d1M+/+ry+/toL+vIrl/T6c0u6thoxdCWctprQ6THP1ifDRt4GOj+tJ0ohqBzGp4PgU55OEEr0zXIlrEEQMGYhSx/oAtfEW8C1gJfwdjm/soJ8/BNhggwN5bSCKFNFg9n4KTIp6rouIUkQo69ZGifAWPrGheHR1gFG7N5Ed9cPdevRfhlHf6f57VvrbE7W9f6DTYzYAz3aHRQjdtR2aPKcugsr6i2uqju3qJrH+lXdUahi4Z+3y5SmcX8FhR2VkRjoc2nIx3xQooyr9/VsFposHwinH3Erh26tzsKc3Pu6hCG7sroqhxuzvYV5dXpdGQZxm7Na+kz1JZzRNLNZ9KmQ7E9d/6Re5I/uXumOmcnsaZQbJx8h+D0hXULRIorwj72xnIEJJTDx33MFQ7ythwcHxQN7sLOrYtBiwB7ile0fHcmN2AmbcJ+nBo0gK7IYLSgEvwo6e3ies9eBMt4KMzubLBnScIJZGZcXR2KyZDrvY956aKHMlYb6Tt9tq3sqRmzXDdk5JTyxAu5VyVVXk1jhWaEc7W2ooNCBrgpH4AdyrJPDzGRmJ1fcy6XRp9fnkXMOnHPgp48Drmsy+qAtuqKHMduTv17grxmkEJ902PUUV6gRlMNU32V0khk6g9Dp+L0KXdVFR3XrWgHbaPdoaJtH48sHuffH37u/+w//G39jYxEyn+k5bc1nSvIjiJnlv/N//RMPV8L+n31+ufPnRofbD+pAt1GUkzZjIhgISuwIMowrTJUVw8HMZLQSEoVwwICMVUeGIdtgOI1y0CEe0vW9ofxLV7cfbeOhXcMAfayb93f1YKOvHYzUITq5oeyYMkdjaXMvYQBP9N4D/9b6SO/cP9C79/d14/Gh7m719RB37/r+SJsHfe0eDHTEY8cxjxLdyKxore845jBCKtom6EYMLTPaSj0+mGbEgfflFN6RgGA4iGf6mCyxrGCJtUlpPFE7ahThySKPyzH+9eKlnt56eUm/8OZFff2tK/rKqxcxXC/o+QvLurgQgOSvEvQqCcpKzUhNM5YvuhN/xg5/YLNa5172D8nbp5TxHhG3J9AnPaAt+Jl5WpBV0Y9QaDt9ulWMWQ9h12m6xx2GsAtMaJOjpW4uPUmwRiFIBnOrTq1up6sej9Q7nSCjvWOs1/3DiTa2R3heE0Zrq/fvDvT2zW195+a63r27oZt4Y2+7MQvuIQNruGk3D8baO5rIf7HANzHY+mVTklMlc+5ZlLyCAvgD48yMpAw8BOSzM9BHHEg2dlIq8utfRpvgwZt5XyOTex4P68qFVV26dEkrly7K/xPX6oUL5UtcC4uLKsbrXK26a0K0pCBYNm2PG1JTgzbT9qzZYWZP2kh8lv5FD2dj/nFh0rTfztNEZ56Fd9UR8QA4qmCKniAV/rtHtvFfDxmM1D/sy99pPdjdL/8mdndnp3xZ62B3j/QD7h+V/8Q17A/YaA+L8dpivLYYvImnAblNRY6DjDpCgajPYUF6Fn5LuGmN0XOg4US2ExqJOPQsc014ks8nJUlyfshzEEmKSqFSG2v5AlN+Mqu7IHN05iVC1YSgrbp4aGsl8rYxqA2AhiV0jkHHXMahGzLUgc6Pcw6cc+BnkgOuA1zfuG7N6JmsCr3RVa4wZIFhY5kvQMDtryDjb8YqQ8EGyZ2MJCW/RK9gVnAlmZkiesfpNtycWDduD9OXtgfhT/2tb37n9/2X16939RketOQzpPa7kDI48Y+t/C/vLaSDf3cxTP79mCe3g7E04F5q6H2WqcAVbYjYWaYmS4XJaRo6eegIvpCXNBilqtbETAMWm+3DY919tKm3P7inb75zU7/zvbvEH+nW/T2t7WSMUmljP5X3Iq/fXdO337+v3/j71/Ubv31Df+d3buu337mL125Ntx/vku9Yu/2REsZ1irSNgTJfbBz+uJvH/e7+9Pb5AjVrm4cz+D3H9BpW085MPxOLi+hjDqYEnayJMqHhTq3bkRbJenWxo1cuz+tXfu5l/cFffkt/+H/0c/qDv/cr+uWvvKI3X7qga6umxa4QPUFRMAMgVNGCKh5Vd/EW172uvCrnV2GYVK5pBrHP5iy0nyVgrI67AAAQAElEQVSVpwm+IDsC1wWMYyTuaXScNpOAceA8ainCLTGfCixIjkgfHepIjUnYr4xNX3fXdnTrwZa++d4d/Z3v3tL/8Nvv6m/8nXf0G7/1nn7r7dt6+/aabrKp2abA7qBRf2xq4Fa2WsbOUxAPoZLDX7+QAgYFdYqYya9Alj96sewt48aZ0/vdyu8/uVfaTt50kt4U2U6llJnJjfI5PKxLeF39Hxhcff45OS49d1WrGLTzK0vyMbMYxF5GZR9ipbjMjLYG8VHi4nC+kcw1Fz/l55SLH91J54HLeYyFPaf8cDkbDAbFON3f3y/G69bmptbX1rT+6HHB5tq6tjY2tbezq+PDI4zXkTIbDzgNq/l03cSYOq8dOrn2lpgZgbfMQVTT0GWm5ENPmOsLRMTb4ggypNCmsubplDEmhxGqQHI5SnywvVWLPmzRQY5czeFx7Ul4X9ntyHqLss6CQl0rY7gm5DmhV5KhkWCGx1uPAzOTggk1XOCtdWT5zPOYSPf7ptlR+ju7OA/POXDOgZ86DqB6NJvxGV3jOiNjwObAglt10SuVFNBa3DvbedcNDuPxVrQsM1MW65ZMk0y8IONUa+S/sDPJQYPGemPVf3h9d/RP/1v/9t/7pT/zGf6zhHC2cU/HP/urb3zD0ou/73965+pS+PXQDP5ir1vdqoKadjIuX2xKJk3wfLSKcsXsRkcLY7wlZiYzk3ukmqYpoVWmTi+q478fiwerSVk7hwP5F3cebRxh6OyBAwzTI93ZHOj+1gQMdNdfRVjb0/X7O7r58FDX7+7r1sN9rePh2z1udDRuNWYgqm5HoVOpy6PfubmuOt2gGkuMJ84sRlLAUKEJLEpJZWeCIUmqMmXdEEmivcSFEDDU9LHVCOtk0iRxyvshS8LRqLlO1gr9eOHCnF7BC/vGlTl95cVlffmFZX3lpVV9+aVlvf58R89dDlqaFxyiykYa4p10mmPnW5ayBWUWs5a6sRHlmwGTZHxk7vu65cLrwhdmCyfp5Z6ePlxQHU+nqtByeg5YUIwu72aSCkUPISmaInm9JLCei3VUMUiRPlchqYKXXTrfrU3dWuX+ZJLpU8bwlPb6ifGUNo+kjQPp4Z50b3ek23jMb64f6AO8rtcfH+mdB7t6996Orj/a0821A91j7Df2RtobZPVHSSF2kJNFzfUWND+/qPm6qy4LfYcGxdxIecJYThRhTgBKY5mn0ZtoWSJ048R54f10Hic65mPs10nZc5BPMjMFJr4jUkev11Nvfk7uhfVXB/wXBxaXljQLVy6slHs1smYxFCY4Tfe6JuQZm6rwN8lbwcfspO2BenzcHLPkzzOk6/T/6RbM0jx8+o6YJ5m+TeF9nmHW11mYKRzo76x8GYeTThceTRIGaIsXtT0Jx+ofHRcvq//SwPHRkRxH+wfax2AtwAt7sLdfjNcRxm6L5xWlIkYAmKoQmevM/RrZqepyHS3QPyvwtiTGXcEkJlT5FQHkWkjCDC47gesZIpMguI5A+RsEHGzlyQ4lLrKD9KwgITuKXTVuxGKkZjwkBfUCxuy8/Mtc/hpB5qlQjpUS7XWj1csmyieIuQ6AXDmn8tvSYlJL/UloJ5lZue8fZ/nq12ZP7vn1Oc45cM6Bny4O+PIWZYpWSeiNjN5wzZDROcY6OQ17EkatsVHOCa2RVHR30W/mF025TmbK1lEKXZxGQZgkqDGnnrUw36OWoI294+Wjpv5H+nHpH/8v/qNvvUqln8kZPhMqn4DIX/41a//I/3jxxhuXF399crz9F6s8uo0nsknjoSoWBX8UG2FiylmKQRnmJhaQaRWJIHkKoVg/iMcss2k6y4Emrel42Gr3sNH63liPtoa6c/IPDNxwvfFwVzcf72HMHurhzrG2D0Y6xGt3NEh4daUxhhTOXV/TMGmcdvaKpFLHdAATSb4kKBv5MIQk2mAFIQTFGOWhQ6dHZrATgzvSeNTXcHSkdjJUxGuziIF8dWVer7+wqi+/fllfe/Oqvvrqqt58fkkvX5rXC8s9XV6QVnvCCJOmxrPUUjbDs1Q4EpRMBZk6M2kEKnHSPa7TMMk9ReQ+CcvdD32YmczsQ+k+NI4EIyxyG3g9ImvJTuj3G6yw7C2AdxZYQJk1gUU/RlNdR4z3qE4tsVfAaJAsSL4ZKb9KcThi/Pq69fhA79/b13du7+pbNzb0nZtr+h4bkPfXjnRzs6+7OwM93p9os5+1N4k6bKKOALs/DRma1iolVfLDaFTgyhwYFKEs6JlmZ0Xu+WbESC/3PQ8QeQqfzGTmiE5KylZCN+QbyrT0dcJ4tDlJyEDd7RYDdXF5SYsry1rCC7u8sqKl5eXyk1q9uTl0Q8ezKkLSAMUoW8iefkDtNP5FjzgLHWfb6TIyw8xQmoXP5vOynneWDrsVkRXni4MHDVzDImS+0IDn4+EIA3ZYDFd/n3Vvb0/+qsAhRuoBXlh/79WN2QGG7eyVgcloLP/SlhuvGRqJQZxByPSs/h8kzMhHq0zWk5FymeHK5YyA+aVTiMPbbdRh6KlSJ2UbOp6QpyZHpVCrZaecWTgyC4l156XOPMbrnMqvEmDctqGDgdtVY+RnnrcWRHGVVhiVnDmZbgouk6T5Lb8myjlrL9Hz85wD5xz4meMAy7FcJ3g400uoIta2IKFbXK9YNa+Mvsmul3wtRdeIw8wom1k3G8IGHeMrfVBLnlaxhBkahlKqIOc2iyvCEU7Cw7EuH8e5f8zmrv7Jf+c/e28Jcp/6pIpPTeMTE/jGr/5q8/v/aO/my6vdv1BPjv7SYifdWqxzc7C1oSoG+TueOcOoEFHOAUjJBLME0wDMMVJNrYTnLGssg2PGahcqjBbfEeQOnr2oLYzUB3jort/Z1Hu31/XBvS3derRbvuyzd9ySJ1FfC21TkMnMkQkZJOpIluRH5iNx7YNbIBYc6jMfLHEnZwzVjIcpFWQa7IiMIN1QiAkvIGtSbFXlsTo21jxpS3gjr+Bife35C/o5jNhf+spz+qWvXtNXX7+g155bkv/U1nLX1KF+NZIBX4wstFKVBJsA3KDdmR6I9mSb8izrsznMpBl0crjgezSlhs3DuKBJE5o4VmtjJRvBh6GSRieYaMI4jRmvBi9oK5N7i324GHJ4J7zV0tGg0eZeX/dxwd5iw/HOnbVivP79d+/r771zV3///TW9fXdX19f6uosHfY3Nyg7j2G8rTRjz1nrySZetooZIE2n8/5+9NwG2LTvLw75/rT2cc+7w7hv69dzq1tCSEC0EEiBAgsQ4xmAgJpRUjgFbpFwQykVSTmzLgTiKgBRyqNiOnLji2IUdbGyX4qEMRthMraHVGpBa6nl+7/Ub7313vvfMZ++1/H3rnHPffVMPr0epz777O/+ah3+tvda3/73Pufx0hMUAI+k0tshNwTDHVmseGdumeJDYGMcTiGxXZDl0sZika5YTicC4wDQ109aUyc/wSEX5PINeIZDV9cChg9D7r3oPVm6R2rLVhGMaDVdkuZgcLGbiAls3xl7AJQ5TIy4J+3r3ak6ZGXhCix85rFS0B/VZ44gQEfhURiRW5FQkdWpt1T8qWD1/HnqFQL8+oHD94oB+Vms0GEDEFRwzlSU4sD7qUlK4VIcaH+HS8Kv6tV4IkwTKm8BexGBAHM88zf/IMJHX2jJeMxkCLR5VliNmeoVAKGGNFtGElU3wsQJCXiDwRr/iohJ1nROTqsbCAjjJ2asAF0OSrJUSPMIVwKDZOdPATAOvSw2YGSxib61w+zYhrUeWl0DOtShrQDfQNflFzTwxGsxMuyD1xgL4mU6ub2ldAuO4NpkZV7mInHzFkR/ouzudQY1B3bylbhz9wD2PHPv2j3/yxb8v6/AqHSKz3/P9c0++Yan4zfnQ/meLWXj8QCurSs+1nmQDaSvnpwFSDKiOC00N9HFR5qIda5JYWkU0Gs455FmJkou/lyUjKzEKHlvdIS2zOzi1uoWzq5tY2+5hdxhIrBx8VqCk9azRKFEUGXKfQY8VPTVjZhxgoEYkoTF+OqgtQuAggYMKM0wPbcRC4EaZQMIWqhGqUQ+xGiIjwZsjeV0sAw41HY4seNxyZB63XTePO2h9veOWQ3jzLQdxxy1zuOX6Fo4slSS/EVZHsAj0OgCfgmKk9xKoH+89ALWLOoJAt9ExOfc5JyEXRJxEhom8EHOxS92LkWUTgQRC/RPMDGaGjEw0zz2y3I0x9ZcZ9L6nI2Fzem8gzwFfUOc5BhwT/cpAewDs9IDNXeC8/hXs5hBn1ro4eb6DY8u7ePrsNh4/vY1HefPx6DOrdG/ixMoOLek9rJG86tWBfu1RWwbj5p835/gYfw5Fo4m8bKAoCrYR47mS5hR4BI4p5w71Rw9sKnk1mxnMxgAoI0E/dHHSHTiusryO+88UtJw59bvIkXMOFZxDZbMBfVmrOT8HvUJwYGkJIq96raDVaqW55vOM8wgI1GdFNi/UHGP5BfAwm9RN92v5ZDMhXNpGhY0x7ofZlaWfhEsKvOx0KUOXtFCPAirexY8GNYRBb5QssINOj9dDF/1OF91OJ706sLuzgzYtsbLGCjt09xg/7PdZxhAaO4tA5jxyzkfND81fwXsPx/XDzFJXNMZC8jzHh2OZe0k4V0Doupqi5typEbkR8JbJeUZnCJw7IqRRG0TOTYII2jCEoolYNACuYaEoEWiRjVmBwDZG5g/mWJrjzHWU2IPaMG2LpHoiqXAw9ViOPyMjhbFv9jnTwOUamIW8DjTAtUq95HIA436khVd7otYukN8ErjtVVqLyBGXtC9TIlIX7V9hbVZRHYCEpDtx1o1zOQPLE4Jp22gh9H0CvPHaDd+1R/s5OtvCT9331obd/5O44LlR5rgHuGvK8ZFlEZv/iO7tPHGza/7eYDz5+/YHisThs15GP3EfDAdrtNuuSIsbNDFzAQdUxBEZrgxZpB6PbKRhSWDQKpgt01BG0CoJW1xG6fATZIaFt9+nmxkiBkQaRVk3LA2g9h88sKZqVInIkyVsQWY5jOqZgzW4PkZtezXoUDw64cxm8z+Esg3HIwh6JJVtjX/I4wGLD4aZDTbzl5kN4h6yvb7oedxFvv/06vPGmA7iZcUeWHA7MA3Pcx1olUJAQmjfWC4w4A0Zs1IikLFDGGDE9zIAEBpkAUC9gewhgHGfUjRMMkRNMMGMgrnyofFUhqfqmkH+aQ9m9eXj231EnqtC44WaFR9HM4IsMVCxtnh6doZG4RqxuV7yp6JKstvHI8R3c//Qa7n9iJb068ODxdejXI55ebuPE6gAnV7s4vdaHXhNZ3x1gt1Oh26vR7wcMOI6VdIEIbw66Ccm9Q+aMflZrEY6a01wBj8hLMHI8axgC03OIEZhXMtIfnYcAxkM5o0lZnAMxkaCKVsCad5X0wThXchL49P7rwjz0Twz0hS3hAMnrwuIiRF4TqW02UZY5ssJANcE5wMyg4vfrdL9emYQtwHMCr/IROdfGiElP6sMYVF2KKKUXNAAAEABJREFUG4ermewy+80+sXPeAwLvezhudBtSXxEiQlWTtA4ha+ug10+Etbu9i92NLbQn2N2km0S1s72Tfm1AhFb/hWvI67zSr3+MKpYzRp3cNVS2sU2Cg7E+goPhJjAzmBmudGisLoXSOXiW43mtuQTQF5kwTMD7FM46w8gcKvOoXI4R14nKN1CRsIbGHGIxD/32q1AXcwxXHJEV47RsU8U2ao4Glo+oulQ7u+QCYPsAtiACRmh9nErHPEJgO8bA7JhpYKaBmQaSBrROGHdDF7mWUCpQ/GbEPbHyRVqT6qKFmBeIPkNtXHti5B6mXFxsmMfT78l7fCpDJTARRV2PEOsKnutUkXEf5LrWG9VY7wznNvr5n9ms5v/c2sN/dDOTXvPprjnnS5Txgx/8YP37H/vAqe/95m/+l3V74+8cWSyPzTV8bGrjz0iCJvVELeATN1WYXEb9UXd0G2IYg/yOfp5U2vTRL3cnOO/hWZ6nEgVwUwmIfLxdkexeAItkcm5MjDcu/gge4M2CNgHBQ4MTEKNQI8rL6nTKHdkgkRNZf2RGNw5i4QOWWjluPNTCW265Dvrlgfe+80347nfdiXe/7Zb0SsGtR+ZwaM6DXBd8wo0B+a/INmuAmsEmwBcO3juYsa+sLBJ00q/agWlTjJPK1BFMjmnExBuZUvpMoN4mwZcJM2M/4164mcFsjGkguR1JHiC9R5Y1BmONcIDaPqKzy4+NTqBlvI/j53bx6PE1PPD4Cu594AQ++7UTuOf+4/j8Q6dx35MreOTkJkRkT633sd336FaeY8S54EpkGj8SgdwcHNsSSe51kZC1QDCa8QTHCwoxcEMPgE0AQL2JcJRj6GJVmOSUfERkKZ7JU7/UN42pxlZh5BTISdTLRr737uvBI4dx+MgRHLnuOojMJissLbBOiZ1xRJDKiqwsQfphYYoXzOwy3TL6NX/u18v+xkpXijMzOPafgv0D3Uhyzw+GBX4QgU8aRDqr3gAipum3XUlYdzY2sbm6hvWV81g9u5ywsbKKzfNr2CWR1a8NiPCKwKpOTjtkznGuZBxpY31jgIfaJSidcKlbfiZ73qfSC8ZxvTjTeH4FtqBmZ2vnUXmPmtZ4/cZr4NOCOm8gkdjG/ES2oC9wVbTKjlzB9NmEAHP+GOcPMZ3LjjPKONdVJy87iQS1Q5DnUqmw/difb3/4zD3TwEwD3/gaIH3QKsKOasXUShXhuGhobVGcUMFj6EhcuVaBN94m8GlW5Jqu9UP7ZoTxLxAVn3bWCca9lwVDZQRE7n2Moyy5/uV5jopWxs3dIZ4+t6nfl/3A8nb8s3/7P5w6pDzXAvXgWvK9pHnMLH70J9+ys1SP/pWv+v/YhdGKyEmktW1/RXG/Z+quPbg7wIwSjn82Bjcyn0VYHpGRHeYkHVmZoeAGIuR5Ae2qNTVQucgNI6KCJYBlGcmMoWBIBoueZTo4M/oDPAfJ0cKqb7fXJKqylA55hzGihVAkJcsyzM3N4eDSIo4cWsJNRw/jthuvw+03HMbtNx3CW249grfccgBvurnEm27JcPNh4PC8oZkZtDf19W37XoUeyxtRBwOMOOE4UTzAOcV2ZGxHznZ4tg10T8E0TOnUPkliyuEiALUtUI7ByYUxtBELjEonu4kpnDN4WoTz3EEoSKYzttM5jNOosBqoh8CwB/S6Abtt3m1t1Fhdi1heDTh3PuCZs108c3obz5zbwYmzbRw/vYPHTm7j/mNb+Jq+yHViG4+e3sXTq32c3qywvFtjox3QDxl7UbDuJvRrA80ix3zm0PLAHC+60tXIjA1IxLViQ0bpQgL1Bt4R6MJkMqQjOkQj4HhH6ROCCAYM5MMXQaQWjDMq3PPiK8sSzWYT8/MtLCzMYYlW2MXFeRw4sICFpQOQBVbkVe/FauzLsoCnxVYXsnRbswJ9kU3QO7UKU5sc9TuFmSnoIqjtz4aLEr8KHjODmUF90DwR5DYbh4NHmnchoiJRHXJODwYVer0RLa4jdNtD9Np9dHbaxC70TqteERDkTr8wQCK7TUKrn8ja3tzEztYWZIkV0R32+7TeDhB4R2WsyLNeb45E1l8EhTkYzMbwMOgIvEvRWEyhMCGNG5M8m1Q6BCYijJDbImsxD7AN0TkgK4gyIWYl9Kguljki5xMaLURuDDGXVbaJOmsh5A3KEqMsx4hzr2I5480Ce4fj9W2EQ0xh+lT1yTP52D9nJkF7QukjrwHh0nx7iWaOrw8NzFo508CL0EBa97iEpSIsUFxAzcWv4jpZ+xzBcx3LuY4VJYxE1HkP89pHx2BG8pGaqBISMVEgYWYwM/KPmKSWRXD94YMy9GvvVnZGt2yP3A/f+7kvvIPtMWZ5wad7wTlexgyf/PhP7Frd+1eHFxufXGzm3UU+W6eaUo3UKSIX9UgFCKAUFGZmVJBnOi7t3MyoDCqthjYpD4Oj5sh9Uo6IGjqcM2jTc4w3M+hQPskxxmVpQ6CLeY3gQCAAZJtRj5hJlmQFGtB8Ouh3oXdhvQ2xNO9xKy2set/1m998Pd55582468034q1vuA5vOLqAGw+VuG4RODRHMlaABBbcdAFPQu1T8fyAwvy47eZgbIjt9S0y1hhGMTlN7aJbmxwFz3EZ6tMYbDazsQgoaZRCgyGGCkknFpLUOyzMnMp2DuB8RZYBnLvgPUCS8iuOzQL5Nnb6SKRzZXOAU/pi3alNPPTUKr7y6Fl8+WHhDL762Dk8kP5ZwSb0H7dOnu/i1FobG92IzS5SGTvDiO7IMOAQjUhgR2xvRfITSIJAguAtQxpPttSxE94icufh2RARVnBcMOmH4tVv9WU/FFYz//4wcGQVppsGQe4Uzzrz9N7rHFrz81jQrw6QtC4eXBqTV8rmXAuNVhNFs4GiUVBHDj5nbkfwNDPq0gBn9I1PMxuH0RvZxyno/bo7vbc0R7zHFaSRYNZIVlY+7h/ysb/eWZUFVV/AkjVVRHVL5FRkVf9Ji4R1V68MbO0ka2uytDJfNRyynBEqlhOqmnM4jnWouQFA40oBTokUbmbQdY99xzSNgjj199KlsdH4ELosBKW5AF1Ll0PpVCY5JWejcVYZgnkiQ+VEREsgJzklWa3LJmqS11g2EIoWCWyDKElac0TPmzVfjKXziGoHK4+EmaV20plOrQNjh2LlUrskwXqBaGO35BTjEKT4qXsmZxqYaWCmAWkgct/UWsGFhqel9Ufh4F7KVYNhXGu4JgVivFZlqGgIFMGNcCkpwDQI9EX6A0yLYgoDzGWIXBcj928FG93cNhgRELhObneHeafK3t22uQ/8zX/6pdtxDce0FdeQ9aXPYlyl3/3t33m67m7cs9SMa828IlFhZ2ltG5LQ8ERNZYzBplMhjowqWoAGg9nBMuimMoNRqdxdKWMVuaEqLFLBVDnJW6AlFdwEfR2R14aC6bJovJsAE0RE2mbBgbGMeQQXAKtYZo2M4TldGTjoZCGR1jbP+PlGxOE54MaFGnfeVOA9b1nCd73tCL7z7Ufwnjuvw9tuPUDrawOLJK/iOjQYoiIJrAYRMgcmEsqRzhyQG4BqBF/XyGg1EqyuIIikGWo2v2Y7CU7EoHYwSzDGEjXbJn1pUwxm1AkSmA0JFaiTGp7pVK+RlO9JlupYlkUkfSXJ7rsIsCjoIK+AHg2sdiqc3hng2Hobj61s42FaWr96bBufe3QVd9+/jE89uIp7HjqPLz6xgQdO7OBxWmSPk8CebfewRcY6ICmRBbtR5mjkRAYU1GWBERqUOSv3qpB9rKkb9WlE/5ANETi0CNESIsdE7iTpluTQpN6Yesr5wuLYJ2qHOnXUWdIn+54xlYixIP37wqNslSibBeYWWlg8fBD6xwWHb7gRS0ePYv7QITQXF1HOzTNNA55WWzYDnE5QGwOoX0JhgplRd2MwOJ1mluSzfSjvs+HZ8ipOREtSVQly7w+Tez8q6kWoqRthxPm3368wQf1Tu1Qmk+69XsJLI3W85l3IiJZXEU+R0fS7rju7EIHdIVHdJGldP7+KTb0isHweG3Rvra1jm+FtxnfbbVpsu9BvvOrnsgLniYNBc0Uw79QVeDJoz/kuOMabjXWqPgX2RW2cAs4wdU+lrJ1CgOPYGRFTuZh25BIZaP2vuTZUvHirOGQsrz9WWXNiVVyLhsQobyDQ2orWIoblHEbNecTGAjhhEMoWKl9iyAV8xLYG5g28ICuWGbjOgfPcOB/11GcKx3lvrEltilS28kT2VX1QY6dxitevrESth5dA4YoXlH4K+RU3Q8BMBzMdvN7mAB9fApN1sdIaRgREgOuH45rkMaSzT94xBLg+kSphxJvuYcZ1LWum9TdxFTCa67D0RwHPdVJIa3J0gBW8vgqMYpaezGWsY45PyEsPNBotW9sZLO3WrT/ztac3fux//Y37j+IFHqzhBeZ4mZN3NleK+UbTNcp8JGIzri7AzBLkp+ESpGswBHoFimc5OTZXiQ0cR8eBiox3LNPDzKhiDgpDNKA9Prrs9YfoDfroD0bpi2PcUwHnUdLCcnhpATccXsAtNLHeemQBtx2dwx3XLxBzuP1oC2+8aRF3UF5/yOHIgsOCXnPwIIkEKs6Niht+TfbDPZdE06DNyczguCF6btJmHnYZDEiTzwOTOAak/NCkIQwe3jvoMAPLA3IHFBlAzogmZ1+TEykja8toYhUs88zuExHrkyH2aCHd6VXY6gSs7kYsbwFn1wJOrg6JbaKNEysbxBaxieMrO3h6pY2nz+/i2EqHYT08cXIdT5zZpHsHZzd2sbrTw1ZviM6wgkiSzwrkJLAFzb0ccwhlkaFgY3O2zTjGgvohSD8RDvvB3ikqwcySVDo5Ih2C9FuTlIncIESozASmd9J1nqXxbDQaKAi9RiBL6/yBRbQWFzC/sIDmwjz0Ba6S5LVozaFoNgGOg5lKiggstyIkBZGO1wICOx/22hU4T+IEgJlxboxhZsioC+kjY7+8NxScE5pH8juFMQ10sEzdwI1GgY/2Kwx5jfS7Q/Q6Q3TbfaKD/m4nfRGru9tG7ypo7+wkctsmyZWlVhZbEV+RV5Fg1RFUV4yqNbXXe79HaFPgi/jQWuIDuA6AVwz7D+PFybrEFqkzJCjMks64vsPMwTkPcxliVqDi3KnzEqEggS2aqDiX03uuWUmraxNxYpXVLxQIIcsRZbZ3OSmsJRjr0VyRZEVw9Et6NoW1w/GaBtyelDvYBf/+eIVP46dyf7zCZn7HWXNl/b30+pnVM5tvr735Nh4TXgY6J+uL5r68pnVngowBXP34Oe5DJJENnmsbiWzkOhYtRzBP2gvCELg7R33ypjwm0BcZrjoozQzcSrjeAk0+8XReeXPbqdzNKx37L796/OR3fuLeU9xc8bwPtex5J34pE3LRtp/5B1/O/+pv3D/3N37zgYN/6R9+4fqf+ntfvOOREyvv36799212qiPbnQHVARiV5OjysUKWMETOR/vyUz14MUdtQE0t1NuVzYMAABAASURBVFR+sqrAOBjAMAB9bp5DZOgxEfkcekNDr3IYoUDeXMKhg4dx2/VLeNttB/GON11P3IC3334j3nz79bj1hiO4/uA8Fuc9BwsoM4DjBY4h96eIiqbCHi2ufZrvuiSzguros65BcBCGHHj5r4YhCTCNtBDCyFCTeE6JsTZExz7lPkIosoA8F+inLIuIkpbhsnQoCgeXOZhzJLHGx/sR27S0rrZHJJ9DnFjr4anlNh46tYGvHl/HV4+t4z790sCxNTxy4jyeeGYFT51axTNnN3B6ZR3Lq9tY29jBBi1rnV4Xfd4MjEYD6MtvIif1qAKVQF1YGjozg2Pd+2E2jsNzHJxHLCqmssyunEdpalq1Klq69kNhRhKSNUo0Wi3MkbQu6ndfrzuMJeKA/m3s3Bwacy0UzQayIocjsTPvAJ6qLqPewKuS0yVZ82rOGUH+yARyv5qYtkPyUki1bCKmixZ5K4Tcg4T2AuR3TKx0iVhWFcnrkOR1gH67m0iriOgOxzu9KkCr6haxubGB7a0t7Gxvp3df9Y8JRGr1Ra5Bt0drax8DvZZDDGniT/ODZdeTGw6NG6tNp5mlMXbO7Um5U+Q1fqg/OUlyyWtxiqIGpvCVh6vHiFokAp+jRF40hLMmzLdIWklcyzlUjXlUlHVjjoS2iZA3iBJ1XpDIFgiecDlXsQwwlmMegIPjtS4Yr/UrSZBQG9eEmTRahQwzPdhMD7Pr4SW5DnQt7YfWGUFhpnWHcFyXeKcNbp9crwyIHp6cKONa5rSm+SZkoR1YRl6Uo+LaVjOFEKIhJkTmEwIYkvYbTxeXcq6AEZFrcMU1vzcalSEvv2Vn6H/4q8dW7/hEZGWs9fmc7vkkeqnSfOQjd2d//u9/9uCP/urdb37f//I77/vDP37gv/qtz3z5Q5/8wqM/97n7TvyPD5xa+8XVdvjrA2v+8MiVi2SLiFSa6nfsuNHhqFEpQ4/dXKgY8mJOlmoqLYMUXk+UPt5AA4cjIncBmVVwfIzoYp9EeoQyDzh8oIGbjs7jm28/hPfceT3e+0034zvf8Qa86y034q23HMaNSyXmuecVIcJo3QxEHNUcxAreIjKWK9Lg+OGcwZPlSpoZOOpIgi6FXQ2eidRWFkciCJbh4LxB6VkJA4xzUgClaK1Rn4SRsMJQsXzuo6gMIAcGDWrY7gPruzWWtwc4s9GjZXWXFtVtPPLMOu5/ehX3PbWMLz9+Dvc9uYr7j63gcYYfO72Okyu7WN7sYKszgkh5bR5WFCgaLZQkgSWt1zktr86BNQOydCVSxEks4iLI8ibILcjNlNd8mrFjzM1h5eflZ2R8XhbIWw0+9Z3H4sElHJz8+sD0Hxi0aIXVe7BKl2UZzBvMkAAedQQiQedlp8bmssBXOMCMjb1Knal9Ydx+9UFQUs0ngVOU85UhnCi8sUaQFX0wxKg3SCRU1lORU33xSj+HpVcDNlfXIOgVAZFa/WRWZ2snWWSHJK9VnzenwxGgxxoc+8x5SK9T+HQdOIikCmZGXRsbgT0JHmq7QOeLOh3HTn2dQoWZeQQusWwEpYfmshboCiUqR4Lqm4h+DiFrQT+ZVZG81pznep2gLpuoi1YisLK81pahgsozljUBdR544YWauncexvpAXElGtYOYSS4cMz1w/Z7pAbN58JLMg7SmiKgS0bTyOQRJ+gN1PEU0x/oybtmMtByBa1b0OZCVCL6Biqid1sYCwTEd40GYMb2K3Yfxmh0YErgqGsyM+yfNiNx8ev0KQ+SLdXHgTzxxcuNPf+2ffeUo0xsTP+fpnjPFi0igRvzUr/3HuQ/931+64cc/ds87fmtr44e+/Mjqzz6+3P2FlXbxS7tx6aNtd+gXtkLrr3T84s92qsafH/rWd2906oPr213b7vRp5TIYu6xNDZPDzCaul6L5GVCzHCJjTULJYWtlwIESONSMuH4euOWgxxuvL3DnzSXecVsD33RrA3fd1sS77ljEt94utHDXrRneelOGNzDtdQ3ggK8w52o0eK9ShBFybmmF1dA7oKWPaJLoNnOglQPNDATDMqDhA0rusKXy+rG/cQVZ0spaZjUtq0yfLKwRJctyLJvzAiOS5z4Zam8Q0e7W6UtVG51IohpxfqeGXhUgB8Uzq0g4fn6E4yvd9GqALLDCE2d3EpF99PQmHj0lbOOxM1t4XP+wYKWDU6tdnFnvYW1nCP2ntPYQJMUeMS85zxvIGgVKkthCpFbIc+Sc5ELhM14uBjNL48n5wkkdk9vM9sJTwLN8mNllsenC5A2CeQdPcqT6y2YTTVpY5xYW0he3FpcOpH9WsLC4iANLS3tIrxMszKE132D6JttfIMs82Ni9eqRfeSwGBgd4i8g4jaaQX8hJfF9NqD1qxxTyCw6BzRckInRTUfNGqxrWtLbWGPLxwKA7msgBZEWdotfuQNCvBnR3diGi2t7chqBfF9jd3oHC0+sEnc7kXdd+suBOLfKqjyqD452NcCmRNTM27OJzOj/2y4tTvHBf7QKEitdczbGqiFFmqKikIce85o3OsCA5JVEdNZoYkrSOGvMYNOegd19HzRYC3YFxCUWJkHNBzwrUtFjUllHT0vYYiC7Na34CTnOKdbFO1TvDq6oLbsiz+mdz8PU1B2qudULgGpTANSkQNfdMIWQZrwuPQL/CR1wTY5Zzf88BrXVcG8Pk1angue7RUqsbfz2FDDCYxQRwFdyDBTKsOkGrYqRBstAja5fxiTds4Jq3ne7iz/7xwyff9+Ff/9z881nV3fNJ9HzSfOgjdzf+8v/1B4c/9Ku/e/tf+LXffedP/h+f/u4f+J///Q8/dbb7l544uf4LZ3brX3aNIx8l/vte3fxAu+e/J9jcnf1Y3LQ7iEf6tV9sD0IzWOEHNHNFeOTcDEQYgjY18wARkFEBVCw3iNoMiC+mC8xbE8GS5Yl7Gckm0ODgLjVyHFlo4E03H8Zdb74B773rDnzfu9+CP/kdb8X3f/tb8b5vuRXf9tajeMvNc7j1hgI3HATTA/qy18E5YGnBYXGuAb2H2khkriAhKlHqMXYjQ0n22hIaDs2mA42CaMhdgn5PvyXZpH8afiU5R8bdbDm05gytloHzClluqAHolYSdfsB6u8a5zRFOnu/i6bMdPHJyBw88tY77aFn9/INn8PmHiQefwZcePoWvPHoa9z+5jEdOrOIxQv9J6xlaW0+vt7FCc+36zgBbLG+nG9EZOFpfPSdfhv7IjV+HYMVD6rOOxqnrkPFCcJz8nheCCIukwvRowvuck5y61zji4sPsyuEXp7rgM7PkmZIcM0tlFyTPJQns3MICDh06hKNHj+Kmm25KuPnmm3H0+utx+Oh1OHDoIBaW5tFayJMeaVgDsyaQe7MfALsAXu8g99qTuXfIc8cbCMe07iKp8IJzKed4vJqyKC5vV87OeHOJwOofPYxoKR3QYiqC2iYR3d7agl4NWFtdTV/E0pexBFlddzY2IcjaOiWr+lLWsN9HNRxOMEI9qlL5Iq28nccUFpGuN0mNF3iYWRovs7FkUPIrfgqFvZTQl6JqAxfqgMoBA19TOow4pnWeoy5yiJxGXoSx2UBszYGTg2GNhLpsgIMOZDlRIFKnwXlEwXxqv5mBroSMK5ezyKc6BOtlLoBXCbiwXw3mImaY6WA2B2Zz4GWZA1yPpmQzyel6c1G4ITIczrimRboNgW7B8gKuaMBnBNdMpQlc5wKMRqkaZsY1DkmaGdQH8CBFIEeJGPGxVOCTuaIoyHdoKBgF7PRGRR+Nd3fz+Z/60iNPfwuTP+fpnjPFFRJ84hPR/8zHfv/Aj/zyb93xg7/y++9923/7T378s8888fOffmz5l/741Mb//pUTO3/rgZMbf+vMdv2xqjzwN/po/kU+jfxB2iTvisHf4C2fL3yRL84t2sLcAuaa82iQ3XturM4AkQW9N0FNpNrNDIGI8Oy8Q2U5Rq6knTNHZJ6U6EV9OLg4VoVeWcg5aC1u/gdbHrdcN4833XQQ77jjKN5JQvuuO2/EXXccxJtvyHH9PCCrqsh2j5bITg9o90GCBxI7gMZQkjygN6K/IiLdE/QDSPyImukYxz0fNIilJ66SNeMrgfHy60nsZXIaT8mnvulnq/pM32FbtnqRBDbg9FoPJ0hgnzjbJoHdxgMnNnHfk2v40mOr+NxD5/DZB0/hMw88g3seOoXPP3IK9z2xnEjsk6c2cHx5E8sbXazudLDbHkEW3ggH5zKICGVZgTxrIcvniBbgco5HlkZC5EOOUV1DRKmqhpQEJ6p+gWLEzo1/dzdymKkUJlYegc4UNnXL/3wRwPJsnNrM4HlxlbQI67ddFw4s4sDBpYQlEle9SrBAgttqtZDn43azuRhxvNhcEjIknoFwQRqbOoXCaZAFbyjB6xGS+/16HK/3l/UDGa+WnLZrv9QvClSccBU7KvIqS2uXltP27i62SWC3NjexubaOjdU1rC6v4PwE6/Tr1wZkddXrBB2m13/f0hez9KsC0ouDwZvbQ+Y8BOccBM94Xl6QNDNc7TAzmNnVolO42bPHp0TP8sF7LRJXXoNs+ICNGnpgxBuPOneoSo+6zBAKjyhJRN7cxiJDTYI7ImkVCU5zVANPBYuwGwc6IQzJTYfIwoB9HcJTurqfpGecqwew9LrSEE7+GWZ6mM2B2Rx4pecA16C0HlE6YVK/5xNkwdVan0YclxEQR1yzSDDSelchUnLZ5Drt4bkean1Py20ITBfgYND6aNooJ4gMFQIXX0Fu5z3TA57rcMXNcnVzi0+NB63tgX9/tnDDj//M3/kPN6Zyn+XDPUvchagY7QMf+8SBD5C4/uiv/M57/vGjv/dDT7T7H9quWr+4Oig+li294Vf90m2/uFPNfWhzWPzo5iD7/u1R9t5RNve2jc7w+t3eaHG7P2j0h5UfcaEvyf4KbgzOB5S02LVkscw9yWyGgo/05mm1zLnxZdyoXGRXIztJpQQqIYCbC1GbpCdtudDMa3EFaiBZZlwgSa5RxQo1oTsHzzZF1c+2OJfBzLMKB44TenxEv7E1xMmVHp4608Vjz7T56L2Dx072KHt47PQQT56r8BQf1x9brXB8NYIGTkrgqeWAp1aIZYavVDixPMSxleFF8mmGHT93efjF6fo4wcf7J87s4BgtrcfPDXD83AhPL/fw9LkdPKlfCzjfxrHlNsOYhu7jwmoXT0vS0npseZfxu8y3g2dW2ji93sHK1gDrZMPb3QrtXoU+rboi0gaP3BccoxxlXqBBFLyTKrMSGcOF6WQ2M4CT18ygOz16xkSGkzbLMric+sw4fqaYMZRXGPue36fZhQI0VvtzmVm6kFKYs736p3UovUj2cDjEoNtHu91De7uLnZ0uOju9hJ1N+jc72N3qoMu47m4PvRTXTX5ZMNMj9t0OekSHpF+yS7fkNP7Vkp2dNh/zE5P2jNvVZt922adt9LrdMdoddHeVrj2OI0lt7+xC0E9h9Uh0hel7rtVLIwfXAAAQAElEQVRwRKJPVBWvhwAd0qvGVtDCJih8P8JkuKR7hZsZ58d4nBQWeHEJcu+PNzN5L8I0zUWBL8jj0vyI5sa5eDMbWY2ZpTb5STjXVziGZVxtMqb0vFvxXCMcF3s3GiBhOIAf9YkhIdlHVjGMcKMufNWlv8e4LlzVS/CjHnLmyas+Znh+Opjpaaan2Rx4aeZAybWnGLKsfVJhSb9c1/IJMqa5EhzXvFiNEsk1rokmrsQ1UoQ0QcuqrDlcM3WajdfV6RorWSufz5KRK4obkhdkztEoF9Gu7EDfz//IUyvd9/38xz9ZqoyrQVVdFMfNwT5yd8x+/uNfWPzev/qJO77rr/2b7/uuD//2f3N2d+l/WI+Lv9T3h/5uXS7+n65c+pUKjQ/1htn724Psze2+P9Ad5q1+VZYjFPmg9ll7MHKDAOvRzBUMGIYhgq8pewAlshqGCqA1w9ghWWLBzkg5mQGOYXoUB0pZO1wiRhFsY4IlYnlR81+QRwR2hAFGOTfjPELvyY3IVUdU5O6owupOH8skdcdozXz42CoeenoDX3t8A1948Dw+d/85PpI/j08/eA6feXg54e4HzuCPiE/R0vlphiXJ+E89cBaK+8P7T+Lur53Epx48jU8/MManKOW/FnyadX3ma8u494HzCffcfxb33H8aX2Sd9z1xHg8f38BDbPcjzyzjydOrtLCu4+TqFs5tbOM8Scp6Z4CtXk0LsqFfe1qIM1qQDd0RMBo5Ti6PKkTqVNPEQXMy8i5MDo2LxoeJMA0zJnCczJrEjmMlKIwFwMwkGBp5o4AETo0UNv2YjuvU/0Kk8poZRKbMDPJXE5IlotohEdve3sbGxgbW19exykfmayvncX5lJVkdV8+fh/ySskIunzsHIcUzTuFyrywvQ5BbmP7L1NeyXDu3gkuxsbKK7bUNpN9ypfV1Z2sbY9LaQa/TTe+z1rTYBulQdzGaB0SgewrQbzYeV/CQzvfAYC1UZIC4FNFxfAhmSeOkPHILZrY3V/aHK+6lhgiqjw558AklFyn9YoHj4w0bDME7OBLNIbIR0evDum1Yewe+00YmdDvIJlCYkHV3GSZsM90WXFfYAbpEbwfW3yUkid42y9lBwTJnmOlhNgdmc+CVnANZZyetPxfJdhsFDRoX2tFGyb1zirTuce3Lue7lvTb8sIM47AK8KXd84pTTapvRJGjkCUG8zrB3aD0PiOQAjp8E+VtwHkbjlifF8MznaRwouDd4c+gNg623qzdmS9f/3Jn13rcy/77S9opNDmZPMn3cfffd2V/++5+55VO/8y9/5A8ff+bDy4PW/7ZWL/zyRlz4m1uh+VfWh9lPrHXC96ztjO7Y2h3O73ZHflixRsvN5y0UjTk0WgtJ5mUTWdGAz8sEo/UNbK2sc4ENDjRjB3aWjUt1q4UC1E0SVyMpEmT9MPmZx4kkSZL8KtxRjvOkIq7pQ+9+mNUIViFaQMW6Btysd/s1NrojPH16jY/al3Hf42dJXo/j7i8/RRzDp+87js9+7Rl8/qEzuPeRM3wsv4wvPLqCLzx2Dp9/dDmFfe7h00kq/l4+tv/Cw2fwhYdP4Yt8jC/Ir8f5klfD5x86zTquhjO4l2XqFYHPMd29D5/Dlx4+i688fg5fe2IFDz69jBPL2zi71sMaSflGe4id7gDdYY06OMAylBynRqOFcoJmk+6yAU9La87H8t7lcLRGO5J76IjMRzkdN5AN7B8fR/0lPyWT8QwTUEB5BboTy6FMYZIvD/TzTvr5rw4vzq2trURiz5OYCisksSKveg9UhG7j/Gp6nL65upYerevxurC1uo6rYYOkWNgiGXwtyu31Dahd6tP62hpSH9lmhesVgil57dIyKz2J9OsXI0DLqMbYm4P3HpnzyH2G/dbWvTnxAodOQz/FC8z6kif3bEjGKSo4EnNXBd5fR2SSowoYDOD6vYSs10PWp7W114UnMkIyod+GvwhduEH7Ithw7LfBLgRHUuuYx/W7qbyZnOlBc2k2D2bz4JWYB6oj49ozhfxe6xHXLc9wN+A47PczLMUzbCy7iCSz6HcAhhktuEZDJLj3e/ICYf+CHbmXhMl+H2wcw6TaaqC9RrwhZ77CAwX3mjwv0CGZPbfV+44Ncs+f/rV//2amm+Qc559+TlgF8Lc/cW/z7/7R6tu/9MjJn1rp5B8euAM/tznwH1zv1O/f7NZv4GPmha32yDb5iHJzt4tdPXIeVKjZcCOhzAtDs1UmNBol9Ni5zHMUWUa41LCMHfEwcR8YNw1jbyLDAsMCNxQhUtb0A4FtHMPzMd4YQ2S06mZi/XEASXWeCa/xDBAh9jFSRqrYUjmjOpDsVdjuDrHRGeIcrbLHV9t4/Mw2Hj61gQdObuLBUzt46PQ2njzX4WP9XVo7d3CCj+qF43ysr3/DehHObeL4WWGL8gKePrebylA5LxRPsO7HV7p4dKWDx5Y76b9mPaFXBc630ysCZ9a76R3Xte0edjsV+r0RBv0K1ZAbdADHxKGReTQzYK7IEpocM6EkefHOIZMkzDxAMqPxisiQYG5sNdfNBWek4zxwHDe7CIDhwhHpTGCgJL0v6cnrAMK00MinASNaFkXSRGb1jfrtzS1sbWwmyL1Df5K0Su4QSjPF2L+NXVpzrwilJ1K616BUP9rbO1D71E9J+ROBJbnvi8AS0y9qBVpgpTOEmPQosip4zoH9UJggPfOShQBnScr9fKC8ryY0TxxvzHzQPCZqg6sjwOvf8WbWce5YfwDBTcis46LtBx1MkdEaMYWnewzG01Lhhz1aLISJf9CDY9gUWvjBxV/WDKNF4xtGsi+z/vQwG88eZvOg95qdBxqbyGtV81SQXxi7u2x3l+PXfVYZuc4JVvWBagDUIzhaYnHZQarJtXYa7LjMTt0kpwh7hpOIko/mG7kjP8kwGAWQdzY7df6nHj+18Sc+9s/vWZrm2y/dP/jts61f+KeP3PgfHzr33vVB8RPZgVv/615sfmtv5A4iK8jxTOs6CWvNp8gVZKSog2FEMlNbRgoTYQZwn0twbKGsrjAypVRTgDYMwcHodsxpcPCEJSYOdjDSNwV4BJIkMGwMBvB0GKfwtNYKicTu1cMEL/C0CBLYC8jYvpz1ZuyXitJ4jLi5jdRfos8292MOoYccvZjxkbxhWGcJo5BD4E0EhEENjNg3oeZmWdFd8zHmFFX0SOmvWeZI7Zi0Re0ZhAwD1jVkmRU1XVNGyinANke2QRu44ElAjcTT82ZB+hSgjhP6rxxmJlXAbCypMo4CiLF/HBmgMpKbZTklokf6pWBiRyFQ7J2TREy/F/QyOMzsolmki+ZSgKRNYWrhlQAe6suzgUk4t/WJ15RUv6b9U/vBQ9LMLrSTbgbDzCQukynwCh9xnDzFmO3zpJDn/tif/7lTv3IpNH+negOvjwuoOJcDPG/efT2WGa8TwXFNkkzgtZT+cQufOGUJgTfdFdeaaiLlZ36m03XneA3o+pnJgJkeAtermR5m8+DlnwfSsQCuP0Jyk09pHQKfUjuyOyP2pI14fdacn/WezJhX8FwnPVmB9s/xSi2XYCk0MpfCtbYKe24ay8yme4djuR5mHk7l0cBY+AxVcK7yc7cuHr3tT//xE+ff+omHHiqUfz/c//MHd7/nwbObP1YV1/9saFz350iG3h4tL3JaUnMu0ofmG1hqerQKjzL3yAnLG0BWoHYZWCMiH8sHdrjmwhwmEAkSQAK4HxmJlZBPpEWH/Yc6PMV4KB0iyaU2vQDblzRgshPjWg9j3TlJna8AwdXGjcZDluOcite7Ghmbl3mgZP9bDVov089dZWjMZWg2C8yVJXVToFkUaOR5QrPMIehLbI3CQSjzjPojaPksiSb9DepQecoiZxrFXS5VRrNR4kqyoS/JNXLkRDFBcrMtBZHnOYqiRJaxN5ocJOJ+AiPh5d4LvXsMbsyRADddIXIsBUNAGkPKwEklUAAch2BABCAppPFhWOBYCaD+EqhjJts7VeZ+7EW8xI5E1lID9QGYGR+Nez4dyDgO+RWR+4xpLkZB3QnS5ZVR8pp47cL7HJ7I84vbmHHuCepz5jwEz7ETHAxmBh1xPODgTLgIkdGKMzOOtKVLcarzFyLxKh7qg+bu5Bf4EB1npo9c17i2aLUlzAOXAhnAywiSVB2EtE44UI+EjeEdsAdzdBOXSEsJkOqAn0mjDmZ6mM2D2TwAFw+8rOsCbVq4FLr29uO5xmG67mkNNLO0b5gycXENLChykRSw7+AqiykyEmdvkVzCQb8/W3E3oV0JUQsz956aTwirKqA3iuVmN3zbmY3Bn/rX//bJW/XLWfuKhPPzR39ic2h/YXfofiD45q0h5n7Ix2rGAq87coTELEPBxda7iIyLTJZlJEYZzBFssGOTfAwk8GSD1Qgy35paArAE4+fFpza/yEaOSVHkBsi83CKNADul1JE5hWBjEltbxk4SZO/qbG1Gv2fnLy9f+V8IVA+o7AS2W21T+x3rMDMS0iKRyEaRoUEFiICKpM6VBfTrCq1mk2kaaJUNNBtCkfxNxrcaJRplnlCSaMpd0t8kuSxJgCUVpvIaZcZ8Svv8ZYt5WmzXPDHHcqdosq4miazgvYN3BqoSjvoz9kEAwyKAaPyAo/YNGhsOjQJgZim9wgRLKQBmg4Fa4yRTuPKrnNpYFgTH2AsScAwVKF6F08zYAoJ993xscDUkIrcvXrr6RoP6nvH6nfbLzPBch9nV05hdPe65yn2txKf5y27sl9Akvwyc5QwzLrpgv43roZlB18uVMZ3zkmNYvFgi+SFbQFIHi3wF5azemb7TdJvNP17a0sTrbT6oz1eDdCEofizDZJ5QIjB4LKOsYfRN17IAromCiQeMEdI6aUqlmH0gZ6SxND0xBO26NG5WfLpcUyqxxYCSe/LRw0dYfO56lb/BysUfOHm+/R3H8JV5pZnCVcP+99d19S5uckudTsd1Oj0SshZyErP+YIiqpoWCBabKSF4sAo4dyRBZdUTOHSDjo2xPJuO4MHs2YgqlVEVMgikqD4wRUFkNWJUeuRnLVMOnZFadjySwlXmmE3LKHEMnWdBdkMwWiGwNrvFQm2oSnJrKEiq6Kyq9oqpVrrFuFS1iO4Wj5dLxLmGMAFk0pR6RuqmO5GYM9NMSgTobgz1khYGop2DrWQCgwdSEuIKMtJLKWnolKUuqZ1vyUYUp1D7PciyOIDiwN9Szc4HDUSO6IeBHCNkIuhtTv2vqNEwQOapQv4lI3RrHewrHckzlEalcSnaF4+AQNXEF5kluSuwBbMsEGud9wMt8mBnMjC2h3NeXaZ+mEpccZkxPXBJ8mVf9fy0DJF/7obbKvyc5PzVfhcs6xwCluxoYnc6pDp+PTBleQx/Gi1cA5+QY48YFiovhmMJdPM/hEDjn9yMy7PkhYw0Zrws3Q5zpwGY6mF0Hr/Ac8OJthHjbFNOw6Xx0ir8KpmliNK5lDhfWvQzRcgQaO8NVFCbwwgAAB9JJREFU9lBPvuNjhJFPRbotraMZalpxa3KQyDI9yJloHA31CJ12D93hKN8c1Hf26uzb7vnKsQOsdO90rPDG7a3dcnt7F4PBCGCBGR87hkCiSZI03eDMjEu0Ggyu95HWO4M2LlUmCQ5C6nQEzIzxTFMHTA+2i50b+/ZCtcmOg/g5DuWSlvKbGWDjMEyOyBbIKeUIEUwzCVP4tSAyk4BUn8dUmhlkuQo1yV9MKRhlVLPBKS5ESEdgHwMHIjLNfihOiOz4GEyPSL0YwkRO02OS/4VKTQDHphk3Y7A9IsQmycmhuvd+FYLlg0fkNAkx8uakZrPDuB3B2Ca2C9Ql+wUisM3j/IG5xqexIjNjtDEgcGhYMcuiJ50BjuW55NZckCMyTBJ7cux7pT+l52l/plJhwtQvKf83Gqa6Vr/UxynkF8wsjamZTZMmaWYpPHn4obT7waBvyHPaR+Pclnsyo9MMnrov7XjYF8BLB9EcAWJ/Drn3Y5zJIjDDTAezOTCbA6/GHACPZ6uX0enk9n+ZTPlo8DKxorRfeO4ZguG5jgjyjkkyMwNPwlI2rbvJwY+lxXn0Ol3oV5SGMbPdAeY6KG48s9We/8hHSDqZRqfrkt7WZM9DrsbBeRR8JO30+JmtVOEqVDwoBJKdCB6OFXqu0o7ExSALZq2F27FhRGBbApiWEvQzQzpZ3N6C7Rhi0dHvEOEQlJ8ShOoDKzQSaWHM3Gtabcdw3GCmYI0sKRDXfhoChFTnxC2/2hHYhsg2hciQCWRNTX6GMwiBZFs/2xVEEgnlE2zSv0vltKXKo/wq/4Ug1c2MUznimNDGimRNpkVZYyFcVibzYNImx4knqG3OmJIwsCDqfU8PHHwzhhqgrNP6JJmDYR7QJGY2B1AbIcEQkj6nEvQLKiOBqeI+MOvLfpoZzC7GtFKzC+HTsBciqTrOY3zdAlc5NIeFaf8cjKN2AQrH5EjjauCceG5MsrxmxLTt0wbt76fX3Ihgv3HZ+GJySA+ObskrgVGTM1Bejmn9V5HPS6ezvM8972Y6muloNgcunwNclC46r6Yj8TrFXSrB/V17vfaK/Ug8gvxpytUklU6VRa6ogZyPjA41n7prhdUT3gwDMpOaOw2Nh+RVwQUaV3vIywLwJfQrUiSyPqAxVw/ReMc7mFQFEo517RgJib4MovfnogH1xAopP9PAzBLABqTGBoayIjOjA5cttinwWT604F+IdogsFwkXQm2ioGeTYJoLOV4Zl/Sjmi6VCrt2aCtU7hcu1Y7ISXE1qVIv6Fbl78c4dvwZxuJ5fXLM7EJCjecUF0JnrpkGvr41oDmtHkyl3FfCc8VfKc8sbKaBmQZmGvh60YD4hdp6qVTY1XApd9ufLpLvRWQAiazcFvhJ3ml8umxcUM2MvFDRHt5b4p/iqGXZRH/Qr2sb1th3uEbpji+2ysFcs4BjAbXeSQgVgpEmkuWq4TRKpIKUj0kg84QqJJ3B7JhpYKaBmQZmGphpYKaBmQZmGphp4Fo0UJO2Jq5J3gnz9DkW40AKSskzDIFqgMKHUSvD+hsP3bTzwQ/aHpl1dXf7DzOr75svXC8nSx0N+jTn9jEajdAfDcfvT7Jw8mWSWVJaWmKhLxOxKhFa0l3WMjtnGphpYKaB16cGZr2eaWCmgZkGZhp44RowI7kEEUla+WQZJLEqRa916s0Aob27Sw7bRSMPoeXDRjMLJ+58y027SjeFK6z379xw8zfrwe4Xfd1vuzjEcNDDsNeDXiOoY0xSbr37KuKqL/7AKjr3CPG0vJmcaWCmgdeQBnTdCq+hJs2aMtPATAMzDcw08PrWwMW9d0bTqKywgFhlQiDFDBX63V24WMWDrbzTcv37GnXvi/PF4fb+Atx733XXA3ccnPttP9j6Rxhs/wHZ7vpc4UJZOJS5h96T1bf3o5HGTkgti2fBYMWqbn9xM/dMAzMNvBY1MCOzr8VRmbVppoGZBmYaeH1qwECmShYpJrlfA2aAOGeWk9jWAQcW5uOhVt72o92vNKrOv3nbbfP3f/Sn7+jvz+P+3599T/eNH/6Tp+9625HfOzyPf7iQV//uyGJ55ujBhXp+rkw/0u+9T3nqEFh1hN5l0Du0KXD2MdPATANfFxp4XZPZr4sRmjVypoGZBmYaeP1oIMr+SiOpeqz9SX5vEWWWkXsWmGs1cdPRw92lpr/3gFX/6Jtuv+X37hj82CYuOUh5gY+ahY//9PvX3nZj656WH/76QtP+xaGF5mOLrcaoSFbZlGzvFYNpGWY2dc7kTAMzDcw0MNPATAMzDcw0MNPAN4gGXu5ukLNCPxwQY01+WSe3J60sc0Mzz3Dd4QNhvpk9mKH3G286Ovd7b/hr/9n5j350wnxx4RgzVPrNLP69/+6Hdr73m45+xXU6v1n3d/9J4fDlRuZGLJcpQHNvhgiHQJOsubE7Rcw+XjENcJywH8655FcD4uTVjytJxc/w+tPA/rki9+tPA7MezzQw08BMAzMNvDY1EACSWL1m4MhqJYXCO7SaBZGf6O5s/vMj8/mnfv1/+sG1j9rlJFb9cvrYj4/+9H/eP/Qdg4ctjn5rZ2fz/2fZD7CmYPGypPuzzdwzDcw0MNPAi9TALPtMAzMNzDQw08DrQwMBdklHHSJNpZHhkmFl0Bv+7uJ884/+xV//L87REBMvSb7n/U8AAAD//21A3s0AAAAGSURBVAMALdG0clbTOCYAAAAASUVORK5CYII=", Ke = {
  SECURITY_ADMIN: "securityadmin",
  ADMIN: "admin",
  APPROVED: "approved",
  MEMBER: "member",
  AUTO_APPROVED: "autoapproved",
  REGISTERED: "registered",
  CANCELLED: "cancelled",
  AUTH_PENDING: "authpending"
}, zo = "AutoApproval", fr = /* @__PURE__ */ new Set([
  Ie.Transactions,
  Ie.Analytics,
  Ie.Applications,
  Ie.Groups,
  Ie.SecuritySettings
]), Wo = (a) => a.filter((t) => t.key !== Ie.SecuritySettings), cs = (a) => {
  if (typeof a == "boolean")
    return a;
  if (typeof a == "string") {
    const t = a.trim().toLowerCase();
    if (t === "true")
      return !0;
    if (t === "false")
      return !1;
  }
  if (typeof a == "number") {
    if (a === 1)
      return !0;
    if (a === 0)
      return !1;
  }
}, ls = (a) => {
  if (typeof a == "string") {
    const r = a.trim();
    return r.length ? mn(r) : void 0;
  }
  if (a == null)
    return;
  const t = String(a).trim();
  return t.length ? mn(t) : void 0;
}, mn = (a) => {
  const t = a.toLowerCase().replace(/[-_\s]/g, "");
  return t.includes("securityadmin") || t === "sa" ? Ke.SECURITY_ADMIN : t.includes("autoapproved") || t === "autoapprove" ? Ke.AUTO_APPROVED : t === "admin" ? Ke.ADMIN : t === "approved" || t === "member" ? Ke.APPROVED : t === "registered" ? Ke.REGISTERED : t === "cancelled" || t === "canceled" ? Ke.CANCELLED : t === "authpending" || t === "authorizationpending" ? Ke.AUTH_PENDING : t;
}, ua = (a, t) => {
  if (typeof a != "string" || typeof t != "string")
    return !1;
  const r = a.trim();
  return !r || r === "N/A" || r === "null" ? !1 : t.includes("@");
}, ka = (a) => {
  const t = typeof a == "string" ? a.trim() : a == null ? "" : String(a).trim(), r = ls(a);
  if (!r)
    return "";
  switch (r) {
    case Ke.SECURITY_ADMIN:
      return "SecurityAdmin";
    case Ke.ADMIN:
      return "Admin";
    case Ke.APPROVED:
      return "Approved";
    case Ke.AUTO_APPROVED:
      return "AutoApproved";
    case Ke.REGISTERED:
      return "Registered";
    case Ke.CANCELLED:
      return "Deactivated";
    case Ke.AUTH_PENDING:
      return "AuthPending";
    default:
      return t;
  }
}, bt = (a) => {
  const t = ls(a);
  return t ? {
    memberStatus: t.toLowerCase()
  } : {};
}, qo = (a) => a === Ke.SECURITY_ADMIN || a === Ke.ADMIN, ds = (a) => a === Ke.APPROVED || a === Ke.MEMBER || a === Ke.AUTO_APPROVED, us = (a, t) => {
  const r = cs(a);
  if (r !== void 0)
    return r;
  const s = t == null ? void 0 : t.toLowerCase();
  if (qo(s) || ds(s))
    return !0;
}, ms = (a, t, r) => {
  var i;
  const s = (i = t == null ? void 0 : t.memberStatus) == null ? void 0 : i.toLowerCase();
  if (!Array.isArray(a))
    return [];
  let n;
  if (s === Ke.SECURITY_ADMIN && (n = a.filter(
    (o) => o.key !== Ie.LockboxRequests
  )), s === Ke.ADMIN && (n = a.filter(
    (o) => o.key !== Ie.LockboxRequests
  )), (s === Ke.APPROVED || s === Ke.MEMBER) && (n = a.filter((o) => fr.has(o.key))), s === Ke.AUTO_APPROVED) {
    const o = (t == null ? void 0 : t.keyValidationPolicy) === zo;
    n = a.filter(
      (c) => fr.has(c.key) && (o || c.key !== Ie.Groups)
    );
  }
  return (s === Ke.REGISTERED || s === Ke.CANCELLED) && (n = a.filter((o) => fr.has(o.key))), n || (n = a.filter((o) => fr.has(o.key))), (t == null ? void 0 : t.isTwoFaEnabled) === !1 && !ds(s) && (n = Wo(n)), n;
}, ps = (a) => ({
  memberStatus: a == null ? void 0 : a.memberStatus,
  isTwoFaEnabled: cs(a == null ? void 0 : a.isTwoFaEnabled),
  keyValidationPolicy: a == null ? void 0 : a.keyValidationPolicy
});
function gs(a, t) {
  return function() {
    return a.apply(t, arguments);
  };
}
const { toString: Xo } = Object.prototype, { getPrototypeOf: Ka } = Object, { iterator: Dr, toStringTag: ys } = Symbol, Or = /* @__PURE__ */ ((a) => (t) => {
  const r = Xo.call(t);
  return a[r] || (a[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ut = (a) => (a = a.toLowerCase(), (t) => Or(t) === a), Br = (a) => (t) => typeof t === a, { isArray: Yt } = Array, Ut = Br("undefined");
function ar(a) {
  return a !== null && !Ut(a) && a.constructor !== null && !Ut(a.constructor) && $e(a.constructor.isBuffer) && a.constructor.isBuffer(a);
}
const hs = ut("ArrayBuffer");
function Jo(a) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(a) : t = a && a.buffer && hs(a.buffer), t;
}
const Zo = Br("string"), $e = Br("function"), fs = Br("number"), nr = (a) => a !== null && typeof a == "object", _o = (a) => a === !0 || a === !1, Sr = (a) => {
  if (Or(a) !== "object")
    return !1;
  const t = Ka(a);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ys in a) && !(Dr in a);
}, $o = (a) => {
  if (!nr(a) || ar(a))
    return !1;
  try {
    return Object.keys(a).length === 0 && Object.getPrototypeOf(a) === Object.prototype;
  } catch {
    return !1;
  }
}, ec = ut("Date"), tc = ut("File"), rc = ut("Blob"), ac = ut("FileList"), nc = (a) => nr(a) && $e(a.pipe), sc = (a) => {
  let t;
  return a && (typeof FormData == "function" && a instanceof FormData || $e(a.append) && ((t = Or(a)) === "formdata" || // detect form-data instance
  t === "object" && $e(a.toString) && a.toString() === "[object FormData]"));
}, ic = ut("URLSearchParams"), [oc, cc, lc, dc] = ["ReadableStream", "Request", "Response", "Headers"].map(ut), uc = (a) => a.trim ? a.trim() : a.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function sr(a, t, { allOwnKeys: r = !1 } = {}) {
  if (a === null || typeof a > "u")
    return;
  let s, n;
  if (typeof a != "object" && (a = [a]), Yt(a))
    for (s = 0, n = a.length; s < n; s++)
      t.call(null, a[s], s, a);
  else {
    if (ar(a))
      return;
    const i = r ? Object.getOwnPropertyNames(a) : Object.keys(a), o = i.length;
    let c;
    for (s = 0; s < o; s++)
      c = i[s], t.call(null, a[c], c, a);
  }
}
function bs(a, t) {
  if (ar(a))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(a);
  let s = r.length, n;
  for (; s-- > 0; )
    if (n = r[s], t === n.toLowerCase())
      return n;
  return null;
}
const Kt = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, As = (a) => !Ut(a) && a !== Kt;
function ma() {
  const { caseless: a, skipUndefined: t } = As(this) && this || {}, r = {}, s = (n, i) => {
    const o = a && bs(r, i) || i;
    Sr(r[o]) && Sr(n) ? r[o] = ma(r[o], n) : Sr(n) ? r[o] = ma({}, n) : Yt(n) ? r[o] = n.slice() : (!t || !Ut(n)) && (r[o] = n);
  };
  for (let n = 0, i = arguments.length; n < i; n++)
    arguments[n] && sr(arguments[n], s);
  return r;
}
const mc = (a, t, r, { allOwnKeys: s } = {}) => (sr(t, (n, i) => {
  r && $e(n) ? a[i] = gs(n, r) : a[i] = n;
}, { allOwnKeys: s }), a), pc = (a) => (a.charCodeAt(0) === 65279 && (a = a.slice(1)), a), gc = (a, t, r, s) => {
  a.prototype = Object.create(t.prototype, s), a.prototype.constructor = a, Object.defineProperty(a, "super", {
    value: t.prototype
  }), r && Object.assign(a.prototype, r);
}, yc = (a, t, r, s) => {
  let n, i, o;
  const c = {};
  if (t = t || {}, a == null) return t;
  do {
    for (n = Object.getOwnPropertyNames(a), i = n.length; i-- > 0; )
      o = n[i], (!s || s(o, a, t)) && !c[o] && (t[o] = a[o], c[o] = !0);
    a = r !== !1 && Ka(a);
  } while (a && (!r || r(a, t)) && a !== Object.prototype);
  return t;
}, hc = (a, t, r) => {
  a = String(a), (r === void 0 || r > a.length) && (r = a.length), r -= t.length;
  const s = a.indexOf(t, r);
  return s !== -1 && s === r;
}, fc = (a) => {
  if (!a) return null;
  if (Yt(a)) return a;
  let t = a.length;
  if (!fs(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = a[t];
  return r;
}, bc = /* @__PURE__ */ ((a) => (t) => a && t instanceof a)(typeof Uint8Array < "u" && Ka(Uint8Array)), Ac = (a, t) => {
  const s = (a && a[Dr]).call(a);
  let n;
  for (; (n = s.next()) && !n.done; ) {
    const i = n.value;
    t.call(a, i[0], i[1]);
  }
}, wc = (a, t) => {
  let r;
  const s = [];
  for (; (r = a.exec(t)) !== null; )
    s.push(r);
  return s;
}, vc = ut("HTMLFormElement"), Ec = (a) => a.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, s, n) {
    return s.toUpperCase() + n;
  }
), pn = (({ hasOwnProperty: a }) => (t, r) => a.call(t, r))(Object.prototype), xc = ut("RegExp"), ws = (a, t) => {
  const r = Object.getOwnPropertyDescriptors(a), s = {};
  sr(r, (n, i) => {
    let o;
    (o = t(n, i, a)) !== !1 && (s[i] = o || n);
  }), Object.defineProperties(a, s);
}, Mc = (a) => {
  ws(a, (t, r) => {
    if ($e(a) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const s = a[r];
    if ($e(s)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, Pc = (a, t) => {
  const r = {}, s = (n) => {
    n.forEach((i) => {
      r[i] = !0;
    });
  };
  return Yt(a) ? s(a) : s(String(a).split(t)), r;
}, Sc = () => {
}, jc = (a, t) => a != null && Number.isFinite(a = +a) ? a : t;
function Nc(a) {
  return !!(a && $e(a.append) && a[ys] === "FormData" && a[Dr]);
}
const Ic = (a) => {
  const t = new Array(10), r = (s, n) => {
    if (nr(s)) {
      if (t.indexOf(s) >= 0)
        return;
      if (ar(s))
        return s;
      if (!("toJSON" in s)) {
        t[n] = s;
        const i = Yt(s) ? [] : {};
        return sr(s, (o, c) => {
          const l = r(o, n + 1);
          !Ut(l) && (i[c] = l);
        }), t[n] = void 0, i;
      }
    }
    return s;
  };
  return r(a, 0);
}, Tc = ut("AsyncFunction"), kc = (a) => a && (nr(a) || $e(a)) && $e(a.then) && $e(a.catch), vs = ((a, t) => a ? setImmediate : t ? ((r, s) => (Kt.addEventListener("message", ({ source: n, data: i }) => {
  n === Kt && i === r && s.length && s.shift()();
}, !1), (n) => {
  s.push(n), Kt.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  $e(Kt.postMessage)
), Kc = typeof queueMicrotask < "u" ? queueMicrotask.bind(Kt) : typeof process < "u" && process.nextTick || vs, Cc = (a) => a != null && $e(a[Dr]), H = {
  isArray: Yt,
  isArrayBuffer: hs,
  isBuffer: ar,
  isFormData: sc,
  isArrayBufferView: Jo,
  isString: Zo,
  isNumber: fs,
  isBoolean: _o,
  isObject: nr,
  isPlainObject: Sr,
  isEmptyObject: $o,
  isReadableStream: oc,
  isRequest: cc,
  isResponse: lc,
  isHeaders: dc,
  isUndefined: Ut,
  isDate: ec,
  isFile: tc,
  isBlob: rc,
  isRegExp: xc,
  isFunction: $e,
  isStream: nc,
  isURLSearchParams: ic,
  isTypedArray: bc,
  isFileList: ac,
  forEach: sr,
  merge: ma,
  extend: mc,
  trim: uc,
  stripBOM: pc,
  inherits: gc,
  toFlatObject: yc,
  kindOf: Or,
  kindOfTest: ut,
  endsWith: hc,
  toArray: fc,
  forEachEntry: Ac,
  matchAll: wc,
  isHTMLForm: vc,
  hasOwnProperty: pn,
  hasOwnProp: pn,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: ws,
  freezeMethods: Mc,
  toObjectSet: Pc,
  toCamelCase: Ec,
  noop: Sc,
  toFiniteNumber: jc,
  findKey: bs,
  global: Kt,
  isContextDefined: As,
  isSpecCompliantForm: Nc,
  toJSONObject: Ic,
  isAsyncFn: Tc,
  isThenable: kc,
  setImmediate: vs,
  asap: Kc,
  isIterable: Cc
};
function xe(a, t, r, s, n) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = a, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), s && (this.request = s), n && (this.response = n, this.status = n.status ? n.status : null);
}
H.inherits(xe, Error, {
  toJSON: function() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: H.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
});
const Es = xe.prototype, xs = {};
[
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_OPTION",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ERR_NETWORK",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_DEPRECATED",
  "ERR_BAD_RESPONSE",
  "ERR_BAD_REQUEST",
  "ERR_CANCELED",
  "ERR_NOT_SUPPORT",
  "ERR_INVALID_URL"
  // eslint-disable-next-line func-names
].forEach((a) => {
  xs[a] = { value: a };
});
Object.defineProperties(xe, xs);
Object.defineProperty(Es, "isAxiosError", { value: !0 });
xe.from = (a, t, r, s, n, i) => {
  const o = Object.create(Es);
  H.toFlatObject(a, o, function(m) {
    return m !== Error.prototype;
  }, (u) => u !== "isAxiosError");
  const c = a && a.message ? a.message : "Error", l = t == null && a ? a.code : t;
  return xe.call(o, c, l, r, s, n), a && o.cause == null && Object.defineProperty(o, "cause", { value: a, configurable: !0 }), o.name = a && a.name || "Error", i && Object.assign(o, i), o;
};
const Rc = null;
function pa(a) {
  return H.isPlainObject(a) || H.isArray(a);
}
function Ms(a) {
  return H.endsWith(a, "[]") ? a.slice(0, -2) : a;
}
function gn(a, t, r) {
  return a ? a.concat(t).map(function(n, i) {
    return n = Ms(n), !r && i ? "[" + n + "]" : n;
  }).join(r ? "." : "") : t;
}
function Dc(a) {
  return H.isArray(a) && !a.some(pa);
}
const Oc = H.toFlatObject(H, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Lr(a, t, r) {
  if (!H.isObject(a))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = H.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(A, f) {
    return !H.isUndefined(f[A]);
  });
  const s = r.metaTokens, n = r.visitor || m, i = r.dots, o = r.indexes, l = (r.Blob || typeof Blob < "u" && Blob) && H.isSpecCompliantForm(t);
  if (!H.isFunction(n))
    throw new TypeError("visitor must be a function");
  function u(p) {
    if (p === null) return "";
    if (H.isDate(p))
      return p.toISOString();
    if (H.isBoolean(p))
      return p.toString();
    if (!l && H.isBlob(p))
      throw new xe("Blob is not supported. Use a Buffer instead.");
    return H.isArrayBuffer(p) || H.isTypedArray(p) ? l && typeof Blob == "function" ? new Blob([p]) : Buffer.from(p) : p;
  }
  function m(p, A, f) {
    let h = p;
    if (p && !f && typeof p == "object") {
      if (H.endsWith(A, "{}"))
        A = s ? A : A.slice(0, -2), p = JSON.stringify(p);
      else if (H.isArray(p) && Dc(p) || (H.isFileList(p) || H.endsWith(A, "[]")) && (h = H.toArray(p)))
        return A = Ms(A), h.forEach(function(M, S) {
          !(H.isUndefined(M) || M === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            o === !0 ? gn([A], S, i) : o === null ? A : A + "[]",
            u(M)
          );
        }), !1;
    }
    return pa(p) ? !0 : (t.append(gn(f, A, i), u(p)), !1);
  }
  const g = [], w = Object.assign(Oc, {
    defaultVisitor: m,
    convertValue: u,
    isVisitable: pa
  });
  function y(p, A) {
    if (!H.isUndefined(p)) {
      if (g.indexOf(p) !== -1)
        throw Error("Circular reference detected in " + A.join("."));
      g.push(p), H.forEach(p, function(h, x) {
        (!(H.isUndefined(h) || h === null) && n.call(
          t,
          h,
          H.isString(x) ? x.trim() : x,
          A,
          w
        )) === !0 && y(h, A ? A.concat(x) : [x]);
      }), g.pop();
    }
  }
  if (!H.isObject(a))
    throw new TypeError("data must be an object");
  return y(a), t;
}
function yn(a) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(a).replace(/[!'()~]|%20|%00/g, function(s) {
    return t[s];
  });
}
function Ca(a, t) {
  this._pairs = [], a && Lr(a, this, t);
}
const Ps = Ca.prototype;
Ps.append = function(t, r) {
  this._pairs.push([t, r]);
};
Ps.toString = function(t) {
  const r = t ? function(s) {
    return t.call(this, s, yn);
  } : yn;
  return this._pairs.map(function(n) {
    return r(n[0]) + "=" + r(n[1]);
  }, "").join("&");
};
function Bc(a) {
  return encodeURIComponent(a).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Ss(a, t, r) {
  if (!t)
    return a;
  const s = r && r.encode || Bc;
  H.isFunction(r) && (r = {
    serialize: r
  });
  const n = r && r.serialize;
  let i;
  if (n ? i = n(t, r) : i = H.isURLSearchParams(t) ? t.toString() : new Ca(t, r).toString(s), i) {
    const o = a.indexOf("#");
    o !== -1 && (a = a.slice(0, o)), a += (a.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return a;
}
class hn {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, r, s) {
    return this.handlers.push({
      fulfilled: t,
      rejected: r,
      synchronous: s ? s.synchronous : !1,
      runWhen: s ? s.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    H.forEach(this.handlers, function(s) {
      s !== null && t(s);
    });
  }
}
const js = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Lc = typeof URLSearchParams < "u" ? URLSearchParams : Ca, Gc = typeof FormData < "u" ? FormData : null, Fc = typeof Blob < "u" ? Blob : null, Uc = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Lc,
    FormData: Gc,
    Blob: Fc
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ra = typeof window < "u" && typeof document < "u", ga = typeof navigator == "object" && navigator || void 0, Yc = Ra && (!ga || ["ReactNative", "NativeScript", "NS"].indexOf(ga.product) < 0), Hc = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Qc = Ra && window.location.href || "http://localhost", Vc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ra,
  hasStandardBrowserEnv: Yc,
  hasStandardBrowserWebWorkerEnv: Hc,
  navigator: ga,
  origin: Qc
}, Symbol.toStringTag, { value: "Module" })), Je = {
  ...Vc,
  ...Uc
};
function zc(a, t) {
  return Lr(a, new Je.classes.URLSearchParams(), {
    visitor: function(r, s, n, i) {
      return Je.isNode && H.isBuffer(r) ? (this.append(s, r.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Wc(a) {
  return H.matchAll(/\w+|\[(\w*)]/g, a).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function qc(a) {
  const t = {}, r = Object.keys(a);
  let s;
  const n = r.length;
  let i;
  for (s = 0; s < n; s++)
    i = r[s], t[i] = a[i];
  return t;
}
function Ns(a) {
  function t(r, s, n, i) {
    let o = r[i++];
    if (o === "__proto__") return !0;
    const c = Number.isFinite(+o), l = i >= r.length;
    return o = !o && H.isArray(n) ? n.length : o, l ? (H.hasOwnProp(n, o) ? n[o] = [n[o], s] : n[o] = s, !c) : ((!n[o] || !H.isObject(n[o])) && (n[o] = []), t(r, s, n[o], i) && H.isArray(n[o]) && (n[o] = qc(n[o])), !c);
  }
  if (H.isFormData(a) && H.isFunction(a.entries)) {
    const r = {};
    return H.forEachEntry(a, (s, n) => {
      t(Wc(s), n, r, 0);
    }), r;
  }
  return null;
}
function Xc(a, t, r) {
  if (H.isString(a))
    try {
      return (t || JSON.parse)(a), H.trim(a);
    } catch (s) {
      if (s.name !== "SyntaxError")
        throw s;
    }
  return (r || JSON.stringify)(a);
}
const ir = {
  transitional: js,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const s = r.getContentType() || "", n = s.indexOf("application/json") > -1, i = H.isObject(t);
    if (i && H.isHTMLForm(t) && (t = new FormData(t)), H.isFormData(t))
      return n ? JSON.stringify(Ns(t)) : t;
    if (H.isArrayBuffer(t) || H.isBuffer(t) || H.isStream(t) || H.isFile(t) || H.isBlob(t) || H.isReadableStream(t))
      return t;
    if (H.isArrayBufferView(t))
      return t.buffer;
    if (H.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let c;
    if (i) {
      if (s.indexOf("application/x-www-form-urlencoded") > -1)
        return zc(t, this.formSerializer).toString();
      if ((c = H.isFileList(t)) || s.indexOf("multipart/form-data") > -1) {
        const l = this.env && this.env.FormData;
        return Lr(
          c ? { "files[]": t } : t,
          l && new l(),
          this.formSerializer
        );
      }
    }
    return i || n ? (r.setContentType("application/json", !1), Xc(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || ir.transitional, s = r && r.forcedJSONParsing, n = this.responseType === "json";
    if (H.isResponse(t) || H.isReadableStream(t))
      return t;
    if (t && H.isString(t) && (s && !this.responseType || n)) {
      const o = !(r && r.silentJSONParsing) && n;
      try {
        return JSON.parse(t, this.parseReviver);
      } catch (c) {
        if (o)
          throw c.name === "SyntaxError" ? xe.from(c, xe.ERR_BAD_RESPONSE, this, null, this.response) : c;
      }
    }
    return t;
  }],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: Je.classes.FormData,
    Blob: Je.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
H.forEach(["delete", "get", "head", "post", "put", "patch"], (a) => {
  ir.headers[a] = {};
});
const Jc = H.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), Zc = (a) => {
  const t = {};
  let r, s, n;
  return a && a.split(`
`).forEach(function(o) {
    n = o.indexOf(":"), r = o.substring(0, n).trim().toLowerCase(), s = o.substring(n + 1).trim(), !(!r || t[r] && Jc[r]) && (r === "set-cookie" ? t[r] ? t[r].push(s) : t[r] = [s] : t[r] = t[r] ? t[r] + ", " + s : s);
  }), t;
}, fn = Symbol("internals");
function Jt(a) {
  return a && String(a).trim().toLowerCase();
}
function jr(a) {
  return a === !1 || a == null ? a : H.isArray(a) ? a.map(jr) : String(a);
}
function _c(a) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; s = r.exec(a); )
    t[s[1]] = s[2];
  return t;
}
const $c = (a) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(a.trim());
function $r(a, t, r, s, n) {
  if (H.isFunction(s))
    return s.call(this, t, r);
  if (n && (t = r), !!H.isString(t)) {
    if (H.isString(s))
      return t.indexOf(s) !== -1;
    if (H.isRegExp(s))
      return s.test(t);
  }
}
function el(a) {
  return a.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, s) => r.toUpperCase() + s);
}
function tl(a, t) {
  const r = H.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((s) => {
    Object.defineProperty(a, s + r, {
      value: function(n, i, o) {
        return this[s].call(this, t, n, i, o);
      },
      configurable: !0
    });
  });
}
let et = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, s) {
    const n = this;
    function i(c, l, u) {
      const m = Jt(l);
      if (!m)
        throw new Error("header name must be a non-empty string");
      const g = H.findKey(n, m);
      (!g || n[g] === void 0 || u === !0 || u === void 0 && n[g] !== !1) && (n[g || l] = jr(c));
    }
    const o = (c, l) => H.forEach(c, (u, m) => i(u, m, l));
    if (H.isPlainObject(t) || t instanceof this.constructor)
      o(t, r);
    else if (H.isString(t) && (t = t.trim()) && !$c(t))
      o(Zc(t), r);
    else if (H.isObject(t) && H.isIterable(t)) {
      let c = {}, l, u;
      for (const m of t) {
        if (!H.isArray(m))
          throw TypeError("Object iterator must return a key-value pair");
        c[u = m[0]] = (l = c[u]) ? H.isArray(l) ? [...l, m[1]] : [l, m[1]] : m[1];
      }
      o(c, r);
    } else
      t != null && i(r, t, s);
    return this;
  }
  get(t, r) {
    if (t = Jt(t), t) {
      const s = H.findKey(this, t);
      if (s) {
        const n = this[s];
        if (!r)
          return n;
        if (r === !0)
          return _c(n);
        if (H.isFunction(r))
          return r.call(this, n, s);
        if (H.isRegExp(r))
          return r.exec(n);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Jt(t), t) {
      const s = H.findKey(this, t);
      return !!(s && this[s] !== void 0 && (!r || $r(this, this[s], s, r)));
    }
    return !1;
  }
  delete(t, r) {
    const s = this;
    let n = !1;
    function i(o) {
      if (o = Jt(o), o) {
        const c = H.findKey(s, o);
        c && (!r || $r(s, s[c], c, r)) && (delete s[c], n = !0);
      }
    }
    return H.isArray(t) ? t.forEach(i) : i(t), n;
  }
  clear(t) {
    const r = Object.keys(this);
    let s = r.length, n = !1;
    for (; s--; ) {
      const i = r[s];
      (!t || $r(this, this[i], i, t, !0)) && (delete this[i], n = !0);
    }
    return n;
  }
  normalize(t) {
    const r = this, s = {};
    return H.forEach(this, (n, i) => {
      const o = H.findKey(s, i);
      if (o) {
        r[o] = jr(n), delete r[i];
        return;
      }
      const c = t ? el(i) : String(i).trim();
      c !== i && delete r[i], r[c] = jr(n), s[c] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const r = /* @__PURE__ */ Object.create(null);
    return H.forEach(this, (s, n) => {
      s != null && s !== !1 && (r[n] = t && H.isArray(s) ? s.join(", ") : s);
    }), r;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, r]) => t + ": " + r).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...r) {
    const s = new this(t);
    return r.forEach((n) => s.set(n)), s;
  }
  static accessor(t) {
    const s = (this[fn] = this[fn] = {
      accessors: {}
    }).accessors, n = this.prototype;
    function i(o) {
      const c = Jt(o);
      s[c] || (tl(n, o), s[c] = !0);
    }
    return H.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
et.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
H.reduceDescriptors(et.prototype, ({ value: a }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => a,
    set(s) {
      this[r] = s;
    }
  };
});
H.freezeMethods(et);
function ea(a, t) {
  const r = this || ir, s = t || r, n = et.from(s.headers);
  let i = s.data;
  return H.forEach(a, function(c) {
    i = c.call(r, i, n.normalize(), t ? t.status : void 0);
  }), n.normalize(), i;
}
function Is(a) {
  return !!(a && a.__CANCEL__);
}
function Ht(a, t, r) {
  xe.call(this, a ?? "canceled", xe.ERR_CANCELED, t, r), this.name = "CanceledError";
}
H.inherits(Ht, xe, {
  __CANCEL__: !0
});
function Ts(a, t, r) {
  const s = r.config.validateStatus;
  !r.status || !s || s(r.status) ? a(r) : t(new xe(
    "Request failed with status code " + r.status,
    [xe.ERR_BAD_REQUEST, xe.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function rl(a) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(a);
  return t && t[1] || "";
}
function al(a, t) {
  a = a || 10;
  const r = new Array(a), s = new Array(a);
  let n = 0, i = 0, o;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const u = Date.now(), m = s[i];
    o || (o = u), r[n] = l, s[n] = u;
    let g = i, w = 0;
    for (; g !== n; )
      w += r[g++], g = g % a;
    if (n = (n + 1) % a, n === i && (i = (i + 1) % a), u - o < t)
      return;
    const y = m && u - m;
    return y ? Math.round(w * 1e3 / y) : void 0;
  };
}
function nl(a, t) {
  let r = 0, s = 1e3 / t, n, i;
  const o = (u, m = Date.now()) => {
    r = m, n = null, i && (clearTimeout(i), i = null), a(...u);
  };
  return [(...u) => {
    const m = Date.now(), g = m - r;
    g >= s ? o(u, m) : (n = u, i || (i = setTimeout(() => {
      i = null, o(n);
    }, s - g)));
  }, () => n && o(n)];
}
const Tr = (a, t, r = 3) => {
  let s = 0;
  const n = al(50, 250);
  return nl((i) => {
    const o = i.loaded, c = i.lengthComputable ? i.total : void 0, l = o - s, u = n(l), m = o <= c;
    s = o;
    const g = {
      loaded: o,
      total: c,
      progress: c ? o / c : void 0,
      bytes: l,
      rate: u || void 0,
      estimated: u && c && m ? (c - o) / u : void 0,
      event: i,
      lengthComputable: c != null,
      [t ? "download" : "upload"]: !0
    };
    a(g);
  }, r);
}, bn = (a, t) => {
  const r = a != null;
  return [(s) => t[0]({
    lengthComputable: r,
    total: a,
    loaded: s
  }), t[1]];
}, An = (a) => (...t) => H.asap(() => a(...t)), sl = Je.hasStandardBrowserEnv ? /* @__PURE__ */ ((a, t) => (r) => (r = new URL(r, Je.origin), a.protocol === r.protocol && a.host === r.host && (t || a.port === r.port)))(
  new URL(Je.origin),
  Je.navigator && /(msie|trident)/i.test(Je.navigator.userAgent)
) : () => !0, il = Je.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(a, t, r, s, n, i, o) {
      if (typeof document > "u") return;
      const c = [`${a}=${encodeURIComponent(t)}`];
      H.isNumber(r) && c.push(`expires=${new Date(r).toUTCString()}`), H.isString(s) && c.push(`path=${s}`), H.isString(n) && c.push(`domain=${n}`), i === !0 && c.push("secure"), H.isString(o) && c.push(`SameSite=${o}`), document.cookie = c.join("; ");
    },
    read(a) {
      if (typeof document > "u") return null;
      const t = document.cookie.match(new RegExp("(?:^|; )" + a + "=([^;]*)"));
      return t ? decodeURIComponent(t[1]) : null;
    },
    remove(a) {
      this.write(a, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function ol(a) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(a);
}
function cl(a, t) {
  return t ? a.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : a;
}
function ks(a, t, r) {
  let s = !ol(t);
  return a && (s || r == !1) ? cl(a, t) : t;
}
const wn = (a) => a instanceof et ? { ...a } : a;
function Ot(a, t) {
  t = t || {};
  const r = {};
  function s(u, m, g, w) {
    return H.isPlainObject(u) && H.isPlainObject(m) ? H.merge.call({ caseless: w }, u, m) : H.isPlainObject(m) ? H.merge({}, m) : H.isArray(m) ? m.slice() : m;
  }
  function n(u, m, g, w) {
    if (H.isUndefined(m)) {
      if (!H.isUndefined(u))
        return s(void 0, u, g, w);
    } else return s(u, m, g, w);
  }
  function i(u, m) {
    if (!H.isUndefined(m))
      return s(void 0, m);
  }
  function o(u, m) {
    if (H.isUndefined(m)) {
      if (!H.isUndefined(u))
        return s(void 0, u);
    } else return s(void 0, m);
  }
  function c(u, m, g) {
    if (g in t)
      return s(u, m);
    if (g in a)
      return s(void 0, u);
  }
  const l = {
    url: i,
    method: i,
    data: i,
    baseURL: o,
    transformRequest: o,
    transformResponse: o,
    paramsSerializer: o,
    timeout: o,
    timeoutMessage: o,
    withCredentials: o,
    withXSRFToken: o,
    adapter: o,
    responseType: o,
    xsrfCookieName: o,
    xsrfHeaderName: o,
    onUploadProgress: o,
    onDownloadProgress: o,
    decompress: o,
    maxContentLength: o,
    maxBodyLength: o,
    beforeRedirect: o,
    transport: o,
    httpAgent: o,
    httpsAgent: o,
    cancelToken: o,
    socketPath: o,
    responseEncoding: o,
    validateStatus: c,
    headers: (u, m, g) => n(wn(u), wn(m), g, !0)
  };
  return H.forEach(Object.keys({ ...a, ...t }), function(m) {
    const g = l[m] || n, w = g(a[m], t[m], m);
    H.isUndefined(w) && g !== c || (r[m] = w);
  }), r;
}
const Ks = (a) => {
  const t = Ot({}, a);
  let { data: r, withXSRFToken: s, xsrfHeaderName: n, xsrfCookieName: i, headers: o, auth: c } = t;
  if (t.headers = o = et.from(o), t.url = Ss(ks(t.baseURL, t.url, t.allowAbsoluteUrls), a.params, a.paramsSerializer), c && o.set(
    "Authorization",
    "Basic " + btoa((c.username || "") + ":" + (c.password ? unescape(encodeURIComponent(c.password)) : ""))
  ), H.isFormData(r)) {
    if (Je.hasStandardBrowserEnv || Je.hasStandardBrowserWebWorkerEnv)
      o.setContentType(void 0);
    else if (H.isFunction(r.getHeaders)) {
      const l = r.getHeaders(), u = ["content-type", "content-length"];
      Object.entries(l).forEach(([m, g]) => {
        u.includes(m.toLowerCase()) && o.set(m, g);
      });
    }
  }
  if (Je.hasStandardBrowserEnv && (s && H.isFunction(s) && (s = s(t)), s || s !== !1 && sl(t.url))) {
    const l = n && i && il.read(i);
    l && o.set(n, l);
  }
  return t;
}, ll = typeof XMLHttpRequest < "u", dl = ll && function(a) {
  return new Promise(function(r, s) {
    const n = Ks(a);
    let i = n.data;
    const o = et.from(n.headers).normalize();
    let { responseType: c, onUploadProgress: l, onDownloadProgress: u } = n, m, g, w, y, p;
    function A() {
      y && y(), p && p(), n.cancelToken && n.cancelToken.unsubscribe(m), n.signal && n.signal.removeEventListener("abort", m);
    }
    let f = new XMLHttpRequest();
    f.open(n.method.toUpperCase(), n.url, !0), f.timeout = n.timeout;
    function h() {
      if (!f)
        return;
      const M = et.from(
        "getAllResponseHeaders" in f && f.getAllResponseHeaders()
      ), K = {
        data: !c || c === "text" || c === "json" ? f.responseText : f.response,
        status: f.status,
        statusText: f.statusText,
        headers: M,
        config: a,
        request: f
      };
      Ts(function(j) {
        r(j), A();
      }, function(j) {
        s(j), A();
      }, K), f = null;
    }
    "onloadend" in f ? f.onloadend = h : f.onreadystatechange = function() {
      !f || f.readyState !== 4 || f.status === 0 && !(f.responseURL && f.responseURL.indexOf("file:") === 0) || setTimeout(h);
    }, f.onabort = function() {
      f && (s(new xe("Request aborted", xe.ECONNABORTED, a, f)), f = null);
    }, f.onerror = function(S) {
      const K = S && S.message ? S.message : "Network Error", R = new xe(K, xe.ERR_NETWORK, a, f);
      R.event = S || null, s(R), f = null;
    }, f.ontimeout = function() {
      let S = n.timeout ? "timeout of " + n.timeout + "ms exceeded" : "timeout exceeded";
      const K = n.transitional || js;
      n.timeoutErrorMessage && (S = n.timeoutErrorMessage), s(new xe(
        S,
        K.clarifyTimeoutError ? xe.ETIMEDOUT : xe.ECONNABORTED,
        a,
        f
      )), f = null;
    }, i === void 0 && o.setContentType(null), "setRequestHeader" in f && H.forEach(o.toJSON(), function(S, K) {
      f.setRequestHeader(K, S);
    }), H.isUndefined(n.withCredentials) || (f.withCredentials = !!n.withCredentials), c && c !== "json" && (f.responseType = n.responseType), u && ([w, p] = Tr(u, !0), f.addEventListener("progress", w)), l && f.upload && ([g, y] = Tr(l), f.upload.addEventListener("progress", g), f.upload.addEventListener("loadend", y)), (n.cancelToken || n.signal) && (m = (M) => {
      f && (s(!M || M.type ? new Ht(null, a, f) : M), f.abort(), f = null);
    }, n.cancelToken && n.cancelToken.subscribe(m), n.signal && (n.signal.aborted ? m() : n.signal.addEventListener("abort", m)));
    const x = rl(n.url);
    if (x && Je.protocols.indexOf(x) === -1) {
      s(new xe("Unsupported protocol " + x + ":", xe.ERR_BAD_REQUEST, a));
      return;
    }
    f.send(i || null);
  });
}, ul = (a, t) => {
  const { length: r } = a = a ? a.filter(Boolean) : [];
  if (t || r) {
    let s = new AbortController(), n;
    const i = function(u) {
      if (!n) {
        n = !0, c();
        const m = u instanceof Error ? u : this.reason;
        s.abort(m instanceof xe ? m : new Ht(m instanceof Error ? m.message : m));
      }
    };
    let o = t && setTimeout(() => {
      o = null, i(new xe(`timeout ${t} of ms exceeded`, xe.ETIMEDOUT));
    }, t);
    const c = () => {
      a && (o && clearTimeout(o), o = null, a.forEach((u) => {
        u.unsubscribe ? u.unsubscribe(i) : u.removeEventListener("abort", i);
      }), a = null);
    };
    a.forEach((u) => u.addEventListener("abort", i));
    const { signal: l } = s;
    return l.unsubscribe = () => H.asap(c), l;
  }
}, ml = function* (a, t) {
  let r = a.byteLength;
  if (r < t) {
    yield a;
    return;
  }
  let s = 0, n;
  for (; s < r; )
    n = s + t, yield a.slice(s, n), s = n;
}, pl = async function* (a, t) {
  for await (const r of gl(a))
    yield* ml(r, t);
}, gl = async function* (a) {
  if (a[Symbol.asyncIterator]) {
    yield* a;
    return;
  }
  const t = a.getReader();
  try {
    for (; ; ) {
      const { done: r, value: s } = await t.read();
      if (r)
        break;
      yield s;
    }
  } finally {
    await t.cancel();
  }
}, vn = (a, t, r, s) => {
  const n = pl(a, t);
  let i = 0, o, c = (l) => {
    o || (o = !0, s && s(l));
  };
  return new ReadableStream({
    async pull(l) {
      try {
        const { done: u, value: m } = await n.next();
        if (u) {
          c(), l.close();
          return;
        }
        let g = m.byteLength;
        if (r) {
          let w = i += g;
          r(w);
        }
        l.enqueue(new Uint8Array(m));
      } catch (u) {
        throw c(u), u;
      }
    },
    cancel(l) {
      return c(l), n.return();
    }
  }, {
    highWaterMark: 2
  });
}, En = 64 * 1024, { isFunction: br } = H, yl = (({ Request: a, Response: t }) => ({
  Request: a,
  Response: t
}))(H.global), {
  ReadableStream: xn,
  TextEncoder: Mn
} = H.global, Pn = (a, ...t) => {
  try {
    return !!a(...t);
  } catch {
    return !1;
  }
}, hl = (a) => {
  a = H.merge.call({
    skipUndefined: !0
  }, yl, a);
  const { fetch: t, Request: r, Response: s } = a, n = t ? br(t) : typeof fetch == "function", i = br(r), o = br(s);
  if (!n)
    return !1;
  const c = n && br(xn), l = n && (typeof Mn == "function" ? /* @__PURE__ */ ((p) => (A) => p.encode(A))(new Mn()) : async (p) => new Uint8Array(await new r(p).arrayBuffer())), u = i && c && Pn(() => {
    let p = !1;
    const A = new r(Je.origin, {
      body: new xn(),
      method: "POST",
      get duplex() {
        return p = !0, "half";
      }
    }).headers.has("Content-Type");
    return p && !A;
  }), m = o && c && Pn(() => H.isReadableStream(new s("").body)), g = {
    stream: m && ((p) => p.body)
  };
  n && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((p) => {
    !g[p] && (g[p] = (A, f) => {
      let h = A && A[p];
      if (h)
        return h.call(A);
      throw new xe(`Response type '${p}' is not supported`, xe.ERR_NOT_SUPPORT, f);
    });
  });
  const w = async (p) => {
    if (p == null)
      return 0;
    if (H.isBlob(p))
      return p.size;
    if (H.isSpecCompliantForm(p))
      return (await new r(Je.origin, {
        method: "POST",
        body: p
      }).arrayBuffer()).byteLength;
    if (H.isArrayBufferView(p) || H.isArrayBuffer(p))
      return p.byteLength;
    if (H.isURLSearchParams(p) && (p = p + ""), H.isString(p))
      return (await l(p)).byteLength;
  }, y = async (p, A) => {
    const f = H.toFiniteNumber(p.getContentLength());
    return f ?? w(A);
  };
  return async (p) => {
    let {
      url: A,
      method: f,
      data: h,
      signal: x,
      cancelToken: M,
      timeout: S,
      onDownloadProgress: K,
      onUploadProgress: R,
      responseType: j,
      headers: L,
      withCredentials: I = "same-origin",
      fetchOptions: G
    } = Ks(p), W = t || fetch;
    j = j ? (j + "").toLowerCase() : "text";
    let z = ul([x, M && M.toAbortSignal()], S), U = null;
    const X = z && z.unsubscribe && (() => {
      z.unsubscribe();
    });
    let J;
    try {
      if (R && u && f !== "get" && f !== "head" && (J = await y(L, h)) !== 0) {
        let d = new r(A, {
          method: "POST",
          body: h,
          duplex: "half"
        }), v;
        if (H.isFormData(h) && (v = d.headers.get("content-type")) && L.setContentType(v), d.body) {
          const [b, C] = bn(
            J,
            Tr(An(R))
          );
          h = vn(d.body, En, b, C);
        }
      }
      H.isString(I) || (I = I ? "include" : "omit");
      const q = i && "credentials" in r.prototype, ne = {
        ...G,
        signal: z,
        method: f.toUpperCase(),
        headers: L.normalize().toJSON(),
        body: h,
        duplex: "half",
        credentials: q ? I : void 0
      };
      U = i && new r(A, ne);
      let ee = await (i ? W(U, G) : W(A, ne));
      const ie = m && (j === "stream" || j === "response");
      if (m && (K || ie && X)) {
        const d = {};
        ["status", "statusText", "headers"].forEach((_) => {
          d[_] = ee[_];
        });
        const v = H.toFiniteNumber(ee.headers.get("content-length")), [b, C] = K && bn(
          v,
          Tr(An(K), !0)
        ) || [];
        ee = new s(
          vn(ee.body, En, b, () => {
            C && C(), X && X();
          }),
          d
        );
      }
      j = j || "text";
      let D = await g[H.findKey(g, j) || "text"](ee, p);
      return !ie && X && X(), await new Promise((d, v) => {
        Ts(d, v, {
          data: D,
          headers: et.from(ee.headers),
          status: ee.status,
          statusText: ee.statusText,
          config: p,
          request: U
        });
      });
    } catch (q) {
      throw X && X(), q && q.name === "TypeError" && /Load failed|fetch/i.test(q.message) ? Object.assign(
        new xe("Network Error", xe.ERR_NETWORK, p, U),
        {
          cause: q.cause || q
        }
      ) : xe.from(q, q && q.code, p, U);
    }
  };
}, fl = /* @__PURE__ */ new Map(), Cs = (a) => {
  let t = a && a.env || {};
  const { fetch: r, Request: s, Response: n } = t, i = [
    s,
    n,
    r
  ];
  let o = i.length, c = o, l, u, m = fl;
  for (; c--; )
    l = i[c], u = m.get(l), u === void 0 && m.set(l, u = c ? /* @__PURE__ */ new Map() : hl(t)), m = u;
  return u;
};
Cs();
const Da = {
  http: Rc,
  xhr: dl,
  fetch: {
    get: Cs
  }
};
H.forEach(Da, (a, t) => {
  if (a) {
    try {
      Object.defineProperty(a, "name", { value: t });
    } catch {
    }
    Object.defineProperty(a, "adapterName", { value: t });
  }
});
const Sn = (a) => `- ${a}`, bl = (a) => H.isFunction(a) || a === null || a === !1;
function Al(a, t) {
  a = H.isArray(a) ? a : [a];
  const { length: r } = a;
  let s, n;
  const i = {};
  for (let o = 0; o < r; o++) {
    s = a[o];
    let c;
    if (n = s, !bl(s) && (n = Da[(c = String(s)).toLowerCase()], n === void 0))
      throw new xe(`Unknown adapter '${c}'`);
    if (n && (H.isFunction(n) || (n = n.get(t))))
      break;
    i[c || "#" + o] = n;
  }
  if (!n) {
    const o = Object.entries(i).map(
      ([l, u]) => `adapter ${l} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let c = r ? o.length > 1 ? `since :
` + o.map(Sn).join(`
`) : " " + Sn(o[0]) : "as no adapter specified";
    throw new xe(
      "There is no suitable adapter to dispatch the request " + c,
      "ERR_NOT_SUPPORT"
    );
  }
  return n;
}
const Rs = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Al,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Da
};
function ta(a) {
  if (a.cancelToken && a.cancelToken.throwIfRequested(), a.signal && a.signal.aborted)
    throw new Ht(null, a);
}
function jn(a) {
  return ta(a), a.headers = et.from(a.headers), a.data = ea.call(
    a,
    a.transformRequest
  ), ["post", "put", "patch"].indexOf(a.method) !== -1 && a.headers.setContentType("application/x-www-form-urlencoded", !1), Rs.getAdapter(a.adapter || ir.adapter, a)(a).then(function(s) {
    return ta(a), s.data = ea.call(
      a,
      a.transformResponse,
      s
    ), s.headers = et.from(s.headers), s;
  }, function(s) {
    return Is(s) || (ta(a), s && s.response && (s.response.data = ea.call(
      a,
      a.transformResponse,
      s.response
    ), s.response.headers = et.from(s.response.headers))), Promise.reject(s);
  });
}
const Ds = "1.13.2", Gr = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((a, t) => {
  Gr[a] = function(s) {
    return typeof s === a || "a" + (t < 1 ? "n " : " ") + a;
  };
});
const Nn = {};
Gr.transitional = function(t, r, s) {
  function n(i, o) {
    return "[Axios v" + Ds + "] Transitional option '" + i + "'" + o + (s ? ". " + s : "");
  }
  return (i, o, c) => {
    if (t === !1)
      throw new xe(
        n(o, " has been removed" + (r ? " in " + r : "")),
        xe.ERR_DEPRECATED
      );
    return r && !Nn[o] && (Nn[o] = !0, console.warn(
      n(
        o,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(i, o, c) : !0;
  };
};
Gr.spelling = function(t) {
  return (r, s) => (console.warn(`${s} is likely a misspelling of ${t}`), !0);
};
function wl(a, t, r) {
  if (typeof a != "object")
    throw new xe("options must be an object", xe.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(a);
  let n = s.length;
  for (; n-- > 0; ) {
    const i = s[n], o = t[i];
    if (o) {
      const c = a[i], l = c === void 0 || o(c, i, a);
      if (l !== !0)
        throw new xe("option " + i + " must be " + l, xe.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new xe("Unknown option " + i, xe.ERR_BAD_OPTION);
  }
}
const Nr = {
  assertOptions: wl,
  validators: Gr
}, gt = Nr.validators;
let Ct = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new hn(),
      response: new hn()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, r) {
    try {
      return await this._request(t, r);
    } catch (s) {
      if (s instanceof Error) {
        let n = {};
        Error.captureStackTrace ? Error.captureStackTrace(n) : n = new Error();
        const i = n.stack ? n.stack.replace(/^.+\n/, "") : "";
        try {
          s.stack ? i && !String(s.stack).endsWith(i.replace(/^.+\n.+\n/, "")) && (s.stack += `
` + i) : s.stack = i;
        } catch {
        }
      }
      throw s;
    }
  }
  _request(t, r) {
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = Ot(this.defaults, r);
    const { transitional: s, paramsSerializer: n, headers: i } = r;
    s !== void 0 && Nr.assertOptions(s, {
      silentJSONParsing: gt.transitional(gt.boolean),
      forcedJSONParsing: gt.transitional(gt.boolean),
      clarifyTimeoutError: gt.transitional(gt.boolean)
    }, !1), n != null && (H.isFunction(n) ? r.paramsSerializer = {
      serialize: n
    } : Nr.assertOptions(n, {
      encode: gt.function,
      serialize: gt.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), Nr.assertOptions(r, {
      baseUrl: gt.spelling("baseURL"),
      withXsrfToken: gt.spelling("withXSRFToken")
    }, !0), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let o = i && H.merge(
      i.common,
      i[r.method]
    );
    i && H.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (p) => {
        delete i[p];
      }
    ), r.headers = et.concat(o, i);
    const c = [];
    let l = !0;
    this.interceptors.request.forEach(function(A) {
      typeof A.runWhen == "function" && A.runWhen(r) === !1 || (l = l && A.synchronous, c.unshift(A.fulfilled, A.rejected));
    });
    const u = [];
    this.interceptors.response.forEach(function(A) {
      u.push(A.fulfilled, A.rejected);
    });
    let m, g = 0, w;
    if (!l) {
      const p = [jn.bind(this), void 0];
      for (p.unshift(...c), p.push(...u), w = p.length, m = Promise.resolve(r); g < w; )
        m = m.then(p[g++], p[g++]);
      return m;
    }
    w = c.length;
    let y = r;
    for (; g < w; ) {
      const p = c[g++], A = c[g++];
      try {
        y = p(y);
      } catch (f) {
        A.call(this, f);
        break;
      }
    }
    try {
      m = jn.call(this, y);
    } catch (p) {
      return Promise.reject(p);
    }
    for (g = 0, w = u.length; g < w; )
      m = m.then(u[g++], u[g++]);
    return m;
  }
  getUri(t) {
    t = Ot(this.defaults, t);
    const r = ks(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Ss(r, t.params, t.paramsSerializer);
  }
};
H.forEach(["delete", "get", "head", "options"], function(t) {
  Ct.prototype[t] = function(r, s) {
    return this.request(Ot(s || {}, {
      method: t,
      url: r,
      data: (s || {}).data
    }));
  };
});
H.forEach(["post", "put", "patch"], function(t) {
  function r(s) {
    return function(i, o, c) {
      return this.request(Ot(c || {}, {
        method: t,
        headers: s ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: i,
        data: o
      }));
    };
  }
  Ct.prototype[t] = r(), Ct.prototype[t + "Form"] = r(!0);
});
let vl = class Os {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function(i) {
      r = i;
    });
    const s = this;
    this.promise.then((n) => {
      if (!s._listeners) return;
      let i = s._listeners.length;
      for (; i-- > 0; )
        s._listeners[i](n);
      s._listeners = null;
    }), this.promise.then = (n) => {
      let i;
      const o = new Promise((c) => {
        s.subscribe(c), i = c;
      }).then(n);
      return o.cancel = function() {
        s.unsubscribe(i);
      }, o;
    }, t(function(i, o, c) {
      s.reason || (s.reason = new Ht(i, o, c), r(s.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const r = this._listeners.indexOf(t);
    r !== -1 && this._listeners.splice(r, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), r = (s) => {
      t.abort(s);
    };
    return this.subscribe(r), t.signal.unsubscribe = () => this.unsubscribe(r), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new Os(function(n) {
        t = n;
      }),
      cancel: t
    };
  }
};
function El(a) {
  return function(r) {
    return a.apply(null, r);
  };
}
function xl(a) {
  return H.isObject(a) && a.isAxiosError === !0;
}
const ya = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(ya).forEach(([a, t]) => {
  ya[t] = a;
});
function Bs(a) {
  const t = new Ct(a), r = gs(Ct.prototype.request, t);
  return H.extend(r, Ct.prototype, t, { allOwnKeys: !0 }), H.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(n) {
    return Bs(Ot(a, n));
  }, r;
}
const Me = Bs(ir);
Me.Axios = Ct;
Me.CanceledError = Ht;
Me.CancelToken = vl;
Me.isCancel = Is;
Me.VERSION = Ds;
Me.toFormData = Lr;
Me.AxiosError = xe;
Me.Cancel = Me.CanceledError;
Me.all = function(t) {
  return Promise.all(t);
};
Me.spread = El;
Me.isAxiosError = xl;
Me.mergeConfig = Ot;
Me.AxiosHeaders = et;
Me.formToJSON = (a) => Ns(H.isHTMLForm(a) ? new FormData(a) : a);
Me.getAdapter = Rs.getAdapter;
Me.HttpStatusCode = ya;
Me.default = Me;
const {
  Axios: zu,
  AxiosError: Wu,
  CanceledError: qu,
  isCancel: Xu,
  CancelToken: Ju,
  VERSION: Zu,
  all: _u,
  Cancel: $u,
  isAxiosError: em,
  spread: tm,
  toFormData: rm,
  AxiosHeaders: am,
  HttpStatusCode: nm,
  formToJSON: sm,
  getAdapter: im,
  mergeConfig: om
} = Me, ha = "bayun-org-settings-updated";
function Ls() {
  window.dispatchEvent(new Event(ha));
}
function Ml(a) {
  for (var t = a + "=", r = document.cookie.split(";"), s = 0; s < r.length; s++) {
    for (var n = r[s]; n.charAt(0) == " "; ) n = n.substring(1, n.length);
    if (n.indexOf(t) == 0) return n.substring(t.length, n.length);
  }
  return null;
}
function Pl(a) {
  return Ml(a);
}
const Zt = /* @__PURE__ */ new Map(), fa = {
  get(a, t) {
    var r;
    return (r = Zt.get(a)) == null ? void 0 : r.get(t);
  },
  set(a, t, r) {
    let s = Zt.get(a);
    s || (s = /* @__PURE__ */ new Map(), Zt.set(a, s)), s.set(t, r);
  },
  /** Drops everything held for a session. */
  clearSession(a) {
    Zt.delete(a);
  },
  /** Drops everything, for every session. */
  clear() {
    Zt.clear();
  }
}, Gs = po(null), In = /* @__PURE__ */ new WeakSet();
function Sl(a) {
  typeof a.on != "function" || In.has(a) || (In.add(a), a.on("ended", () => fa.clearSession(a.id)));
}
function jl({
  session: a,
  children: t
}) {
  if (!a || typeof a.id != "string")
    throw new Error(
      "Bayun admin pages need a session: pass the signed-in BayunSession as the `session` prop."
    );
  return Sl(a), yo(Gs.Provider, { value: a }, t);
}
function Ce() {
  const a = go(Gs);
  if (!a)
    throw new Error("Bayun admin pages must be rendered with a session.");
  return a;
}
function ce() {
  var t;
  const a = (t = se()) == null ? void 0 : t.getBaseURL;
  return typeof a == "function" ? a() || "" : Pl("baseURL") || "";
}
function Nl(a) {
  var t, r;
  try {
    return ((r = (t = se()) == null ? void 0 : t.isRefreshableAuthError) == null ? void 0 : r.call(t, a)) ?? !1;
  } catch {
    return !1;
  }
}
function Fs(a) {
  var t, r;
  try {
    return ((r = (t = se()) == null ? void 0 : t.isReauthenticationNeeded) == null ? void 0 : r.call(t, a)) ?? !1;
  } catch {
    return !1;
  }
}
function ba(a) {
  var t, r;
  try {
    (r = (t = se()) == null ? void 0 : t.reportReauthenticationNeeded) == null || r.call(t, a);
  } catch (s) {
    console.warn("Could not report the expired session", s);
  }
}
function At(a, t) {
  return Fs(a) ? (ba(t), !0) : !1;
}
function Il(a, t) {
  const r = se();
  if (!(!t || !(r != null && r.recordAccountKeyFromHeaders)))
    try {
      r.recordAccountKeyFromHeaders(a, t);
    } catch (s) {
      console.warn("Failed to record the account key:", s);
    }
}
function Tl(a) {
  const t = se();
  if (!(t != null && t.getAccountKey) || !(t != null && t.ACCOUNT_KEY_HEADER))
    return null;
  try {
    const r = t.getAccountKey(a);
    return r ? { [t.ACCOUNT_KEY_HEADER]: r } : null;
  } catch (r) {
    return console.warn("Failed to read the account key:", r), null;
  }
}
function kl(a) {
  try {
    return `${new URL(a).origin}/lms/auth/refreshToken`;
  } catch {
    return `${ce()}lms/auth/refreshToken`;
  }
}
const Aa = 12e3, wa = 2e4;
function va(a, t, r) {
  return new Promise((s, n) => {
    const i = setTimeout(() => n(new Error(r)), t);
    a.then(
      (o) => {
        clearTimeout(i), s(o);
      },
      (o) => {
        clearTimeout(i), n(o);
      }
    );
  });
}
async function Kl(a, t) {
  var r;
  try {
    await va(
      a.post(t),
      Aa,
      "Token refresh timeout"
    );
  } catch (s) {
    const n = (r = s == null ? void 0 : s.response) == null ? void 0 : r.status;
    if (n === 405 || n === 404 || n === 501) {
      await va(
        a.get(t),
        Aa,
        "Token refresh timeout"
      );
      return;
    }
    throw s;
  }
}
function Cl(a, t) {
  let r = !1, s = [];
  const n = (i, o = null) => {
    s.forEach((c) => {
      i ? c.reject(i) : c.resolve(o);
    }), s = [];
  };
  a.defaults.timeout || (a.defaults.timeout = wa), a.interceptors.request.use(
    async (i) => {
      i.withCredentials = !0, i.timeout == null && (i.timeout = wa);
      const o = Tl(t);
      o && (i.headers = i.headers || {}, Object.assign(i.headers, o));
      const c = se();
      if (c)
        try {
          const l = await va(
            c.getFromStorage(t, P.APP_ID),
            5e3,
            "application_id storage timeout"
          );
          l && (i.headers = i.headers || {}, i.headers.application_id = l);
        } catch (l) {
          console.warn("Failed to get application_id from storage:", l);
        }
      return i;
    },
    (i) => Promise.reject(i)
  ), a.interceptors.response.use(
    (i) => {
      var l, u, m;
      const o = ((l = i == null ? void 0 : i.config) == null ? void 0 : l.url) ?? "", c = (u = i == null ? void 0 : i.headers) == null ? void 0 : u["x-settings-update"];
      if (Il(t, i == null ? void 0 : i.headers), (c === !0 || c === "true") && !o.includes("/refreshOrgSettings")) {
        const g = se(), w = ce();
        g != null && g.checkAndRefreshOrgSettings && w && g.checkAndRefreshOrgSettings(
          t,
          a,
          w + "lms/refreshOrgSettings"
        ).then(() => {
          Ls();
        });
      }
      if (!o.includes("/memberLockBox")) {
        const g = se();
        g != null && g.refreshMemberStatusIfChanged && g.refreshMemberStatusIfChanged(
          t,
          (m = g.readMemberStatusHeader) == null ? void 0 : m.call(g, i == null ? void 0 : i.headers)
        );
      }
      return i;
    },
    async (i) => {
      const o = i.config;
      if (Nl(i) && !(o != null && o._retry) && !o.url.includes("/auth/refreshToken")) {
        if (r)
          return new Promise((c, l) => {
            const u = { resolve: c, reject: l };
            s.push(u), setTimeout(() => {
              const m = s.indexOf(u);
              m >= 0 && (s.splice(m, 1), l(
                new Error(
                  "Queued request timed out waiting for token refresh"
                )
              ));
            }, Aa + 2e3);
          }).then(() => (o._retry = !1, a(o))).catch((c) => Promise.reject(c));
        o._retry = !0, r = !0;
        try {
          return await Kl(a, kl(o.url)), n(null, !0), o._retry = !1, a(o);
        } catch (c) {
          return console.error("❌ Token refresh failed:", c), n(c, null), ba(t), Promise.reject(c);
        } finally {
          r = !1;
        }
      }
      return Fs(i) && ba(t), Promise.reject(i);
    }
  );
}
const Tn = /* @__PURE__ */ new Map();
function ue(a) {
  if (typeof a != "string" || !a)
    throw new Error("A Bayun admin request needs the id of the session it is made for.");
  let t = Tn.get(a);
  return t || (t = Me.create(), t.defaults.adapter = (r) => Me.getAdapter(Me.defaults.adapter)(r), Cl(t, a), Tn.set(a, t)), t;
}
function Rl() {
  return typeof window > "u" ? null : (window.__bayunCallbacks || (window.__bayunCallbacks = {}), window.__bayunCallbacks);
}
function Dl(a) {
  const t = window.BayunStorageBridge;
  if (!(t != null && t.lmsRequest))
    return Promise.reject(new Error("BayunStorageBridge.lmsRequest not available"));
  const r = Rl();
  if (!r)
    return Promise.reject(new Error("window unavailable for native LMS request"));
  const s = "lms_" + Date.now() + "_" + Math.random().toString(36).slice(2, 11), n = a.timeout ?? wa;
  return new Promise((i, o) => {
    const c = window.setTimeout(() => {
      r[s] && (delete r[s], o(new Error("Native LMS request timeout")));
    }, n);
    r[s] = {
      resolve: (g) => {
        clearTimeout(c), delete r[s];
        try {
          const w = typeof g == "string" ? JSON.parse(g) : g, y = Number((w == null ? void 0 : w.status) ?? 0);
          let p = (w == null ? void 0 : w.body) ?? "";
          if (typeof p == "string" && p.length > 0)
            try {
              p = JSON.parse(p);
            } catch {
            }
          const A = {
            data: p,
            status: y,
            statusText: y >= 200 && y < 300 ? "OK" : "Error",
            headers: {},
            config: a,
            request: {}
          };
          if (!(typeof a.validateStatus == "function" ? a.validateStatus : (h) => h >= 200 && h < 300)(y)) {
            const h = new Error(`Request failed with status code ${y}`);
            h.response = A, h.config = a, h.isAxiosError = !0, h.name = "AxiosError", o(h);
            return;
          }
          i(A);
        } catch (w) {
          o(w);
        }
      },
      reject: (g) => {
        clearTimeout(c), delete r[s], o(g instanceof Error ? g : new Error(String(g)));
      }
    };
    const l = a.data == null ? "" : typeof a.data == "string" ? a.data : JSON.stringify(a.data), u = JSON.stringify(a.headers || {}), m = typeof Me.getUri == "function" ? Me.getUri(a) : String(a.url || "");
    t.lmsRequest(
      (a.method || "get").toUpperCase(),
      m,
      l,
      u,
      s
    );
  });
}
function Ol() {
  var t;
  if (typeof window > "u" || !((t = window.BayunStorageBridge) != null && t.lmsRequest) || Me.defaults.__bayunNativeLmsAdapterInstalled)
    return;
  const a = Me.defaults.adapter || Me.getAdapter(["xhr", "http", "fetch"]);
  Me.defaults.adapter = async (r) => String(r.url || "").includes("/lms/") ? Dl(r) : a(r), Me.defaults.__bayunNativeLmsAdapterInstalled = !0;
}
Ol();
class Us {
  /**
   * Fetch notification list with pending approval counts
   */
  static async getNotificationList(t) {
    try {
      return (await ue(t).get(
        ce() + "lms/admin/notificationList"
      )).data;
    } catch (r) {
      throw r;
    }
  }
  /**
   * Fetch approval history list
   */
  static async getApprovalHistoryList(t) {
    try {
      return (await ue(t).get(
        ce() + "lms/admin/approvalHistoryList"
      )).data;
    } catch (r) {
      throw r;
    }
  }
}
function Ys(a, t) {
  var r, s;
  if (!a)
    return null;
  try {
    return ((s = (r = se()) == null ? void 0 : r.getSessionItem) == null ? void 0 : s.call(r, a, t)) ?? null;
  } catch (n) {
    return console.warn("Could not read app storage:", n), null;
  }
}
function Hs(a, t, r) {
  var s, n;
  if (a)
    try {
      (n = (s = se()) == null ? void 0 : s.setSessionItem) == null || n.call(s, a, t, r);
    } catch (i) {
      console.warn("Could not write app storage:", i);
    }
}
const Qs = "snackbar_last_shown_timestamp", Bl = 600 * 1e3;
function Ll(a) {
  try {
    const t = Ys(a, Qs);
    if (!t)
      return !0;
    const r = parseInt(t, 10);
    return Date.now() - r >= Bl;
  } catch (t) {
    return console.warn("Error checking snackbar cooldown:", t), !0;
  }
}
function Gl(a) {
  try {
    Hs(a, Qs, Date.now().toString());
  } catch (t) {
    console.warn("Error recording snackbar shown timestamp:", t);
  }
}
async function Fl(a) {
  try {
    const t = await Us.getNotificationList(a), r = parseInt(
      t.pendingMemberApprovalCount || "0",
      10
    ), s = parseInt(
      t.orgApplicationApprovalCount || "0",
      10
    );
    if (!(r > 0 || s > 0))
      return null;
    if (Ll(a)) {
      Gl(a);
      let i = "";
      return r > 0 && s > 0 ? i = `You have ${r} pending member${r > 1 ? "s" : ""} and ${s} pending application${s > 1 ? "s" : ""}. Go to Members or Applications for more details` : r > 0 ? i = `You have ${r} pending member approval${r > 1 ? "s" : ""}. Go to Members for more details` : s > 0 && (i = `You have ${s} pending application approval${s > 1 ? "s" : ""}. Go to Applications for more details`), {
        hasPendingApprovals: !0,
        pendingMemberCount: r,
        pendingApplicationCount: s,
        message: i
      };
    }
    return null;
  } catch (t) {
    return console.error("Error fetching notification list:", t), null;
  }
}
function Fr(a = !0) {
  const t = Ce(), [r, s] = E(!1), [n, i] = E(""), [o, c] = E(null);
  return he(() => {
    a ? (async () => {
      const u = t.id, m = se(), g = await (m == null ? void 0 : m.getFromStorage(
        u,
        P.MEMBER_STATUS
      )), w = bt(g);
      c(w);
    })() : c({ memberStatus: "allowed" });
  }, [a]), he(() => {
    (async () => {
      var m;
      if (!o) return;
      if (a) {
        const g = (m = o.memberStatus) == null ? void 0 : m.toLowerCase();
        if (!(g === "admin" || g === "securityadmin"))
          return;
      }
      const u = await Fl(t.id);
      u != null && u.hasPendingApprovals && (i(u.message), s(!0));
    })();
  }, [o, a]), {
    snackbarOpen: r,
    snackbarMessage: n,
    setSnackbarOpen: s
  };
}
function tt({
  open: a,
  message: t,
  onClose: r,
  duration: s = 6e3,
  type: n = "info"
}) {
  if (he(() => {
    if (a) {
      const o = setTimeout(() => {
        r();
      }, s);
      return () => clearTimeout(o);
    }
  }, [a, s, r]), !a) return null;
  const i = () => {
    switch (n) {
      case "error":
        return "✕";
      case "success":
        return "✓";
      case "info":
      default:
        return "ℹ";
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: `snackbar snackbar-${n}`,
      role: "alert",
      "data-testid": "snackbar",
      "data-snackbar-type": n,
      children: /* @__PURE__ */ e.jsxs("div", { className: `snackbar-content snackbar-content-${n}`, children: [
        /* @__PURE__ */ e.jsx("span", { className: `snackbar-icon snackbar-icon-${n}`, children: i() }),
        /* @__PURE__ */ e.jsx("span", { className: "snackbar-message", "data-testid": "snackbar-message", children: t }),
        /* @__PURE__ */ e.jsx("button", { className: "snackbar-close", onClick: r, "aria-label": "Close", children: "×" })
      ] })
    }
  );
}
function Ve(a) {
  const t = "Loading...", r = (n) => /* @__PURE__ */ e.jsxs("div", { className: "loader", children: [
    /* @__PURE__ */ e.jsx("div", { className: "spinner" }),
    /* @__PURE__ */ e.jsx("p", { children: n ?? t })
  ] });
  return {
    getLoader: r,
    renderLoader: (n, i) => n ? r(i) : null
  };
}
function ot({
  heading: a,
  subtitle: t,
  actions: r
}) {
  return /* @__PURE__ */ e.jsx("div", { className: "page-header", children: /* @__PURE__ */ e.jsxs("div", { className: "page-header-content", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "page-header-text", children: [
      /* @__PURE__ */ e.jsx("h1", { className: "page-header-title", children: a }),
      t && /* @__PURE__ */ e.jsx("p", { className: "page-header-subtitle", children: t })
    ] }),
    r && /* @__PURE__ */ e.jsx("div", { className: "page-header-actions", children: r })
  ] }) });
}
async function Be(a, t) {
  const r = a.asRawKey(
    await a.getFromStorage(t, P.ORG_KEY)
  );
  if (!r)
    throw new Error("Org key not found or invalid");
  return r;
}
function Oa(a, t) {
  return typeof t == "string" ? t : a.encodeKey(t);
}
class ze {
  /**
   * Update first component rendering status for recovery popup display.
   */
  static async updateFirstComponentRendringStatus(t, r) {
    try {
      await ue(t).post(
        ce() + "lms/updateFirstComponentRendringStatus",
        { isfirstComponentRenderd: r }
      );
    } catch (s) {
      throw s;
    }
  }
  /**
   * Fetch list of members with optional search
   */
  static async fetchMembers(t, r, s) {
    try {
      const n = {
        memberAppId: r.memberAppId,
        lmsTransactionKey: r.lmsTransactionKey,
        searchParameter: r.searchParameter || "",
        memberStatus: r.memberStatus ?? null
      };
      return r.cursor != null && (n.cursor = r.cursor), r.limit != null && (n.limit = r.limit), (await ue(t).post(
        ce() + "lms/admin/memberListPage",
        n,
        {
          signal: s
        }
      )).data;
    } catch (n) {
      throw n;
    }
  }
  /**
   * Activate one or more members (batch activation)
   */
  static async activateMembers(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/activateMembers",
        r
      )).data;
    } catch (s) {
      throw console.error("Error activating members:", s), s;
    }
  }
  /**
   * Fetch auto-approve members in background.
   */
  static async fetchAutoApproveMembers(t) {
    var r;
    try {
      const n = (r = (await ue(t).get(
        ce() + "lms/admin/fetchAutoApproveMembers"
      )).data) == null ? void 0 : r.memberResponses;
      return Array.isArray(n) ? n : [];
    } catch (s) {
      throw s;
    }
  }
  /**
   * Release auto-approve members lock.
   */
  static async releaseAutoApproveMembersLock(t) {
    try {
      await ue(t).post(
        ce() + "lms/admin/releaseAutoApproveMembersLock",
        {}
      );
    } catch (r) {
      throw r;
    }
  }
  /**
   * Promote an member
   */
  static async promoteMember(t, r, s) {
    try {
      await ue(t).post(
        ce() + `lms/admin/promoteMember/${r}`,
        s
      );
    } catch (n) {
      throw n;
    }
  }
  /**
   * Deactivate an member
   */
  static async deactivateMember(t, r) {
    try {
      await ue(t).post(
        ce() + `lms/admin/deactivateMember/${r}`
      );
    } catch (s) {
      throw s;
    }
  }
  /**
   * Demote an admin
   */
  static async demoteAdmin(t, r) {
    try {
      await ue(t).post(
        ce() + `lms/admin/demoteAdmin/${r}`
      );
    } catch (s) {
      throw s;
    }
  }
  /**
   * Check whether a member can be deleted and if an ongoing transaction must be declined
   */
  static async checkDeleteEligibility(t, r) {
    try {
      return (await ue(t).get(
        ce() + `lms/admin/checkDeleteEligibility/${r}`
      )).data;
    } catch (s) {
      throw console.error("Error checking delete eligibility:", s), s;
    }
  }
  /**
   * Delete an member. When an ongoing transaction exists, pass decline fields
   * built the same way as declineTransaction.
   */
  static async deleteMember(t, r, s) {
    try {
      await ue(t).post(
        ce() + `lms/admin/deleteMember/${r}`,
        s ?? {}
      );
    } catch (n) {
      throw n;
    }
  }
  /**
   * Initiate promote admin transaction (API call only)
   */
  static async initiatePromoteAdmin(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/initiatePromoteAdmin",
        r
      )).data;
    } catch (s) {
      throw console.error("Error initiating promote admin transaction:", s), s;
    }
  }
  /**
   * Initiate demote security admin transaction (API call only)
   */
  static async initiateDemoteSecurityAdmin(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/initiateDemoteSecurityAdmin",
        r
      )).data;
    } catch (s) {
      throw console.error(
        "Error initiating demote security admin transaction:",
        s
      ), s;
    }
  }
  /**
   * Check whether a user account exists and is eligible for assisted recovery
   */
  static async checkUserRecoveryEligibility(t, r) {
    var s;
    try {
      return (await ue(t).post(
        ce() + "lms/admin/checkUserRecoveryEligibility",
        { email: r.trim() }
      )).data;
    } catch (n) {
      if (console.error("Error checking user recovery eligibility:", n), Me.isAxiosError(n)) {
        const i = (s = n.response) == null ? void 0 : s.data, o = (i == null ? void 0 : i.message) ?? (i == null ? void 0 : i.errorMessage);
        throw new Error(
          o || n.message || "Could not verify eligibility. Please try again."
        );
      }
      throw n;
    }
  }
  /**
   * Get member public key
   * @param orgName - Org name
   * @param orgMemberId - Org member ID
   * @returns Promise<MemberPublicKeyResponse> - Member public key and related information
   */
  static async getMemberPublicKey(t, r, s) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/memberPublicKey",
        {
          orgName: r,
          orgMemberId: s
        }
      )).data;
    } catch (n) {
      throw console.error("Error fetching member public key:", n), n;
    }
  }
  /**
   * Promote admin to security admin (API call)
   * @param request - Promote admin request with all required fields
   * @returns Promise<void> - Void response indicating success or failure
   */
  static async callPromoteAdminAPI(t, r) {
    try {
      await ue(t).post(
        ce() + "lms/admin/promoteAdmin",
        r
      );
    } catch (s) {
      throw console.error("Error promoting admin:", s), s;
    }
  }
  /**
   * Demote security admin to admin (API call)
   * @param request - Demote security admin request with all required fields
   * @returns Promise<void> - Void response indicating success or failure
   */
  static async callDemoteSecurityAdminAPI(t, r) {
    try {
      await ue(t).post(
        ce() + "lms/admin/demoteSecurityAdmin",
        r
      );
    } catch (s) {
      throw console.error("Error demoting security admin:", s), s;
    }
  }
}
const Ul = /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
  /* @__PURE__ */ e.jsx("strong", { children: "Security Admin:" }),
  " User is active and also has security administrative privileges.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "Admin:" }),
  " User is active and also has administrative privileges.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "Approved:" }),
  " User is active and approved by admin.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "Auto Approved:" }),
  " User is active and has been approved automatically by the system, but with certain restrictions, and can only perform individual tasks.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "Registered:" }),
  " User is registered but not yet approved by an admin to become active.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "Deactivated:" }),
  " User has been deactivated by an admin.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "Authorization Pending:" }),
  " Member authorization is pending, it is typically done by the application server."
] }), Yl = /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
  /* @__PURE__ */ e.jsx("p", { children: "Note that this setting is applicable only for the agentic members whose account was created with an application specific passcode at the time of registration. Each agentic member account can be standalone, where only the default setting is applicable; or be linked to a user account (associated with the user’s email), where the setting configured by the user applies. So even though this setting is configured at the user account level, it does not apply to user members themselves (where security questions for login are tied to the user account, and not specific to each app)." }),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "1FA with PC: Single Factor Authorization With App-specific Passcode" }),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  "With this setting enabled, the agentic member is required to validate only the application specific passcode for logging-in.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  "This is the default setting, as it makes the login behavior consistent for an agentic member irrespective of whether the account is linked to a user (associated with the user's email) or not. This setting can only be changed after explicitly linking, or transferring the lockbox of, the agentic-member account (associated with orgName, and memberId) to a user account, so that the Security Questions associated with the user account can take effect. The login behavior for the app-specific agentic-member account can then be controlled via these user-configured settings. Note that after a standalone agentic-member account with app-specific passcode is linked (or its lockbox transferred) to a user account, the subsequent login behavior of that app can change for the agentic-member depending on the MFA settings configured by the corresponding user and shown here.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "1FA with SQ: Single Factor Authorization With User Security Questions (or Passphrase)" }),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  "With this setting enabled, the agentic member is required to validate only Security Questions/Answers (or optionally Passphrase if set) while logging-in from a new device. Because SQs are tied to a User, it applies only for agentic members linked to a user account.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  "Even though the agentic member account, linked to the user account, has an application specific passcode of its own, it is not required to be entered at the time of login. This makes the login behavior for a user consistent across all the linked member accounts and applications, irrespective of the app-specific passcodes associated with any linked agentic-members.",
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("strong", { children: "2FA: Two Factor Authorization" }),
  /* @__PURE__ */ e.jsx("br", {}),
  /* @__PURE__ */ e.jsx("br", {}),
  "Two Factor Authorization adds an extra layer of security for all the agentic member accounts linked to a user account that have an Application Passcode of their own. When 2FA is enabled, login to any of the agentic member accounts will require not only validation of the app-specific passcode, but also an additional authorization with User Security Questions (or Passphrase if set)."
] }), Pt = (a, t, r, s) => {
  a((n) => {
    if (!n) return n;
    const i = n.memberResponses.map(
      (o) => o.id === t ? { ...o, memberStatus: r } : o
    );
    return {
      ...n,
      memberResponses: s ? i.filter(s) : i
    };
  });
}, ra = (a, t, r) => {
  a((s) => s && {
    ...s,
    memberResponses: s.memberResponses.map(
      (n) => n.id === t ? { ...n, publicKey: r } : n
    )
  });
}, Vs = (a, t, r) => {
  a((s) => s && {
    ...s,
    onGoingSecurityAdminTransaction: t,
    targetOrgMemberId: r
  });
}, zs = (a, t) => {
  a((r) => r && {
    ...r,
    securityAdminCount: t
  });
}, Ws = (a, t) => {
  a((r) => r && {
    ...r,
    minimumApprovalCount: t
  });
};
async function ye(a) {
  const t = se();
  if (!t)
    throw new Error("Signing curve is required.");
  const r = await t.getFromStorage(
    a,
    P.ECC_SIGNING_CURVE
  );
  if (!r)
    throw new Error("Signing curve is required.");
  return r;
}
async function we(a) {
  const t = se();
  if (!t)
    throw new Error("Encryption curve is required.");
  const r = await t.getFromStorage(
    a,
    P.ECC_CURVE
  );
  if (!r)
    throw new Error("Encryption curve is required.");
  return r;
}
async function Ba(a, t, r) {
  const s = se();
  if (!s)
    throw new Error("Bayun internal not available");
  const n = await s.getFromStorage(a, t);
  if (!n)
    throw new Error(`${r} is required`);
  return n;
}
async function Re(a) {
  return Ba(
    a,
    P.ADMIN_SIGNING_PRIVATE_KEY,
    "Admin signing private key"
  );
}
async function St(a) {
  return Ba(
    a,
    P.MEMBER_SIGNING_PRIVATE_KEY,
    "Member signing private key"
  );
}
async function qs(a) {
  return Ba(
    a,
    P.USER_SIGNING_PRIVATE_KEY,
    "User signing private key"
  );
}
class Xe {
  static getContextForTransactionStatus(t) {
    return So + at + t;
  }
  static getContextForTransactionLabel(t) {
    return jo + at + t;
  }
  /**
   * Returns the metadata tag for user-scoped signatures.
   *
   * User data is always signed with the user signing key, so the tag is always the signing
   * tag. Returning the encryption-key tag would make the verifier resolve the encryption
   * public key and fail.
   */
  static getUserSigningVerificationKeyTag(t, r) {
    if (!t)
      throw new Error("User signing private key is required");
    return r.userSigningPublicKeyTag;
  }
  static getContextForTransactionEncryptionKeyKek(t, r) {
    return No + at + t + r;
  }
  static getContextForAdminTemporaryPassphraseKek(t, r) {
    return Io + at + t + r;
  }
  static getContextForTransferredMemberPrivateKeyKek(t) {
    return To + at + t;
  }
  static getContextForTransferredMemberSigningPrivateKeyKek(t) {
    return ko + at + t;
  }
  static getContextForTrustedMemberPublicKey(t, r) {
    return Ro + at + t + r;
  }
  static getContextForMemberPrivateKeyInnerKek(t, r, s) {
    return Ko + at + t + r + s;
  }
  static getContextForMemberPrivateKeyOuterKek(t) {
    return Co + at + t;
  }
  /**
   * Context for the member signing key's counter-signature over a member app public key.
   *
   * The previous signature is always joined with CONTEXT_SEPARATOR. Undelimited concatenation is
   * ambiguous, and more importantly the LMS rebuilds this exact string in
   * SignatureUtil.getContextForMemberAppPublicKey and matches the layer on tag AND context, so a
   * missing separator means no layer qualifies and verification fails with SIGNATURE_NOT_FOUND.
   * The SDK's getMemberAppPublicKeyContextLayer2 must produce the identical string.
   */
  static getContextForMemberAppPublicKeyLayer2(t, r, s, n) {
    const i = ss + at + t + r + s;
    return n ? i + at + n : i;
  }
  static getContextForUserKeyKek(t) {
    return "userKeyKek" + at + t;
  }
}
const Hl = [
  "memberApproval",
  "appApproval",
  "lockboxExpiry",
  "statsSyncTime",
  "encryptionStatus",
  "encryptionPolicy",
  "encryptionMode",
  "keyGenerationPolicy",
  "keyValidationPolicy",
  "minimumApprovalCount"
];
class Ea {
  /**
   * Fetch org settings for a specific org
   */
  static async fetchOrgSettings(t, r) {
    try {
      return (await ue(t).get(
        ce() + "lms/admin/orgSettings",
        {
          params: {
            lmsTransactionKey: r
          }
        }
      )).data;
    } catch (s) {
      throw s;
    }
  }
  /**
   * Update org settings
   */
  static async updateOrgSettings(t, r) {
    try {
      const s = {
        orgName: r.orgName,
        signedSettings: r.signedSettings,
        settingLastUpdatedAt: r.settingLastUpdatedAt
      };
      for (const n of Hl)
        r[n] !== void 0 && (s[n] = r[n]);
      await ue(t).post(
        ce() + "lms/admin/orgSettings",
        s
      );
    } catch (s) {
      throw s;
    }
  }
}
const lt = {
  AUTO: "Auto-Approve",
  EXPLICIT: "Explicit-Approve"
}, Ql = {
  AUTO: lt.AUTO,
  auto: lt.AUTO,
  "Auto-Approve": lt.AUTO,
  EXPLICIT: lt.EXPLICIT,
  explicit: lt.EXPLICIT,
  "Explicit-Approve": lt.EXPLICIT
};
function kr(a, t = lt.EXPLICIT) {
  const r = (a ?? "").trim();
  return r ? Ql[r] ?? t : t;
}
function kn() {
  return [
    { label: lt.AUTO, value: lt.AUTO },
    { label: lt.EXPLICIT, value: lt.EXPLICIT }
  ];
}
function Vl(a) {
  if (!a)
    return !1;
  const t = a.split("$");
  return t.length === 3 && t.every((r) => r.length > 0);
}
async function aa(a, t, r, s) {
  const n = t ?? "";
  return Vl(n) ? a.aeadDecryptWithAssociatedData(n, r, s) : n;
}
async function Xs(a, t) {
  const r = se();
  if (!a || !r)
    throw new Error("Session ID or internal not found");
  const s = await Be(r, a), n = await r.getFromStorage(
    a,
    P.ORG_NAME
  );
  if (!n)
    throw new Error("Org name not found");
  const i = await r.getFromStorage(
    a,
    P.ADMIN_PUBLIC_KEY
  );
  if (!i)
    throw new Error("Admin public key not found");
  const o = await r.aeadDecryptWithAssociatedData(
    t.minimumApprovalCount,
    n,
    s
  ), c = await r.aeadDecryptWithAssociatedData(
    t.lockboxExpiry,
    n,
    s
  ), l = await r.aeadDecryptWithAssociatedData(
    t.statsSyncTime,
    n,
    s
  ), u = await r.aeadDecryptWithAssociatedData(
    t.encryptionStatus,
    n,
    s
  ), m = await r.aeadDecryptWithAssociatedData(
    t.encryptionPolicy,
    n,
    s
  ), g = await r.aeadDecryptWithAssociatedData(
    t.encryptionMode,
    n,
    s
  ), w = await r.aeadDecryptWithAssociatedData(
    t.keyGenerationPolicy,
    n,
    s
  ), y = await aa(
    r,
    t.memberApproval,
    n,
    s
  ), p = await aa(
    r,
    t.appApproval,
    n,
    s
  ), A = kr(
    y || t.memberApproval
  ), f = kr(
    p || t.appApproval
  ), h = await aa(
    r,
    t.keyValidationPolicy,
    n,
    s
  );
  return t.signedSettings && t.orgSettingsLastUpdatedAt != null && await r.verifyAndPersistOrgSettingsFromLastUpdatedAt(
    t.signedSettings,
    t.orgSettingsLastUpdatedAt,
    a,
    i,
    n,
    {
      keyValidationPolicy: t.keyValidationPolicy,
      memberApproval: t.memberApproval,
      appApproval: t.appApproval
    }
  ), {
    ...t,
    minimumApprovalCount: o,
    lockboxExpiry: c,
    statsSyncTime: l,
    encryptionStatus: u,
    encryptionPolicy: m,
    encryptionMode: g,
    keyGenerationPolicy: w,
    memberApproval: A,
    appApproval: f,
    keyValidationPolicy: h
  };
}
const zl = {
  minimumApprovalCount: "minimumApprovalCountLastUpdatedAt",
  memberApproval: "memberApprovalLastUpdatedAt",
  userApproval: "memberApprovalLastUpdatedAt",
  appApproval: "appApprovalLastUpdatedAt",
  keyValidationPolicy: "keyValidationPolicyLastUpdatedAt",
  encryptionPolicy: "encryptionPolicyLastUpdatedAt",
  keyGenerationPolicy: "keyGenerationPolicyLastUpdatedAt",
  lockboxExpiry: "lockboxExpiryLastUpdatedAt",
  statsSyncTime: "statsSyncTimeLastUpdatedAt",
  encryptionStatus: "encryptionStatusLastUpdatedAt",
  encryptionMode: "encryptionModeLastUpdatedAt"
};
async function Js(a, t, r, s) {
  var o;
  const n = a.getSettingLastUpdatedAtStorageKey(r), i = await a.getFromStorage(t, n);
  return (o = a.isOrgSettingsLastUpdatedAtObject) != null && o.call(a, i) ? { ...i } : s ? { ...s } : a.createInitialOrgSettingsLastUpdatedAt();
}
function Zs(a, t) {
  var r;
  return ((r = a.getMaxOrgSettingsLastUpdatedAt) == null ? void 0 : r.call(a, t)) ?? Date.now();
}
function _s(a, t, r = Date.now()) {
  const s = { ...a };
  for (const n of t) {
    const i = zl[n];
    i && (s[i] = r);
  }
  return s;
}
async function xa(a, t, r, s) {
  const n = await t.getFromStorage(
    a,
    P.ORG_NAME
  ), i = await Be(t, a);
  if (!n)
    throw new Error("Org name or org key not found");
  const o = await t.generateHMacHash(
    i,
    "lms" + n
  ), c = await Ea.fetchOrgSettings(
    a,
    o
  ), l = await Xs(a, c), u = await Js(
    t,
    a,
    n,
    l.orgSettingsLastUpdatedAt
  ), m = _s(
    u,
    ["minimumApprovalCount"]
  ), { signedSettings: g } = await t.signOrgSettingsFromLastUpdatedAt(
    m,
    r,
    a,
    n,
    {
      keyValidationPolicy: l.keyValidationPolicy,
      memberApproval: l.memberApproval,
      appApproval: l.appApproval
    }
  );
  return await t.saveInStorage(
    a,
    t.getSettingLastUpdatedAtStorageKey(n),
    m
  ), {
    signedSettings: g,
    settingLastUpdatedAt: Zs(
      t,
      m
    )
  };
}
class yt {
  /**
   * Prepare and initiate promote admin transaction
   * Handles all encryption, data preparation, and API call
   */
  static async prepareAndInitiatePromoteAdmin(t, r, s, n, i) {
    const o = ce();
    if (!o)
      throw new Error("Base URL not found in cookies");
    const c = await r.generateAesKey(), { transactionId: l } = await Ae.initiateTransaction(t), u = await r.getFromStorage(
      t,
      P.ORG_NAME
    );
    if (!u)
      throw new Error("Org name not found");
    const m = await _e(
      t,
      u,
      r
    );
    if (await r.retrieveAndverifyLastSignature(
      t,
      s,
      { tag: r.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
    ))
      s = s.split(Pe)[0];
    else
      throw new Error("Target member ID signature verification failed");
    const g = await r.getFromStorage(
      t,
      P.MEMBER_PRIVATE_KEY
    );
    if (!g)
      throw new Error("Member private key not found");
    const w = await rt(
      t,
      o,
      g,
      null,
      c,
      r
    ), y = await Oe.getAdminPrivateKey(t), p = await Re(t), A = await Be(r, t), f = await r.generateHMacHash(
      A,
      "lms" + u
    ), h = await r.aeadEncryptWithAssociatedData(
      Z.IN_PROGRESS,
      "lms" + u,
      f
    ), x = await r.aeadEncryptWithAssociatedData(
      be.PROMOTE_ADMIN,
      "lms" + u,
      f
    ), M = await r.getFromStorage(
      t,
      P.ORG_MEMBER_ID
    ), S = await r.context.getTransactionIdContext(
      l,
      Z.IN_PROGRESS,
      be.PROMOTE_ADMIN,
      u,
      M
    );
    let K = await r.signData(
      l,
      p,
      S,
      await ye(t)
    );
    K = await r.appendSignatureAndMetadata(
      l,
      K,
      r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      S
    );
    const R = await Ae.getMinimumApprovalCount(t), j = await r.aeadDecryptWithAssociatedData(
      R.minimumApprovalCount,
      u,
      A
    );
    if (!j)
      throw new Error("Failed to decrypt current minimum approval count");
    const L = await r.getFromStorage(
      t,
      P.ADMIN_PUBLIC_KEY
    );
    if (!L)
      throw new Error("Admin public key not found");
    const I = await we(t), G = await r.encryptAsymmetric(
      j,
      L,
      u,
      I
    ), W = await r.encryptAsymmetric(
      n,
      L,
      u,
      I
    );
    if (!G || !W)
      throw new Error("Failed to encrypt minimum approval count values");
    const U = {
      transactionEncryptionKeyRequestList: await wt(
        t,
        c,
        m,
        y,
        g,
        u,
        r
      ),
      backdoorPrivateKeyPart: w.backdoorPrivateKeyPart || "",
      backdoorSigningPrivateKeyPart: w.backdoorSigningPrivateKeyPart || "",
      targetMemberId: s,
      authPasscodeHash: "",
      memberAppId: i,
      minimumApprovalCount: G.encryptedText,
      minimumApprovalCount_kek: G.keyEncryptionKey,
      newMinimumApprovalCount: W.encryptedText,
      newMinimumApprovalCount_kek: W.keyEncryptionKey,
      lmsTransactionKey: f,
      transactionStatus: h,
      transactionLabel: x,
      transactionId: l,
      signedTransactionId: K
    }, X = await ze.initiatePromoteAdmin(
      t,
      U
    );
    return await yt.finalizeInitiatePromoteAdmin(
      t,
      X,
      g,
      y,
      u,
      o,
      r,
      l,
      K
    ), X;
  }
  /**
   * Finalize initiate promote admin transaction
   * Handles business logic for finalizing promotion transaction
   */
  static async finalizeInitiatePromoteAdmin(t, r, s, n, i, o, c, l, u) {
    const m = await we(t), g = await c.decryptAsymmetric(
      r.minimumApprovalCount,
      n,
      r.minimumApprovalCount_kek,
      i,
      m
    ), w = await c.decryptAsymmetric(
      r.newMinimumApprovalCount,
      n,
      r.newMinimumApprovalCount_kek,
      i,
      m
    );
    if (g == 1) {
      const y = await c.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), p = await tr(
        t,
        s,
        y,
        c
      ), A = await Be(c, t);
      await yt.promoteAdmin(
        t,
        r.targetOrgMemberId,
        p.backdoorPrivateKeyPart,
        p.backdoorSigningPrivateKeyPart || "",
        r.transactionId,
        w,
        g,
        A,
        n,
        s,
        c,
        u
      );
    }
  }
  /**
   * Promote admin to security admin
   * Handles promotion with encryption, signature verification, and key splitting
   */
  static async promoteAdmin(t, r, s, n, i, o, c, l, u, m, g, w) {
    const y = String(c) !== String(o), p = await g.getFromStorage(
      t,
      P.ORG_NAME
    ), A = await Re(t);
    if (!n)
      throw new Error("Backdoor signing private key is required");
    const f = typeof l == "string" ? g.asRawKey(l) : l;
    if (!f)
      throw new Error("Org key not found or invalid");
    const h = await ze.getMemberPublicKey(
      t,
      p,
      r
    );
    await g.verifyMemberPublicKey(
      t,
      h.publicKey,
      null,
      h.trustedMemberPublicKeySignature,
      p,
      r,
      null,
      null,
      null
      // null,
    );
    const x = await g.signDataAndAppendSignatureWithMetadata(
      h.publicKey,
      n,
      await g.context.getMemberPublicKeyContext(
        p,
        r
      ),
      g.signingPublicKeyTags.BACKDOOR_SIGNING_PUBLIC_KEY_TAG,
      await ye(t),
      t
    ), M = await g.signDataAndAppendSignatureWithMetadata(
      h.archivedPublicKey,
      n,
      await g.context.getMemberPublicKeyContext(
        p,
        r
      ),
      g.signingPublicKeyTags.BACKDOOR_SIGNING_PUBLIC_KEY_TAG,
      await ye(t),
      t
    ), S = await _e(
      t,
      p,
      g
    );
    S.push({
      memberId: "",
      orgMemberId: r,
      memberPublicKey: h.publicKey.split(Pe)[0],
      trustedMemberPublicKeySignature: h.trustedMemberPublicKeySignature
    });
    const K = await Pa(
      t,
      S,
      s,
      n,
      u,
      m,
      p,
      parseInt(o),
      g
    ), R = await g.generateHMacHash(
      f,
      "lms" + p
    ), j = await g.aeadEncryptWithAssociatedData(
      Z.COMPLETED.toString(),
      "lms" + p,
      R
    ), L = await g.getFromStorage(
      t,
      P.ORG_MEMBER_ID
    ), I = await g.signData(
      i,
      A,
      await g.context.getTransactionIdContext(
        i,
        Z.COMPLETED,
        be.PROMOTE_ADMIN,
        p,
        L
      ),
      await ye(t)
    );
    w = await g.appendSignatureAndMetadata(
      w,
      I,
      g.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      await g.context.getTransactionIdContext(
        i,
        Z.COMPLETED,
        be.PROMOTE_ADMIN,
        p,
        L
      )
    );
    const G = await g.aeadEncryptWithAssociatedData(
      String(o),
      p,
      f
    ), W = await g.getFromStorage(
      t,
      P.MEMBER_ID
    ), { signedSettings: z, settingLastUpdatedAt: U } = await xa(
      t,
      g,
      A
    );
    await ze.callPromoteAdminAPI(t, {
      backdoorPrivateKeyPartsRequest: K,
      transactionId: i,
      lmsTransactionKey: R,
      transactionStatus: j,
      newMinimumApprovalCount: G,
      // The server-readable mirror of the threshold. Nothing signed covers it, so the server takes
      // it on trust: server-side approval counting is advisory, and the Shamir threshold on the
      // backdoor key parts is the real control.
      newMinimumApprovalCountPlain: Number(o),
      minimumApprovalCountChanged: y,
      signingMemberId: W,
      signedMemberPublicKey: x,
      archivedMemberPublicKey: M,
      signedTransactionId: w,
      signedSettings: z,
      settingLastUpdatedAt: U
    });
  }
  /**
   * Prepare and initiate demote security admin transaction
   * Handles all encryption, data preparation, and API call
   */
  static async prepareAndInitiateDemoteSecurityAdmin(t, r, s, n, i) {
    const o = ce();
    if (!o)
      throw new Error("Base URL not found in cookies");
    const c = await r.generateAesKey(), l = await r.getFromStorage(
      t,
      P.ORG_NAME
    );
    if (!l)
      throw new Error("Org name not found");
    const u = await _e(
      t,
      l,
      r
    );
    if (await r.retrieveAndverifyLastSignature(
      t,
      s,
      { tag: r.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
    ))
      s = s.split(Pe)[0];
    else
      throw new Error("Target member ID signature verification failed");
    const m = await r.getFromStorage(
      t,
      P.MEMBER_PRIVATE_KEY
    );
    if (!m)
      throw new Error("Member private key not found");
    const g = await rt(
      t,
      o,
      m,
      null,
      c,
      r
    ), w = await Oe.getAdminPrivateKey(t), y = await Re(t), p = await Be(r, t), A = await r.generateHMacHash(
      p,
      "lms" + l
    ), f = await r.aeadEncryptWithAssociatedData(
      Z.IN_PROGRESS,
      "lms" + l,
      A
    ), h = await r.aeadEncryptWithAssociatedData(
      be.DEMOTE_SECURITY_ADMIN,
      "lms" + l,
      A
    ), { transactionId: x } = await Ae.initiateTransaction(t), M = await r.getFromStorage(
      t,
      P.ORG_MEMBER_ID
    ), S = await r.context.getTransactionIdContext(
      x,
      Z.IN_PROGRESS,
      be.DEMOTE_SECURITY_ADMIN,
      l,
      M
    );
    let K = await r.signData(
      x,
      y,
      S,
      await ye(t)
    );
    K = await r.appendSignatureAndMetadata(
      x,
      K,
      r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      S
    );
    const R = await Ae.getMinimumApprovalCount(t), j = await r.aeadDecryptWithAssociatedData(
      R.minimumApprovalCount,
      l,
      p
    );
    if (!j)
      throw new Error("Failed to decrypt current minimum approval count");
    const L = await r.getFromStorage(
      t,
      P.ADMIN_PUBLIC_KEY
    );
    if (!L)
      throw new Error("Admin public key not found");
    const I = await we(t), G = await r.encryptAsymmetric(
      j,
      L,
      l,
      I
    ), W = await r.encryptAsymmetric(
      n,
      L,
      l,
      I
    );
    if (!G || !W)
      throw new Error("Failed to encrypt minimum approval count values");
    const U = {
      transactionEncryptionKeyRequestList: await wt(
        t,
        c,
        u,
        w,
        m,
        l,
        r
      ),
      backdoorPrivateKeyPart: g.backdoorPrivateKeyPart || "",
      backdoorSigningPrivateKeyPart: g.backdoorSigningPrivateKeyPart || "",
      targetMemberId: s,
      authPasscodeHash: "",
      memberAppId: i,
      minimumApprovalCount: G.encryptedText,
      minimumApprovalCount_kek: G.keyEncryptionKey,
      newMinimumApprovalCount: W.encryptedText,
      newMinimumApprovalCount_kek: W.keyEncryptionKey,
      lmsTransactionKey: A,
      transactionStatus: f,
      transactionLabel: h,
      transactionId: x,
      signedTransactionId: K
    }, X = await ze.initiateDemoteSecurityAdmin(
      t,
      U
    );
    return await yt.finalizeInitiateDemoteSecurityAdmin(
      t,
      X,
      m,
      w,
      l,
      o,
      r,
      K
    ), X;
  }
  /**
   * Finalize initiate demote security admin transaction
   * Handles business logic for finalizing demotion transaction
   */
  static async finalizeInitiateDemoteSecurityAdmin(t, r, s, n, i, o, c, l) {
    const u = await we(t), m = await c.decryptAsymmetric(
      r.minimumApprovalCount,
      n,
      r.minimumApprovalCount_kek,
      i,
      u
    ), g = await c.decryptAsymmetric(
      r.newMinimumApprovalCount,
      n,
      r.newMinimumApprovalCount_kek,
      i,
      u
    );
    if (m == 1) {
      const w = await c.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), y = await tr(
        t,
        s,
        w,
        c
      ), p = await Be(c, t);
      await yt.demoteSecurityAdmin(
        t,
        r.targetOrgMemberId,
        y.backdoorPrivateKeyPart,
        y.backdoorSigningPrivateKeyPart || "",
        r.transactionId,
        g,
        m,
        p,
        n,
        s,
        c,
        l
      );
    }
  }
  /**
   * Demote security admin to admin
   * Handles demotion with encryption, signature verification, and key splitting
   */
  static async demoteSecurityAdmin(t, r, s, n, i, o, c, l, u, m, g, w) {
    const y = String(c) !== String(o), p = await g.getFromStorage(
      t,
      P.ORG_NAME
    );
    if (!n)
      throw new Error("Backdoor signing private key is required");
    const A = typeof l == "string" ? g.asRawKey(l) : l;
    if (!A)
      throw new Error("Org key not found or invalid");
    const h = (await _e(
      t,
      p,
      g
    )).filter(
      (z) => z.orgMemberId !== r
    ), x = await Pa(
      t,
      h,
      s,
      n,
      u,
      m,
      p,
      parseInt(o),
      g
    ), M = await g.generateHMacHash(
      A,
      "lms" + p
    ), S = await g.aeadEncryptWithAssociatedData(
      Z.COMPLETED.toString(),
      "lms" + p,
      M
    ), K = await g.getFromStorage(
      t,
      P.ORG_MEMBER_ID
    ), R = await Re(t), j = await g.signData(
      i,
      R,
      await g.context.getTransactionIdContext(
        i,
        Z.COMPLETED,
        be.DEMOTE_SECURITY_ADMIN,
        p,
        K
      ),
      await ye(t)
    );
    w = await g.appendSignatureAndMetadata(
      w,
      j,
      g.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      await g.context.getTransactionIdContext(
        i,
        Z.COMPLETED,
        be.DEMOTE_SECURITY_ADMIN,
        p,
        K
      )
    );
    const L = await g.aeadEncryptWithAssociatedData(
      String(o),
      p,
      A
    ), I = await g.getFromStorage(
      t,
      P.MEMBER_ID
    ), { signedSettings: G, settingLastUpdatedAt: W } = await xa(
      t,
      g,
      R
    );
    await ze.callDemoteSecurityAdminAPI(t, {
      backdoorPrivateKeyPartsRequest: x,
      transactionId: i,
      lmsTransactionKey: M,
      transactionStatus: S,
      signedTransactionId: w,
      newMinimumApprovalCount: L,
      // The server-readable mirror of the threshold, taken on trust; see promoteAdmin above.
      newMinimumApprovalCountPlain: Number(o),
      minimumApprovalCountChanged: y,
      signingMemberId: I,
      signedMemberPublicKey: "",
      archivedMemberPublicKey: "",
      signedSettings: G,
      settingLastUpdatedAt: W
    });
  }
}
async function Wl(a, t) {
  const r = (i) => {
    var c;
    if (i == null || typeof i != "string") return null;
    const o = ((c = i.trim().split(/[$#]/)[0]) == null ? void 0 : c.trim()) ?? "";
    return o.length > 0 && /^[0-9]+$/.test(o) ? o : null;
  }, s = r(await t.getFromStorage(a, P.MEMBER_ID));
  if (s)
    return s;
  const n = r(await t.getFromStorage(a, P.MEMBER_APP_ID));
  if (n)
    return n;
  throw new Error(
    "Signing member id not found: LMS expects numeric Member.id. Ensure session has memberId or memberAppId (re-open Admin after login)."
  );
}
class Gt {
  static async fetchMemberAllGroups(t, r) {
    const n = `${ce()}lms/admin/group/memberAllGroups`;
    return (await ue(t).get(n, {
      params: {
        pageNumber: r.pageNumber
      },
      withCredentials: !0
    })).data;
  }
  static async fetchOrgAllGroups(t, r) {
    const n = `${ce()}lms/admin/group/orgAllGroups`;
    return (await ue(t).get(n, {
      params: {
        pageNumber: r.pageNumber
      },
      withCredentials: !0
    })).data;
  }
  static async getOrgAllGroupInfo(t) {
    const s = `${ce()}lms/admin/group/getOrgAllGroupInfo`;
    return (await ue(t).get(s, {
      withCredentials: !0
    })).data;
  }
  /**
   * Initiate add group participant transaction (API call only)
   */
  static async initiateAddGroupParticipant(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/initiateAddGroupParticipant",
        r
      )).data;
    } catch (s) {
      throw console.error(
        "Error initiating add group participant transaction:",
        s
      ), Kn(s);
    }
  }
  /**
   * Get backdoor group private key for transaction
   */
  static async getBackdoorGroupPrivateKey(t, r, s) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/backdoorGroupPrivateKey",
        {
          transactionId: r,
          lmsTransactionKey: s
        }
      )).data;
    } catch (n) {
      throw console.error("Error getting backdoor group private key:", n), n;
    }
  }
  /**
   * Add participant to group (complete transaction)
   */
  static async addParticipantToGroup(t, r) {
    try {
      await ue(t).post(
        ce() + "lms/admin/addParticipantToGroup",
        r
      );
    } catch (s) {
      throw console.error("Error adding participant to group:", s), Kn(s);
    }
  }
}
function Kn(a) {
  var t, r;
  if (Me.isAxiosError(a)) {
    const s = (t = a.response) == null ? void 0 : t.data, n = (r = s == null ? void 0 : s.errorMessage) == null ? void 0 : r.trim();
    if (n)
      return new Error(n);
  }
  return a instanceof Error ? a : new Error("Failed to add participant to group. Please try again.");
}
async function ql(a, t, r, s, n, i, o, c, l, u) {
  const m = u.groupEncryptionPublicKey, g = u.backdoorEncryptedGroupEncryptionPrivateKey, w = u.backdoorEncryptedGroupEncryptionPrivateKey_kek;
  if (!m || !g || !w)
    return;
  const y = await t.decryptAsymmetric(
    g,
    r,
    w,
    u.groupCreatorOrgMemberId,
    s
  ), p = await t.encryptAsymmetric(
    y,
    c,
    o,
    s
  );
  if (!(p != null && p.encryptedText) || !(p != null && p.keyEncryptionKey))
    throw new Error("Failed to encrypt group encryption private key");
  const A = await t.context.getGroupEncryptionPrivateKeyKekContext(
    a,
    i,
    o
  ), f = await t.signData(
    p.keyEncryptionKey,
    n,
    A,
    await ye(a)
  );
  if (!f)
    throw new Error("Failed to sign group encryption private key kek");
  const h = await t.appendSignatureAndMetadata(
    p.keyEncryptionKey,
    f,
    t.signingPublicKeyTags.MEMBER_ADDING_PUBLIC_KEY_TAG,
    A
  ), x = await t.context.getGroupEncryptionPrivateKeyContext(
    a,
    l
  ), M = await t.signData(
    p.encryptedText,
    n,
    x,
    await ye(a)
  );
  if (!M)
    throw new Error("Failed to sign group encryption private key");
  return {
    groupEncryptionPublicKey: m,
    memberEncryptedGroupEncryptionPrivateKey: p.encryptedText,
    memberEncryptedGroupEncryptionPrivateKey_kek: h,
    signedGroupEncryptionPrivateKey: M
  };
}
class Ft {
  /**
   * Initiate add group participant transaction
   * Handles all encryption, data preparation, and API call to add a participant to a group
   *
   * @param sessionId - The session ID
   * @param internal - The Bayun internal API instance
   * @param groupId - The group to add the participant to
   * @param memberId - The member to add to the group
   * @returns true when the member was added in this step, false when only the transaction was initiated
   */
  static async initiateAddGroupParticipant(t, r, s, n) {
    try {
      const i = ce();
      if (!i)
        throw new Error("Base URL not found in cookies");
      const o = await r.getFromStorage(
        t,
        P.ORG_NAME
      ), c = await r.getFromStorage(
        t,
        P.MEMBER_PRIVATE_KEY
      ), l = await Oe.getAdminPrivateKey(t), u = await Re(t), m = await Be(r, t), g = await r.generateHMacHash(
        m,
        "lms" + o
      ), w = await r.aeadEncryptWithAssociatedData(
        Z.IN_PROGRESS,
        "lms" + o,
        g
      ), y = await r.aeadEncryptWithAssociatedData(
        be.ADD_GROUP_PARTICIPANT,
        "lms" + o,
        g
      ), { transactionId: p } = await Ae.initiateTransaction(t), A = await r.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), f = await r.context.getTransactionIdContext(
        p,
        Z.IN_PROGRESS,
        be.ADD_GROUP_PARTICIPANT,
        o,
        A
      );
      let h = await r.signData(
        p,
        u,
        f,
        await ye(t)
      );
      h = await r.appendSignatureAndMetadata(
        p,
        h,
        r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        f
      );
      const x = await Ae.getMinimumApprovalCount(t), M = await r.aeadDecryptWithAssociatedData(
        x.minimumApprovalCount,
        o,
        m
      );
      if (!M)
        throw new Error("Failed to decrypt current minimum approval count");
      const S = await r.getFromStorage(
        t,
        P.ADMIN_PUBLIC_KEY
      ), K = await r.encryptAsymmetric(
        M,
        S,
        o,
        await we(t)
      ), R = await nt.getMemberApproval(
        t,
        c,
        l,
        r
      );
      if (R.error)
        throw new Error("Failed to get member approval");
      const j = R.symmetricEncryptedBackdoorPrivateKeyPart, L = R.backdoorSigningPrivateKeyPart, G = {
        transactionEncryptionKeyRequestList: R.transactionEncryptionKeyRequests || [],
        backdoorPrivateKeyPart: j || "",
        backdoorSigningPrivateKeyPart: L || "",
        targetMemberId: n,
        authPasscodeHash: "",
        memberAppId: "",
        minimumApprovalCount: K.encryptedText,
        minimumApprovalCount_kek: K.keyEncryptionKey,
        newMinimumApprovalCount: null,
        newMinimumApprovalCount_kek: null,
        lmsTransactionKey: g,
        transactionStatus: w,
        transactionLabel: y,
        transactionId: p,
        signedTransactionId: h,
        groupId: s
      }, W = await Gt.initiateAddGroupParticipant(
        t,
        G
      );
      return Ft.finalizeInitiateAddGroupParticipant(
        t,
        W,
        c,
        l,
        o,
        g,
        i,
        r,
        h
      );
    } catch (i) {
      throw console.error("Error initiating add group participant:", i), i instanceof Error ? i : new Error(
        i instanceof Error ? i.message : "Failed to add participant to group. Please try again."
      );
    }
  }
  /**
   * Finalize initiate add group participant transaction
   * Handles business logic for finalizing add group participant transaction
   */
  static async finalizeInitiateAddGroupParticipant(t, r, s, n, i, o, c, l, u) {
    try {
      const m = await l.decryptAsymmetric(
        r.minimumApprovalCount,
        n,
        r.minimumApprovalCount_kek,
        i,
        await we(t)
      ), g = await l.getFromStorage(
        t,
        P.MEMBER_STATUS
      ), w = (g == null ? void 0 : g.toLowerCase()) === ge.SECURITY_ADMIN.toLowerCase();
      if (m === "1" && w) {
        const y = await l.getFromStorage(
          t,
          P.ORG_MEMBER_ID
        );
        if (!y)
          throw new Error("Org member ID not found");
        const p = await Ma(
          t,
          c,
          s,
          y,
          l
        );
        return await Ft.addGroupParticipant(
          t,
          r,
          p,
          o,
          s,
          n,
          i,
          l,
          u
        ), !0;
      }
      return !1;
    } catch (m) {
      throw console.error("Error finalizing initiate add group participant:", m), m;
    }
  }
  /**
   * Complete add group participant transaction
   * Handles encryption, verification, and API call to complete adding a participant to a group
   */
  static async addGroupParticipant(t, r, s, n, i, o, c, l, u) {
    try {
      const m = await Re(t), g = await St(t), w = await l.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      );
      if (!w)
        throw new Error("Org member ID not found");
      const y = await ze.getMemberPublicKey(
        t,
        c,
        r.targetOrgMemberId
      );
      await l.verifyMemberPublicKey(
        t,
        y.publicKey,
        ht.GROUP_OPERATION,
        y.trustedMemberPublicKeySignature,
        c,
        r.targetOrgMemberId,
        null,
        null,
        null,
        null
      );
      let p = null;
      (!y.trustedMemberPublicKeySignature || y.trustedMemberPublicKeySignature.trim() === "") && (p = await l.signDataAndAppendSignatureWithMetadata(
        y.publicKey,
        g,
        await l.context.getMemberPublicKeyContext(
          c,
          r.targetOrgMemberId
        ),
        l.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
        await ye(t),
        t
      ));
      const A = await Gt.getBackdoorGroupPrivateKey(
        t,
        r.transactionId,
        n
      ), f = await we(t), h = await l.decryptAsymmetric(
        A.backdoorEncryptedGroupPrivateKey,
        s,
        A.backdoorEncryptedGroupPrivateKey_kek,
        A.groupCreatorOrgMemberId,
        f
      ), x = await l.decryptAsymmetric(
        A.backdoorEncryptedGroupKey,
        s,
        A.backdoorEncryptedGroupKey_kek,
        A.groupCreatorOrgMemberId,
        f
      ), M = await l.encryptAsymmetric(
        h,
        y.publicKey.split(Pe)[0],
        r.targetOrgMemberId,
        f
      );
      if (!M)
        throw new Error("Failed to encrypt backdoor group private key");
      const S = await l.encryptAsymmetric(
        x,
        y.publicKey.split(Pe)[0],
        r.targetOrgMemberId,
        f
      );
      if (!S)
        throw new Error("Failed to encrypt backdoor group key");
      const K = await l.generateHMacHash(
        l.asRawKey(x),
        "lms" + A.groupCreatorOrgName + A.groupCreatorOrgMemberId
      ), R = await l.aeadDecryptWithAssociatedData(
        A.encryptedGroupInfoKey,
        "lms" + A.groupCreatorOrgName + A.groupCreatorOrgMemberId,
        K
      ), j = await l.aeadDecryptWithAssociatedData(
        A.groupName,
        A.groupCreatorOrgName + A.groupCreatorOrgMemberId,
        R
      ), L = await ql(
        t,
        l,
        s,
        f,
        g,
        c,
        r.targetOrgMemberId,
        y.publicKey.split(Pe)[0],
        j,
        A
      ), I = await l.context.getGroupKeyContext(
        t,
        j
      ), G = await l.context.getGroupPrivateKeyContext(
        t,
        j
      ), W = await l.signData(
        S.encryptedText,
        g,
        I,
        await ye(t)
      ), z = await l.signData(
        M.encryptedText,
        g,
        G,
        await ye(t)
      ), U = await l.aeadEncryptWithAssociatedData(
        Z.COMPLETED,
        "lms" + c,
        n
      ), X = await l.context.getTransactionIdContext(
        r.transactionId,
        Z.COMPLETED,
        be.ADD_GROUP_PARTICIPANT,
        c,
        w
      ), J = await l.signData(
        r.transactionId,
        m,
        X,
        await ye(t)
      );
      u = await l.appendSignatureAndMetadata(
        u,
        J,
        l.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        X
      );
      let q = M.keyEncryptionKey, ne = S.keyEncryptionKey;
      const ee = await l.signData(
        q,
        g,
        await l.context.getGroupPrivateKeyKekContext(
          c,
          r.targetOrgMemberId
        ),
        await ye(t)
      );
      q = await l.appendSignatureAndMetadata(
        q,
        ee,
        l.signingPublicKeyTags.MEMBER_ADDING_PUBLIC_KEY_TAG,
        await l.context.getGroupPrivateKeyKekContext(
          c,
          r.targetOrgMemberId
        )
      );
      const ie = await l.signData(
        ne,
        g,
        await l.context.getGroupKeyKekContext(
          t,
          r.targetOrgMemberId
        ),
        await ye(t)
      );
      ne = await l.appendSignatureAndMetadata(
        ne,
        ie,
        l.signingPublicKeyTags.MEMBER_ADDING_PUBLIC_KEY_TAG,
        await l.context.getGroupKeyKekContext(
          t,
          r.targetOrgMemberId
        )
      );
      const D = await l.getFromStorage(
        t,
        P.MEMBER_ID
      );
      if (!D)
        throw new Error("Member ID not found");
      const d = {
        transactionId: r.transactionId,
        newEncryptedBackdoorGroupPrivateKey: M.encryptedText,
        newEncryptedBackdoorGroupPrivateKeyKek: q,
        newEncryptedBackdoorGroupKey: S.encryptedText,
        newEncryptedBackdoorGroupKeyKek: ne,
        lmsTransactionKey: n,
        transactionStatus: U,
        signedTransactionId: u,
        signingMemberId: D,
        trusteeSignedMemberPublicKey: p,
        signedGroupKey: W,
        signedGroupPrivateKey: z,
        groupEncryptionPublicKey: L == null ? void 0 : L.groupEncryptionPublicKey,
        memberEncryptedGroupEncryptionPrivateKey: L == null ? void 0 : L.memberEncryptedGroupEncryptionPrivateKey,
        memberEncryptedGroupEncryptionPrivateKey_kek: L == null ? void 0 : L.memberEncryptedGroupEncryptionPrivateKey_kek,
        signedGroupEncryptionPrivateKey: L == null ? void 0 : L.signedGroupEncryptionPrivateKey
      };
      await Gt.addParticipantToGroup(
        t,
        d
      ), console.log("Add group participant transaction completed successfully");
    } catch (m) {
      throw console.error(
        "Error completing add group participant transaction:",
        m
      ), m;
    }
  }
  /**
   * Verify signatures for a single group member response
   * @param sessionId - Session ID for signature verification
   * @param groupResponse - The group member response to verify
   * @param internal - Bayun internal API instance
   * @param orgName - Org name for verification
   * @param orgMemberId - Org member ID for verification
   * @throws Error if signature verification fails
   */
  static async verifySingleOrgGroup(t, r, s) {
    try {
      await s.verifyMemberPublicKey(
        t,
        r.creatorMemberPublicKey,
        ht.GROUP_OPERATION,
        r.trustedCreatingMemberPublicKeySignature,
        r.creatorOrgName,
        r.creatorOrgMemberId,
        null,
        null,
        null,
        r.creatorMemberOrgAdminPublicKey
      );
    } catch (o) {
      throw console.error("Group verification failed at creatorMemberPublicKey", {
        groupId: r.id,
        creatorOrgName: r.creatorOrgName,
        creatorOrgMemberId: r.creatorOrgMemberId,
        error: o
      }), o;
    }
    if (r.creatorMemberPublicKey = r.creatorMemberPublicKey.split(Pe)[0], !r.creatorMemberSigningPublicKey)
      throw new Error("Creator member signing public key is required");
    const n = r.creatorMemberSigningPublicKey.split(Pe)[0];
    if (r.groupKey_kek) {
      try {
        await s.verifyMemberPublicKey(
          t,
          r.addingMemberPublicKey,
          ht.GROUP_OPERATION,
          r.trustedAddingMemberPublicKeySignature,
          r.addingMemberOrgName,
          r.addingMemberOrgMemberId,
          null,
          null,
          null,
          r.addingMemberOrgAdminPublicKey
        );
      } catch (l) {
        throw console.error("Group verification failed at addingMemberPublicKey", {
          groupId: r.id,
          addingMemberOrgName: r.addingMemberOrgName,
          addingMemberOrgMemberId: r.addingMemberOrgMemberId,
          error: l
        }), l;
      }
      if (r.addingMemberPublicKey = r.addingMemberPublicKey.split(Pe)[0], !r.addingMemberSigningPublicKey)
        throw new Error("Adding member signing public key is required");
      const o = r.addingMemberSigningPublicKey.split(Pe)[0];
      let c = !1;
      try {
        c = await s.verifyMessageForPublicKeyTag(
          t,
          r.groupKey_kek,
          o,
          s.signingPublicKeyTags.MEMBER_ADDING_PUBLIC_KEY_TAG
        );
      } catch (l) {
        throw console.error("Group verification failed at groupKey_kek validation", {
          groupId: r.id,
          addingMemberOrgName: r.addingMemberOrgName,
          addingMemberOrgMemberId: r.addingMemberOrgMemberId,
          error: l
        }), l;
      }
      if (!c)
        throw console.log("groupKeyKEK verification failed."), console.error("groupKey_kek signature mismatch", {
          groupId: r.id,
          addingMemberOrgName: r.addingMemberOrgName,
          addingMemberOrgMemberId: r.addingMemberOrgMemberId
        }), new Error("Member verification failed");
      r.groupKey_kek = r.groupKey_kek.split(Pe)[0];
    }
    let i = !1;
    try {
      i = await s.verifyMessageForPublicKeyTag(
        t,
        r.type,
        n,
        s.signingPublicKeyTags.GROUP_CREATOR_PUBLIC_KEY_TAG
      );
    } catch (o) {
      throw console.error("Group verification failed at group type signature check", {
        groupId: r.id,
        creatorOrgName: r.creatorOrgName,
        creatorOrgMemberId: r.creatorOrgMemberId,
        error: o
      }), o;
    }
    if (!i)
      throw console.log("EncryptedGroupType verification failed."), console.error("group type signature mismatch", {
        groupId: r.id,
        creatorOrgName: r.creatorOrgName,
        creatorOrgMemberId: r.creatorOrgMemberId
      }), new Error("Signature verification failed for groupType");
    r.type = r.type.split(Pe)[0];
  }
  /**
   * Verify signatures for all org group member responses
   * @param sessionId - Session ID for signature verification
   * @param groupMemberResponses - Array of group member responses to verify
   * @param internal - Bayun internal API instance
   * @throws Error if signature verification fails for any group
   */
  static async verifyAllOrgGroups(t, r, s) {
    if (!Array.isArray(r))
      return;
    const n = [];
    for (const i of r)
      try {
        await Ft.verifySingleOrgGroup(
          t,
          i,
          s
        ), n.push(i);
      } catch (o) {
        console.warn(
          "[Groups] Skipping group after signature verify failure",
          (i == null ? void 0 : i.id) ?? (i == null ? void 0 : i.name),
          o
        );
      }
    r.length = 0, r.push(...n);
  }
}
function $s(a, t) {
  const r = a == null ? void 0 : a.signingPublicKeyTags, s = {};
  return !t || !r || (t.appSigningPublicKey && (s[r.AUTHORIZATION_APP_SIGNING_PUBLIC_KEY_TAG] = t.appSigningPublicKey), t.memberCreationAppSigningPublicKey && (s[r.MEMBER_CREATION_APP_SIGNING_PUBLIC_KEY_TAG] = t.memberCreationAppSigningPublicKey)), s;
}
function Xl(a) {
  if (typeof a == "boolean") return a;
  if (typeof a == "number") return a !== 0;
  if (typeof a != "string") return !1;
  const t = a.trim().toLowerCase();
  return t === "true" || t === "1" || t === "yes";
}
function ei(a) {
  return typeof a == "string" ? (a.split(/[$#]/)[0] ?? "").trim().toLowerCase() : a == null ? "" : String(a).trim().toLowerCase();
}
async function ti(a, t) {
  const [r, s] = await Promise.all([
    t.getFromStorage(a, P.MEMBER_STATUS),
    t.getFromStorage(a, P.IS_SECURITY_ADMIN)
  ]), n = ei(r);
  return n === ge.ADMIN.toLowerCase() ? !1 : n === ge.SECURITY_ADMIN.toLowerCase() || Xl(s);
}
async function ri(a, t) {
  const r = await t.getFromStorage(
    a,
    P.MEMBER_STATUS
  );
  return ei(r) === ge.ADMIN.toLowerCase();
}
async function Cn(a, t, r, s, n) {
  if (await ri(a, r))
    return !1;
  const i = Number(s), o = Number(n);
  return Number.isFinite(i) && i <= 1 || Number.isFinite(o) && o <= 1 ? ai(
    a,
    t,
    r
  ) : !1;
}
async function ai(a, t, r) {
  if (await ti(a, r))
    return !0;
  try {
    const [n, i, o] = await Promise.all([
      r.getFromStorage(a, P.MEMBER_ID),
      r.getFromStorage(a, P.ORG_MEMBER_ID),
      _e(a, t, r)
    ]), c = (n ?? "").toString().trim(), l = (i ?? "").toString().trim();
    return o.some(
      (u) => c.length > 0 && u.memberId === c || l.length > 0 && u.orgMemberId === l
    );
  } catch {
    return !1;
  }
}
class nt {
  static shouldAutoFinalizeByThreshold(t, r) {
    const s = Number(t), n = Number(r);
    return Number.isFinite(s) && s <= 1 || Number.isFinite(n) && n <= 1;
  }
  /**
   * Transfer lockbox ownership - orchestrates business logic and API calls
   */
  static async initiateLockBoxTransfer(t, r) {
    try {
      const s = ce();
      if (!s)
        throw new Error("Base URL not found in cookies");
      const n = se();
      if (!n)
        throw new Error("Internal API not available");
      const i = await Oe.getAdminPrivateKey(t), o = await Re(t), c = await Be(n, t), l = await n.getFromStorage(
        t,
        P.ORG_NAME
      ), u = await n.generateHMacHash(
        c,
        "lms" + l
      ), m = await n.aeadEncryptWithAssociatedData(
        Z.IN_PROGRESS,
        "lms" + l,
        u
      ), g = await n.aeadEncryptWithAssociatedData(
        be.TRANSFER_LOCK_BOX,
        "lms" + l,
        u
      ), w = await Ae.getMinimumApprovalCount(t), y = await n.aeadDecryptWithAssociatedData(
        w.minimumApprovalCount,
        l,
        c
      ), p = await n.getFromStorage(
        t,
        P.ADMIN_PUBLIC_KEY
      ), A = await n.encryptAsymmetric(
        y,
        p,
        l,
        await we(t)
      );
      let f = "", h = "";
      A && (f = A.encryptedText, h = A.keyEncryptionKey);
      const x = await n.getFromStorage(
        t,
        P.MEMBER_PRIVATE_KEY
      ), M = await n.getFromStorage(
        t,
        P.MEMBER_APP_ID
      ) || "", S = await nt.getMemberApproval(
        t,
        x,
        i,
        n
      );
      if (S.error)
        throw new Error("Error initiating lockbox transfer");
      const K = S.symmetricEncryptedBackdoorPrivateKeyPart, R = S.transactionEncryptionKeyRequests, { transactionId: j } = await Ae.initiateTransaction(t), L = await n.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      );
      let I = await n.signData(
        j,
        o,
        n.context.getTransactionIdContext(j, Z.IN_PROGRESS, be.TRANSFER_LOCK_BOX, l, L),
        await ye(t)
      );
      I = await n.appendSignatureAndMetadata(
        j,
        I,
        n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        n.context.getTransactionIdContext(j, Z.IN_PROGRESS, be.TRANSFER_LOCK_BOX, l, L)
      );
      const G = {
        transactionEncryptionKeyRequestList: R || [],
        backdoorPrivateKeyPart: K || "",
        backdoorSigningPrivateKeyPart: S.backdoorSigningPrivateKeyPart || "",
        sourceMemberId: r.primaryOwnerId,
        targetMemberId: r.newOwnerId,
        authPasscodeHash: "",
        memberAppId: M,
        minimumApprovalCount: f,
        minimumApprovalCount_kek: h,
        newMinimumApprovalCount: "",
        newMinimumApprovalCount_kek: "",
        lmsTransactionKey: u,
        transactionStatus: m,
        transactionLabel: g,
        transactionId: j,
        signedTransactionId: I
      }, W = await Ae.initiateLockBoxTransferTransaction(
        t,
        G
      );
      return nt.finalizeInitiateLockBoxTransfer(
        t,
        W,
        x,
        i,
        l,
        u,
        s,
        n,
        I
      );
    } catch (s) {
      throw console.error("Error transferring lockbox ownership:", s), s;
    }
  }
  static async initiateUserAccountRecovery(t, r) {
    try {
      const s = ce();
      if (!s)
        throw new Error("Base URL not found in cookies");
      const n = se();
      if (!n)
        throw new Error("Internal API not available");
      const i = await Oe.getAdminPrivateKey(t), o = await Re(t), c = await Be(n, t), l = await n.getFromStorage(
        t,
        P.ORG_NAME
      ), u = await n.generateHMacHash(
        c,
        "lms" + l
      ), m = await n.aeadEncryptWithAssociatedData(
        Z.IN_PROGRESS,
        "lms" + l,
        u
      ), g = await n.aeadEncryptWithAssociatedData(
        be.RECOVER_USER,
        "lms" + l,
        u
      ), w = await Ae.getMinimumApprovalCount(t), y = await n.aeadDecryptWithAssociatedData(
        w.minimumApprovalCount,
        l,
        c
      ), p = await n.getFromStorage(
        t,
        P.ADMIN_PUBLIC_KEY
      ), A = await n.encryptAsymmetric(
        y,
        p,
        l,
        await we(t)
      );
      let f = "", h = "";
      A && (f = A.encryptedText, h = A.keyEncryptionKey);
      const x = await n.getFromStorage(
        t,
        P.MEMBER_PRIVATE_KEY
      ), M = await n.getFromStorage(
        t,
        P.MEMBER_APP_ID
      ) || "", S = await nt.getMemberApproval(
        t,
        x,
        i,
        n
      );
      if (S.error)
        throw new Error("Error initiating user account recovery");
      const K = S.symmetricEncryptedBackdoorPrivateKeyPart, R = S.transactionEncryptionKeyRequests, L = globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 16), I = r.targetUserEmail.trim(), G = await n.encryptAsymmetric(
        L,
        p,
        I,
        await we(t)
      ), W = G.encryptedText, z = G.keyEncryptionKey, U = await n.signData(
        z,
        o,
        Xe.getContextForAdminTemporaryPassphraseKek(
          l,
          I
        ),
        await ye(t)
      ), X = await n.appendSignatureAndMetadata(
        z,
        U,
        Pr,
        Xe.getContextForAdminTemporaryPassphraseKek(
          l,
          I
        )
      ), { transactionId: J } = await Ae.initiateTransaction(t), q = await n.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      );
      let ne = await n.signData(
        J,
        o,
        n.context.getTransactionIdContext(J, Z.IN_PROGRESS, be.RECOVER_USER, l, q),
        await ye(t)
      );
      ne = await n.appendSignatureAndMetadata(
        J,
        ne,
        n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        n.context.getTransactionIdContext(J, Z.IN_PROGRESS, be.RECOVER_USER, l, q)
      );
      const ee = {
        transactionEncryptionKeyRequestList: R || [],
        backdoorPrivateKeyPart: K || "",
        backdoorSigningPrivateKeyPart: S.backdoorSigningPrivateKeyPart || "",
        targetMemberId: null,
        authPasscodeHash: null,
        memberAppId: M,
        minimumApprovalCount: f,
        minimumApprovalCount_kek: h,
        newMinimumApprovalCount: null,
        newMinimumApprovalCount_kek: null,
        lmsTransactionKey: u,
        transactionStatus: m,
        transactionLabel: g,
        targetUserEmail: I,
        adminEncryptedTemporaryPassphrase: W,
        adminEncryptedTemporaryPassphrase_kek: X,
        transactionId: J,
        signedTransactionId: ne
      }, ie = await Ae.initiateUserAccountRecoveryTransaction(
        t,
        ee
      ), D = await Cn(
        t,
        l,
        n,
        y,
        ie.securityAdminCount
      );
      try {
        await nt.finalizeInitiateUserAccountRecovery(
          t,
          ie,
          x,
          i,
          l,
          u,
          s,
          n,
          ne
        );
      } catch (d) {
        if (D) {
          const v = d instanceof Error ? d.message : String(d);
          throw new Error(
            `Account recovery could not be completed automatically (${v}). Complete the approval from Transactions, or initiate from web admin.`
          );
        }
        console.error(
          "User account recovery initiate succeeded; optional auto-finalize skipped:",
          d
        );
      }
      return { temporaryPassphrase: L };
    } catch (s) {
      throw console.error("Error initiating user account recovery:", s), s;
    }
  }
  static async finalizeInitiateUserAccountRecovery(t, r, s, n, i, o, c, l, u) {
    const m = await l.decryptAsymmetric(
      r.minimumApprovalCount,
      n,
      r.minimumApprovalCount_kek,
      i,
      await we(t)
    );
    if (!await Cn(
      t,
      i,
      l,
      m,
      r.securityAdminCount
    ))
      return;
    const w = await l.getFromStorage(
      t,
      P.ORG_MEMBER_ID
    ), y = await Ma(
      t,
      c,
      s,
      w,
      l
    );
    await nt.transferUserAccountRecovery(
      t,
      y,
      n,
      r.transactionId,
      i,
      o,
      l,
      u
    );
  }
  static async finalizeInitiateLockBoxTransfer(t, r, s, n, i, o, c, l, u) {
    const m = await l.decryptAsymmetric(
      r.minimumApprovalCount,
      n,
      r.minimumApprovalCount_kek,
      i,
      await we(t)
    ), g = await ai(
      t,
      i,
      l
    );
    if (nt.shouldAutoFinalizeByThreshold(
      m,
      r.securityAdminCount
    ) && g) {
      const w = await l.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), y = await Ma(
        t,
        c,
        s,
        w,
        l
      );
      return await nt.transferMemberPrivateKey(
        t,
        r,
        y,
        n,
        r.transactionId,
        s,
        i,
        o,
        l,
        u
      );
    }
  }
  static async transferMemberPrivateKey(t, r, s, n, i, o, c, l, u, m) {
    try {
      const g = await Re(t), w = await St(t), y = await we(t), p = await ze.getMemberPublicKey(
        t,
        c,
        r.targetOrgMemberId
      );
      await u.verifyMemberPublicKey(
        t,
        p.publicKey,
        ht.TRANSACTION,
        p.trustedMemberPublicKeySignature,
        c,
        r.targetOrgMemberId,
        r.targetMemberStatus,
        null,
        null
      );
      const A = await Ae.getBackdoorMemberPrivateKey(t, {
        transactionId: i,
        lmsTransactionKey: l
      }), f = await ze.getMemberPublicKey(
        t,
        c,
        r.sourceOrgMemberId
      );
      if (await u.verifyMemberPublicKey(
        t,
        A.memberPublicKey,
        ht.TRANSACTION,
        f.trustedMemberPublicKeySignature,
        c,
        r.sourceOrgMemberId,
        r.sourceMemberStatus,
        null,
        null
      ), !A.memberSigningPublicKey)
        throw new Error("Source member signing public key is required for lockbox transfer");
      const h = A.memberSigningPublicKey.split(
        Pe
      )[0];
      await u.verifyMessageForPublicKeyTag(
        t,
        A.backdoorMemberPrivateKey_kek,
        h,
        u.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG
      );
      const x = await u.decryptAsymmetric(
        A.backdoorMemberPrivateKey,
        s,
        A.backdoorMemberPrivateKey_kek.split(
          Pe
        )[0],
        r.sourceOrgMemberId,
        y
      ), M = await u.encryptAsymmetric(
        x,
        p.publicKey,
        r.targetOrgMemberId,
        y
      );
      if (!A.memberSigningPrivateKey || !A.memberSigningPrivateKey_kek)
        throw new Error("Source member signing private key is required for lockbox transfer");
      if (!await u.verifyMessageForPublicKeyTag(
        t,
        A.memberSigningPrivateKey_kek,
        h,
        u.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG
      ))
        throw new Error(
          "Signature verification failed for source member signing private key kek"
        );
      const S = await u.decryptAsymmetric(
        A.memberSigningPrivateKey,
        x,
        A.memberSigningPrivateKey_kek.split(
          Pe
        )[0],
        r.sourceOrgMemberId,
        y
      ), K = await u.encryptAsymmetric(
        S,
        p.publicKey,
        r.targetOrgMemberId,
        y
      ), R = await u.aeadEncryptWithAssociatedData(
        Z.APPROVED,
        "lms" + c,
        l
      ), j = await u.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), L = await u.signData(
        i,
        g,
        u.context.getTransactionIdContext(i, Z.APPROVED, be.TRANSFER_LOCK_BOX, c, j),
        await ye(t)
      );
      m = await u.appendSignatureAndMetadata(
        m,
        L,
        u.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        u.context.getTransactionIdContext(i, Z.APPROVED, be.TRANSFER_LOCK_BOX, c, j)
      );
      let I = M.keyEncryptionKey;
      const G = Xe.getContextForTransferredMemberPrivateKeyKek(
        i
      ), W = await u.signData(
        I,
        g,
        G,
        await ye(t)
      );
      I = await u.appendSignatureAndMetadata(
        I,
        W,
        Pr,
        G
      );
      let z = K.keyEncryptionKey;
      const U = Xe.getContextForTransferredMemberSigningPrivateKeyKek(
        i
      ), X = await u.signData(
        z,
        g,
        U,
        await ye(t)
      );
      z = await u.appendSignatureAndMetadata(
        z,
        X,
        Pr,
        U
      );
      const J = await u.getFromStorage(
        t,
        P.MEMBER_ID
      );
      if (!J)
        throw new Error("Member ID not found");
      let q = p.trustedMemberPublicKeySignature;
      if (!q) {
        const ee = await u.context.getMemberPublicKeyContext(
          c,
          r.targetOrgMemberId
        );
        q = await u.signDataAndAppendSignatureWithMetadata(
          p.publicKey,
          w,
          ee,
          u.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
          await ye(t),
          t
        );
      }
      return await Ae.transferMemberPrivateKey(t, {
        transactionId: i,
        transferredMemberPrivateKey: M.encryptedText,
        transferredMemberPrivateKey_kek: I,
        transferredMemberSigningPrivateKey: K.encryptedText,
        transferredMemberSigningPrivateKey_kek: z,
        lmsTransactionKey: l,
        transactionStatus: R,
        signingMemberId: J,
        trusteeSignedMemberPublicKey: q,
        signedTransactionId: m
      });
    } catch (g) {
      throw console.error("Error transferring member private key:", g), g;
    }
  }
  static async transferUserAccountRecovery(t, r, s, n, i, o, c, l) {
    try {
      const u = await Re(t), {
        targetUserIdForUserAccountRecovery: m,
        targetUserEmailForUserAccountRecovery: g,
        userAuthSalt: w,
        userKeySalt: y,
        targetUserPassphrase: p,
        targetUserPassphrase_kek: A
      } = await Ae.getUserAccountRecoveryAuthSaltDetailsForTransactionId(
        t,
        n
      ), f = w || c.generateBCryptSalt(), h = y || c.generateBCryptSalt(), x = await Ae.getAllMembersBackdoorEncryptedPrivateKeys(
        t,
        n
      ), M = await we(t), S = await ye(t), K = await c.generateAndExportEccKeyPair(M), R = await c.generateAndExportEccSigningKeyPair(S), j = K.publicKey, L = K.privateKey, I = R.privateKey, G = R.publicKey, W = await c.generateAesKey(), z = Oa(
        c,
        W
      ), U = await c.context.getUserPublicKeyContext(g), X = await c.signData(
        j,
        I,
        U,
        await ye(t)
      ), J = await c.appendSignatureAndMetadata(
        j,
        X,
        c.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG,
        U
      ), q = await c.encryptAsymmetric(
        z,
        j,
        m,
        M
      );
      let ne = q.encryptedText;
      const ee = c.context.getUserKeyKekContextForUser(m), ie = await c.signData(
        q.keyEncryptionKey,
        I,
        ee,
        await ye(t)
      );
      let D = await c.appendSignatureAndMetadata(
        q.keyEncryptionKey,
        ie,
        c.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG,
        ee
      );
      const d = [];
      for (const te of x) {
        if (await c.verifyMemberPublicKey(
          t,
          te.memberPublicKey,
          ht.RECOVER_USER,
          null,
          i,
          te.orgMemberId,
          te.memberStatus,
          te.appPublicKey,
          null,
          null,
          // Members in one org can be spread across apps, and this session holds only its own
          // app's keys. Without the server-sent keys, recovery fails on the first member who
          // registered somewhere else.
          $s(c, te)
        ), !te.memberSigningPublicKey)
          throw new Error("Member signing public key is required for user recovery");
        await c.verifyMessageForPublicKeyTag(
          t,
          te.backdoorMemberPrivateKey_kek,
          te.memberSigningPublicKey.split(Pe)[0],
          c.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG
        );
        const ae = await c.decryptAsymmetric(
          te.backdoorMemberPrivateKey,
          r,
          te.backdoorMemberPrivateKey_kek.split(Pe)[0],
          te.orgMemberId,
          M
        ), pe = await c.encryptAsymmetric(
          ae,
          j,
          m,
          M
        ), ve = await c.context.getUserPrivateKeyOuterKekContext(
          g
        ), T = await c.signData(
          pe.keyEncryptionKey,
          I,
          ve,
          await ye(t)
        ), N = await c.appendSignatureAndMetadata(
          pe.keyEncryptionKey,
          T,
          c.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG,
          ve
        );
        d.push({
          orgMemberId: te.orgMemberId,
          recoveredMemberPrivateKey: pe.encryptedText,
          recoveredMemberPrivateKey_kek: N
        });
      }
      const v = await c.getFromStorage(
        t,
        P.ADMIN_SIGNING_PUBLIC_KEY
      );
      if (!v)
        throw new Error("Admin signing public key not found");
      if (!await c.verifyMessageForPublicKeyTag(
        t,
        A,
        c.getMessageFromSignatureString(v),
        c.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG
      ))
        throw new Error(
          "Signature verification failed for target user passphrase kek"
        );
      const b = await c.decryptAsymmetric(
        p,
        s,
        A.split(Pe)[0],
        g,
        M
      ), C = await c.aeadEncryptWithPasscode(
        L,
        b,
        h,
        m
      ), _ = await c.encryptAsymmetric(
        I,
        j,
        m,
        M
      ), Q = await c.derivePbkdf2Encoded(
        b,
        f
      ), O = await c.aeadEncryptWithAssociatedData(
        Z.APPROVED,
        "lms" + i,
        o
      ), F = await c.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), Y = await c.signData(
        n,
        u,
        c.context.getTransactionIdContext(n, Z.APPROVED, be.RECOVER_USER, i, F),
        await ye(t)
      );
      l = await c.appendSignatureAndMetadata(
        l,
        Y,
        c.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        c.context.getTransactionIdContext(n, Z.APPROVED, be.RECOVER_USER, i, F)
      );
      const $ = await c.getFromStorage(
        t,
        P.MEMBER_ID
      );
      if (!$)
        throw new Error("Member ID not found");
      await Ae.completeUserAccountRecovery(t, {
        transactionId: n,
        targetUserId: m,
        recoveredUserPublicKey: J,
        recoveredUserSigningPublicKey: G,
        recoveredUserSigningPrivateKey: _.encryptedText,
        recoveredUserSigningPrivateKey_kek: _.keyEncryptionKey,
        recoveredUserPrivateKey: C,
        authPassphraseHash: Q,
        recoveredUserKey: ne,
        recoveredUserKey_kek: D,
        recoveredMemberPrivateKeys: d,
        lmsTransactionKey: o,
        transactionStatus: O,
        signedTransactionId: l,
        signingMemberId: $,
        userAuthSalt: f,
        userKeySalt: h
      });
    } catch (u) {
      throw console.error("Error in transferUserAccountRecovery:", u), u;
    }
  }
  /**
   * Get member approval data for transactions
   * Handles SECURITY_ADMIN role check and prepares encryption keys and backdoor private key parts
   *
   * @param sessionId - Session ID for storage access
   * @param memberPrivateKey - Member's private key
   * @param adminPrivateKey - Admin's private key
   * @param internal - Bayun internal API
   * @returns Promise<{error: boolean, symmetricEncryptedBackdoorPrivateKeyPart: string | null, transactionEncryptionKeyRequests: BackendTransactionEncryptionKeyRequest[] | null}>
   */
  static async getMemberApproval(t, r, s, n) {
    try {
      const i = await n.getFromStorage(
        t,
        P.ORG_NAME
      );
      if (!i)
        throw new Error("Org name not found");
      if (await ri(t, n))
        return {
          error: !1,
          symmetricEncryptedBackdoorPrivateKeyPart: null,
          backdoorSigningPrivateKeyPart: null,
          transactionEncryptionKeyRequests: null
        };
      let o = await ti(
        t,
        n
      ), c = null;
      if (!o)
        try {
          const [w, y] = await Promise.all([
            n.getFromStorage(t, P.MEMBER_ID),
            n.getFromStorage(t, P.ORG_MEMBER_ID)
          ]);
          c = await _e(
            t,
            i,
            n
          );
          const p = (w ?? "").toString().trim(), A = (y ?? "").toString().trim();
          o = c.some(
            (f) => p.length > 0 && f.memberId === p || A.length > 0 && f.orgMemberId === A
          );
        } catch {
        }
      if (!o)
        return {
          error: !1,
          symmetricEncryptedBackdoorPrivateKeyPart: null,
          backdoorSigningPrivateKeyPart: null,
          transactionEncryptionKeyRequests: null
        };
      const l = ce();
      if (!l)
        throw new Error("Base URL not found in cookies");
      const u = await n.generateAesKey();
      if (c || (c = await _e(
        t,
        i,
        n
      )), !c || c.length === 0)
        return {
          error: !0,
          symmetricEncryptedBackdoorPrivateKeyPart: null,
          backdoorSigningPrivateKeyPart: null,
          transactionEncryptionKeyRequests: null
        };
      const m = await wt(
        t,
        u,
        c,
        s,
        r,
        i,
        n
      ), g = await rt(
        t,
        l,
        r,
        null,
        // transactionId is null for new transactions
        u,
        n
      );
      return {
        error: !1,
        symmetricEncryptedBackdoorPrivateKeyPart: g.backdoorPrivateKeyPart,
        backdoorSigningPrivateKeyPart: g.backdoorSigningPrivateKeyPart,
        transactionEncryptionKeyRequests: m
      };
    } catch (i) {
      return console.error("Error getting member approval:", i), {
        error: !0,
        symmetricEncryptedBackdoorPrivateKeyPart: null,
        backdoorSigningPrivateKeyPart: null,
        transactionEncryptionKeyRequests: null
      };
    }
  }
}
async function wt(a, t, r, s, n, i, o) {
  const c = Oa(
    o,
    t
  ), l = [], u = await Re(a), m = await St(a), g = await we(a);
  for (const w of r) {
    const y = w.orgMemberId, p = w.memberPublicKey;
    let A = null, f = null;
    try {
      const h = await o.encryptAsymmetric(
        c,
        p,
        y,
        g
      );
      if (h) {
        A = h.encryptedText, f = h.keyEncryptionKey;
        const x = await o.signData(
          f,
          u,
          Xe.getContextForTransactionEncryptionKeyKek(
            i,
            y
          ),
          await ye(a)
        );
        f = await o.appendSignatureAndMetadata(
          f,
          x,
          Pr,
          Xe.getContextForTransactionEncryptionKeyKek(
            i,
            y
          )
        );
        let M;
        !w.trustedMemberPublicKeySignature || w.trustedMemberPublicKeySignature.trim() === "" ? M = await o.signDataAndAppendSignatureWithMetadata(
          w.memberPublicKey,
          m,
          await o.context.getMemberPublicKeyContext(
            i,
            w.orgMemberId
          ),
          o.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
          await ye(a),
          a
        ) : M = w.trustedMemberPublicKeySignature, l.push({
          transactionEncryptionKey: A,
          transactionEncryptionKey_kek: f,
          orgMemberId: y,
          trusteeSignedMemberPublicKey: M
        });
      }
    } catch (h) {
      throw console.error(
        `Error processing encryption for member ${y}:`,
        h
      ), h;
    }
  }
  return l;
}
async function rt(a, t, r, s, n, i) {
  var o;
  try {
    const c = await i.getFromStorage(
      a,
      P.ORG_MEMBER_ID
    );
    let l = null;
    if (n != null && s == null)
      l = n;
    else {
      let w;
      try {
        w = await Ae.getApprovalTransactionKeyDetail(
          a,
          s
        );
      } catch (y) {
        throw Me.isAxiosError(y) && ((o = y.response) == null ? void 0 : o.status) === 404 ? new Error(
          "No approval transaction key detail found for transactionId: " + s
        ) : y;
      }
      if (!await i.retrieveAndverifyLastSignature(
        a,
        w.transactionEncryptionKey_kek,
        { tag: i.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
      ))
        throw new Error(
          "Transaction encryption key kek part signature verification failed"
        );
      l = await i.decryptAsymmetric(
        w.transactionEncryptionKey,
        r,
        w.transactionEncryptionKey_kek,
        c,
        await we(a)
      );
    }
    const u = await tr(
      a,
      r,
      c,
      i
    ), m = await i.aeadEncryptWithAssociatedData(
      u.backdoorPrivateKeyPart,
      c,
      l
    );
    let g = "";
    return u.backdoorSigningPrivateKeyPart && (g = await i.aeadEncryptWithAssociatedData(
      u.backdoorSigningPrivateKeyPart,
      c,
      l
    )), { backdoorPrivateKeyPart: m, backdoorSigningPrivateKeyPart: g };
  } catch (c) {
    throw console.error(
      "Error getting symmetric key encrypted backdoor private key part:",
      c
    ), c;
  }
}
async function Ma(a, t, r, s, n) {
  return (await tr(
    a,
    r,
    s,
    n
  )).backdoorPrivateKeyPart;
}
async function tr(a, t, r, s) {
  try {
    const n = await Ae.getBackdoorPrivateKeyPart(a), i = await Rn(
      a,
      n.backdoorPrivateKeyPart,
      n.backdoorPrivateKeyPart_kek,
      t,
      r,
      s,
      "Backdoor private key kek part signature verification failed",
      "Failed to decrypt backdoor private key part"
    );
    let o = null;
    return n.backdoorSigningPrivateKeyPart && n.backdoorSigningPrivateKeyPart_kek && (o = await Rn(
      a,
      n.backdoorSigningPrivateKeyPart,
      n.backdoorSigningPrivateKeyPart_kek,
      t,
      r,
      s,
      "Backdoor signing private key kek part signature verification failed",
      "Failed to decrypt backdoor signing private key part"
    )), { backdoorPrivateKeyPart: i, backdoorSigningPrivateKeyPart: o };
  } catch (n) {
    throw console.error("Error getting decrypted backdoor private key part:", n), n;
  }
}
async function Rn(a, t, r, s, n, i, o, c) {
  if (!await i.retrieveAndverifyLastSignature(a, r, {
    tag: i.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG
  }))
    throw new Error(o);
  const l = r.split(Pe)[0] || r, u = await i.decryptAsymmetric(
    t,
    s,
    l,
    n,
    await we(a)
  );
  if (!u)
    throw new Error(c);
  return u;
}
async function _e(a, t, r) {
  try {
    const s = await Ae.getSecurityAdminPublicKeys(a), n = s.securityAdminMemberPublicKeys, i = s.backdoorPublicKey, o = s.backdoorSigningPublicKey;
    if (!o)
      throw new Error("Backdoor signing public key is required");
    if (!await r.retrieveAndverifyLastSignature(
      a,
      i,
      { tag: r.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
    ))
      throw new Error("Backdoor public key signature verification failed");
    if (!await r.retrieveAndverifyLastSignature(
      a,
      o,
      { tag: r.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
    ))
      throw new Error("Backdoor signing public key signature verification failed");
    for (const c of n) {
      if (!await r.retrieveAndverifyLastSignature(
        a,
        c.memberId,
        { tag: r.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
      ))
        throw console.error("Member ID signature verification failed"), new Error("Member ID signature verification failed");
      c.memberId = c.memberId.split("$")[0], await r.verifyMemberPublicKey(
        a,
        c.memberPublicKey,
        ht.TRANSACTION,
        c.trustedMemberPublicKeySignature,
        t,
        c.orgMemberId,
        ge.SECURITY_ADMIN,
        null,
        o.split(Pe)[0]
      ), c.memberPublicKey = c.memberPublicKey.split("$")[0];
    }
    return n;
  } catch (s) {
    throw console.error(
      "Error fetching and verifying security admin member public keys:",
      s
    ), s;
  }
}
async function Dn(a, t, r, s, n, i, o, c) {
  const l = await c.encryptAsymmetric(
    t,
    r,
    s,
    o
  );
  if (!l)
    throw new Error(
      `Failed to encrypt backdoor signing private key part for member ${s}`
    );
  const u = await c.context.getBackdoorSigningPrivateKeyPartKekContext(
    n,
    s
  ), m = await c.signData(
    l.keyEncryptionKey,
    i,
    u,
    await ye(a)
  ), g = await c.appendSignatureAndMetadata(
    l.keyEncryptionKey,
    m,
    c.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
    u
  );
  return { encrypted: l.encryptedText, kek: g };
}
async function Pa(a, t, r, s, n, i, o, c, l) {
  const u = [], m = t.length, g = await Re(a), w = await St(a), y = await l.getFromStorage(
    a,
    P.ADMIN_PUBLIC_KEY
  ), p = await we(a);
  try {
    if (c > 1) {
      const A = await l.splitUsingSSSDynamic(
        r,
        m,
        c
      ), f = await l.splitUsingSSSDynamic(
        s,
        m,
        c
      );
      for (let h = 0; h < m; h++) {
        const x = t[h], M = A.get(
          `${h + 1}`
        ), S = x.orgMemberId, K = await l.encryptAsymmetric(
          await l.convertArrayBufferToBase64String(
            M
          ),
          x.memberPublicKey,
          S,
          p
        );
        if (!K)
          throw new Error(
            `Failed to encrypt backdoor private key part for member ${S}`
          );
        let R = K.encryptedText, j = K.keyEncryptionKey;
        const L = await l.signData(
          j,
          g,
          await l.context.getBackdoorPrivateKeyPartKekContext(
            o,
            S
          ),
          await ye(a)
        );
        j = await l.appendSignatureAndMetadata(
          j,
          L,
          l.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          await l.context.getBackdoorPrivateKeyPartKekContext(
            o,
            S
          )
        );
        const I = o + S, G = await l.encryptAsymmetric(
          String(h + 1),
          y,
          I,
          p
        );
        if (!G)
          throw new Error(`Failed to encrypt index for member ${S}`);
        let W = null;
        if (!x.trustedMemberPublicKeySignature || x.trustedMemberPublicKeySignature.trim() === "") {
          const U = await l.context.getMemberPublicKeyContext(
            o,
            x.orgMemberId
          );
          W = await l.signDataAndAppendSignatureWithMetadata(
            x.memberPublicKey,
            w,
            U,
            l.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
            await ye(a),
            a
          );
        } else
          W = x.trustedMemberPublicKeySignature;
        const z = await Dn(
          a,
          await l.convertArrayBufferToBase64String(
            f.get(`${h + 1}`)
          ),
          x.memberPublicKey,
          S,
          o,
          g,
          p,
          l
        );
        u.push({
          backdoorPrivateKeyPart: R,
          backdoorPrivateKeyPart_kek: j,
          backdoorSigningPrivateKeyPart: z.encrypted,
          backdoorSigningPrivateKeyPart_kek: z.kek,
          orgMemberId: S,
          index: G.encryptedText,
          index_kek: G.keyEncryptionKey,
          trusteeSignedMemberPublicKey: W
        });
      }
    } else
      for (let A = 0; A < m; A++) {
        const f = t[A], h = f.orgMemberId, x = await l.encryptAsymmetric(
          r,
          f.memberPublicKey,
          h,
          p
        );
        if (!x)
          throw new Error(
            `Failed to encrypt backdoor private key for member ${h}`
          );
        const M = o + h, S = await l.encryptAsymmetric(
          String(A + 1),
          y,
          M,
          p
        );
        if (!S)
          throw new Error(`Failed to encrypt index for member ${h}`);
        let K = null;
        if (!f.trustedMemberPublicKeySignature || f.trustedMemberPublicKeySignature.trim() === "") {
          const I = await l.context.getMemberPublicKeyContext(
            o,
            f.orgMemberId
          );
          K = await l.signDataAndAppendSignatureWithMetadata(
            f.memberPublicKey,
            w,
            I,
            l.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
            await ye(a),
            a
          );
        } else
          K = f.trustedMemberPublicKeySignature;
        let R = x.keyEncryptionKey;
        const j = await l.signData(
          R,
          g,
          await l.context.getBackdoorPrivateKeyPartKekContext(
            o,
            h
          ),
          await ye(a)
        );
        R = await l.appendSignatureAndMetadata(
          R,
          j,
          l.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          await l.context.getBackdoorPrivateKeyPartKekContext(
            o,
            h
          )
        );
        const L = await Dn(
          a,
          s,
          f.memberPublicKey,
          h,
          o,
          g,
          p,
          l
        );
        u.push({
          backdoorPrivateKeyPart: x.encryptedText,
          backdoorPrivateKeyPart_kek: R,
          backdoorSigningPrivateKeyPart: L.encrypted,
          backdoorSigningPrivateKeyPart_kek: L.kek,
          orgMemberId: h,
          index: S.encryptedText,
          index_kek: S.keyEncryptionKey,
          trusteeSignedMemberPublicKey: K
        });
      }
    return u;
  } catch (A) {
    throw console.error("Error getting encrypted backdoor private key parts:", A), A;
  }
}
function Jl(a) {
  return a.includes("PRIVATE KEY-----");
}
async function Zl(a, t, r, s, n, i, o, c, l) {
  const u = r.filter(
    (p) => p.backdoorSigningPrivateKeyPart
  );
  if (u.length === 0)
    throw new Error("Backdoor signing private key share is required");
  let m = c;
  if (!m) {
    const p = await Ae.getApprovalTransactionKeyDetail(a, s);
    if (!await l.retrieveAndverifyLastSignature(
      a,
      p.transactionEncryptionKey_kek,
      { tag: l.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error(
        "Transaction encryption key kek part signature verification failed"
      );
    m = await l.decryptAsymmetric(
      p.transactionEncryptionKey,
      t,
      p.transactionEncryptionKey_kek,
      n,
      await we(a)
    );
  }
  if (!m)
    throw new Error("Failed to decrypt transaction encryption key");
  if (u.length === 1) {
    const p = await l.aeadDecryptWithAssociatedData(
      u[0].backdoorSigningPrivateKeyPart,
      u[0].orgMemberId,
      m
    );
    if (!p || !Jl(p))
      throw new Error("Backdoor signing private key share is required");
    return p;
  }
  const g = /* @__PURE__ */ new Map(), w = await we(a);
  for (const p of u) {
    const A = await l.aeadDecryptWithAssociatedData(
      p.backdoorSigningPrivateKeyPart,
      p.orgMemberId,
      m
    ), f = A ? await l.convertBase64StringToArrayBuffer(A) : new ArrayBuffer(0), h = o + p.orgMemberId, x = await l.decryptAsymmetric(
      p.index,
      i,
      p.index_kek,
      h,
      w
    );
    g.set(parseInt(x, 10), new Uint8Array(f));
  }
  const y = await l.joinUsingSSS(g);
  if (!y)
    throw new Error("Failed to combine backdoor signing private key parts");
  return y.trim();
}
const _l = "Transaction has not collected the minimum number of approvals required";
function $l(a) {
  var r;
  if (!Me.isAxiosError(a))
    return !1;
  const t = (r = a.response) == null ? void 0 : r.data;
  return (t == null ? void 0 : t.errorMessage) === _l;
}
async function or(a, t, r, s, n, i, o, c, l, u, m, g, w) {
  const y = se();
  if (!y)
    throw new Error("Internal not found");
  const p = await we(a), A = await y.decryptAsymmetric(
    t.minimumApprovalCount,
    m,
    t.minimumApprovalCount_kek,
    l,
    p
  );
  let f = "";
  t.newMinimumApprovalCount && t.newMinimumApprovalCount.trim() !== "" && (f = await y.decryptAsymmetric(
    t.newMinimumApprovalCount,
    m,
    t.newMinimumApprovalCount_kek,
    l,
    p
  ));
  const h = Number(A);
  let x;
  try {
    x = await Ae.getAllBackdoorPrivateKeyParts(a, r);
  } catch (S) {
    if ($l(S))
      return;
    throw S;
  }
  const M = x.length;
  if (M === 0)
    throw new Error("No backdoor private key parts found for transaction");
  if (Number.isFinite(h) && M >= h) {
    let S;
    if (x.length === 1 ? S = await y.aeadDecryptWithAssociatedData(
      x[0].backdoorPrivateKeyPart,
      x[0].orgMemberId,
      i
    ) : S = await ed(
      a,
      o,
      x,
      r,
      c,
      m,
      l
    ), !await y.getFromStorage(
      a,
      P.ADMIN_PUBLIC_KEY
    ))
      throw new Error("Admin public key not found");
    const j = w == be.PROMOTE_ADMIN || w == be.DEMOTE_SECURITY_ADMIN || w == be.EDIT_MINIMUM_APPROVAL_COUNT ? await Zl(
      a,
      o,
      x,
      r,
      c,
      m,
      l,
      i,
      y
    ) : "";
    if (w == be.PROMOTE_ADMIN) {
      await yt.promoteAdmin(
        a,
        t.targetOrgMemberId,
        S,
        j,
        r,
        f,
        A,
        s,
        m,
        o,
        y,
        g
      );
      return;
    } else if (w == be.DEMOTE_SECURITY_ADMIN) {
      await yt.demoteSecurityAdmin(
        a,
        t.targetOrgMemberId,
        S,
        j,
        r,
        f,
        A,
        s,
        m,
        o,
        y,
        g
      );
      return;
    } else if (w == be.EDIT_MINIMUM_APPROVAL_COUNT) {
      await ni(
        a,
        S,
        j,
        r,
        Number(f),
        s,
        m,
        o,
        y,
        g
      );
      return;
    } else if (w == be.ADD_GROUP_PARTICIPANT) {
      await Ft.addGroupParticipant(
        a,
        t,
        S,
        n,
        o,
        m,
        l,
        y,
        g
      );
      return;
    } else if (w == be.TRANSFER_LOCK_BOX) {
      await nt.transferMemberPrivateKey(
        a,
        t,
        S,
        m,
        r,
        o,
        l,
        n,
        y,
        g
      );
      return;
    } else if (w == be.RECOVER_USER) {
      await nt.transferUserAccountRecovery(
        a,
        S,
        m,
        r,
        l,
        n,
        y,
        g
      );
      return;
    } else
      throw new Error("Invalid transaction label");
  }
}
async function ed(a, t, r, s, n, i, o) {
  const c = se();
  if (!c)
    throw new Error("Internal not found");
  const l = await Ae.getApprovalTransactionKeyDetail(a, s), u = await we(a);
  let m = "";
  if (l) {
    if (!await c.retrieveAndverifyLastSignature(
      a,
      l.transactionEncryptionKey_kek,
      { tag: c.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error(
        "Transaction encryption key kek part signature verification failed"
      );
    m = await c.decryptAsymmetric(
      l.transactionEncryptionKey,
      t,
      l.transactionEncryptionKey_kek,
      n,
      u
    );
  }
  if (!m)
    throw new Error("Failed to decrypt transaction encryption key");
  const g = /* @__PURE__ */ new Map();
  for (let w = 0; w < r.length; w++) {
    const y = r[w], p = await c.aeadDecryptWithAssociatedData(
      y.backdoorPrivateKeyPart,
      y.orgMemberId,
      m
    );
    let A;
    p ? A = await c.convertBase64StringToArrayBuffer(p) : A = new ArrayBuffer(0);
    const f = o + y.orgMemberId, h = await c.decryptAsymmetric(
      y.index,
      i,
      y.index_kek,
      f,
      u
    ), x = parseInt(h, 10);
    g.set(
      x,
      new Uint8Array(A)
    );
  }
  try {
    const w = await c.joinUsingSSS(
      g
    );
    if (!w)
      throw new Error("Failed to combine backdoor private key parts");
    return w.trim();
  } catch (w) {
    throw new Error(
      `Failed to combine backdoor private key parts: ${w instanceof Error ? w.message : String(w)}`
    );
  }
}
async function td(a, t, r, s, n, i, o, c) {
  try {
    const l = await o.decryptAsymmetric(
      t.minimumApprovalCount,
      n,
      t.minimumApprovalCount_kek,
      s,
      await we(a)
    ), u = await o.decryptAsymmetric(
      t.newMinimumApprovalCount,
      n,
      t.newMinimumApprovalCount_kek,
      s,
      await we(a)
    );
    if (l == 1) {
      const m = await o.getFromStorage(
        a,
        P.ORG_MEMBER_ID
      ), g = await tr(
        a,
        r,
        m,
        o
      ), w = await Be(o, a);
      await ni(
        a,
        g.backdoorPrivateKeyPart,
        g.backdoorSigningPrivateKeyPart || "",
        t.transactionId,
        u,
        w,
        n,
        r,
        o,
        c
      );
    }
  } catch (l) {
    throw console.error(
      "Error finalizing edit minimum approval count transaction:",
      l
    ), l;
  }
}
async function ni(a, t, r, s, n, i, o, c, l, u) {
  try {
    const m = await l.getFromStorage(
      a,
      P.ORG_NAME
    );
    if (!m)
      throw new Error("Org name not found");
    const g = await Re(a), w = typeof i == "string" ? l.asRawKey(i) : i;
    if (!w)
      throw new Error("Org key not found or invalid");
    const y = await _e(
      a,
      m,
      l
    );
    if (!y || y.length === 0)
      throw new Error("No security admin public keys found");
    const p = await Pa(
      a,
      y,
      t,
      r,
      o,
      c,
      m,
      n,
      l
    ), A = await l.generateHMacHash(
      w,
      "lms" + m
    ), f = await l.aeadEncryptWithAssociatedData(
      Z.COMPLETED,
      "lms" + m,
      A
    ), h = await l.getFromStorage(
      a,
      P.ORG_MEMBER_ID
    ), x = await l.signData(
      s,
      g,
      l.context.getTransactionIdContext(s, Z.COMPLETED, be.EDIT_MINIMUM_APPROVAL_COUNT, m, h),
      await ye(a)
    );
    u = await l.appendSignatureAndMetadata(
      u,
      x,
      l.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      l.context.getTransactionIdContext(s, Z.COMPLETED, be.EDIT_MINIMUM_APPROVAL_COUNT, m, h)
    );
    const M = await l.aeadEncryptWithAssociatedData(
      String(n),
      m,
      w
    ), S = await Wl(a, l), { signedSettings: K, settingLastUpdatedAt: R } = await xa(
      a,
      l,
      g,
      n
    );
    await Ae.completeEditMinimumApprovalCount(a, {
      transactionId: s,
      backdoorPrivateKeyPartsRequest: p,
      lmsTransactionKey: A,
      transactionStatus: f,
      newMinimumApprovalCount: M,
      newMinimumApprovalCountPlain: Number(n),
      signingMemberId: S,
      signedTransactionId: u,
      signedSettings: K,
      settingLastUpdatedAt: R
    }), console.log(
      "Edit minimum approval count transaction completed successfully"
    );
  } catch (m) {
    throw console.error(
      "Error completing edit minimum approval count transaction:",
      m
    ), m;
  }
}
class ft {
  static normalizeApplicationListResponse(t) {
    const r = t && typeof t == "object" ? t : {};
    return {
      applicationResponse: Array.isArray(r.applicationResponse) ? r.applicationResponse : [],
      orgApplicationResponse: Array.isArray(r.orgApplicationResponse) ? r.orgApplicationResponse : []
    };
  }
  /**
   * Fetch application list for a specific member
   */
  static async fetchApplicationList(t) {
    try {
      const r = await ue(t).get(
        ce() + "lms/admin/applicationList"
      );
      return ft.normalizeApplicationListResponse(r.data);
    } catch (r) {
      throw r;
    }
  }
  /**
   * Get all org applications (from orgApplicationResponse)
   */
  static async getAllOrgApplications(t) {
    try {
      return (await this.fetchApplicationList(t)).orgApplicationResponse || [];
    } catch (r) {
      throw r;
    }
  }
  /**
   * Get member-specific applications (from applicationResponse)
   */
  static async getMemberApplications(t) {
    try {
      return (await this.fetchApplicationList(t)).applicationResponse || [];
    } catch (r) {
      throw r;
    }
  }
  /**
   * Approve an application
   */
  static async approveOrgApplication(t, r, s) {
    try {
      await ue(t).post(
        ce() + "lms/admin/updateOrgApplicationStatus",
        {
          appId: r,
          status: "Approved",
          signedAppId: s
        }
      );
    } catch (n) {
      throw n;
    }
  }
  /**
   * Apps and salts for a member.
   *
   * With no orgMemberId, the server returns the logged-in member. Lockbox
   * acceptance must pass the transferred member: the new passcode is stored on
   * that member, and the logged-in user often has no passcode of their own.
   */
  static async getMemberApps(t, r) {
    var s, n;
    try {
      const i = r == null ? void 0 : r.trim(), o = await ue(t).get(
        ce() + "lms/admin/twofa/memberApps",
        i ? { params: { orgMemberId: i } } : void 0
      );
      if (i && ((n = (s = o.data) == null ? void 0 : s.orgMemberId) == null ? void 0 : n.trim()) !== i)
        throw new Error(
          "Could not load the transferred member's apps for the new passcode"
        );
      return o.data;
    } catch (i) {
      throw i;
    }
  }
  /**
   * Link an application
   */
  static async linkApplication(t, r, s, n, i, o, c, l, u, m, g, w, y) {
    try {
      const p = {
        appId: r,
        memberAppId: n,
        memberAppLockBoxRequest: {
          memberAppId: s,
          memberPrivateKey: i,
          memberPrivateKeyInner_kek: o,
          memberPrivateKeyOuter_kek: c
        },
        adminEncryptedStatisticsKey: l,
        adminEncryptedStatisticsKey_kek: u,
        lmsEncryptedStatisticsKey: m,
        signedMemberAppPublicKey: g,
        encryptionCount: w,
        decryptionCount: y
      };
      await ue(t).post(
        ce() + "lms/admin/linkApplication",
        p
      );
    } catch (p) {
      throw p;
    }
  }
  /**
   * Reject an application
   */
  static async rejectOrgApplication(t, r) {
    try {
      await ue(t).post(
        ce() + "lms/admin/updateOrgApplicationStatus",
        {
          appId: r,
          status: "Rejected"
        }
      );
    } catch (s) {
      throw s;
    }
  }
}
class Ae {
  // ========== Pure HTTP API Methods (used internally and by TransactionService) ==========
  static normalizeApprovalTransactionStatus(t) {
    const { signedTransactionID: r, signed_transaction_id: s, ...n } = t, i = String(n.transactionId || ""), o = n.signedTransactionId || r || s || (i.includes(Pe) ? i : "");
    return {
      ...n,
      transactionId: i.includes(Pe) ? i.split(Pe)[0] : i,
      signedTransactionId: o
    };
  }
  static async getEncryptedMemberPrivateKey(t, r, s, n, i, o, c) {
    const l = await se(), u = await we(t);
    let m = "", g = null, w = null;
    if (i === st.TWO_FACTOR_AUTHENTICATION_WITH_PASSPHRASE || i === st.TWO_FACTOR_AUTHENTICATION_WITHOUT_PASSPHRASE) {
      const y = await l.encryptAsymmetric(
        r,
        n,
        c,
        u
      );
      if (m = y.encryptedText, g = y.keyEncryptionKey, !s || !o)
        throw new Error(
          "User credentials missing for member private key encryption"
        );
      const p = await l.encryptAsymmetric(
        m,
        s,
        o,
        u
      );
      m = p.encryptedText, w = p.keyEncryptionKey;
    } else if (i === st.SINGLE_FA_WITH_PASSCODE) {
      const y = await l.encryptAsymmetric(
        r,
        n,
        c,
        u
      );
      m = y.encryptedText, g = y.keyEncryptionKey;
    } else {
      if (!s || !o)
        throw new Error(
          "User credentials missing for member private key encryption"
        );
      const y = await l.encryptAsymmetric(
        r,
        s,
        o,
        u
      );
      m = y.encryptedText, w = y.keyEncryptionKey;
    }
    return {
      encryptedMemberPrivateKey: m,
      memberPrivateKeyInnerDEK: g,
      memberPrivateKeyOuterDEK: w
    };
  }
  /**
   * Get admin sensitive data: the admin encryption private key, its KEK, and any escrowed
   * admin or backdoor signing private keys for this member.
   * Pure API call - no decryption or verification
   */
  static async getAdminSensitiveData(t) {
    const r = ce();
    if (!r)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${r}lms/admin/adminSensitiveData`
    )).data;
  }
  /**
   * Initiate a transaction on the server and get a transactionId.
   * Matches backend: GET /admin/initiateTransaction
   */
  static async initiateTransaction(t) {
    const r = ce();
    if (!r)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${r}lms/admin/initiateTransaction`
    )).data;
  }
  /**
   * Get minimum approval count
   * Pure API call
   */
  static async getMinimumApprovalCount(t) {
    const r = ce();
    if (!r)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${r}lms/admin/minimumApprovalCount`
    )).data;
  }
  /**
   * Get security admin member public keys
   * Pure API call - no verification
   */
  static async getSecurityAdminPublicKeys(t) {
    const r = ce();
    if (!r)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${r}lms/admin/securityAdminMemberPublicKeys`
    )).data;
  }
  /**
   * Get backdoor private key part for member
   * Pure API call - no decryption or verification
   */
  static async getBackdoorPrivateKeyPart(t) {
    const r = ce();
    if (!r)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${r}lms/admin/backdoorPrivateKeyPartForMember`
    )).data;
  }
  /**
   * Get backdoor member private key for lockbox transfer
   */
  static async getBackdoorMemberPrivateKey(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).post(
      `${s}lms/admin/backdoorMemberPrivateKey`,
      r
    )).data;
  }
  static async getAllMembersBackdoorEncryptedPrivateKeys(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${s}lms/admin/userAllMembersBackdoorEncryptedPrivateKeys`,
      { params: { transactionId: r } }
    )).data || [];
  }
  /**
   * Transfer member private key for lockbox transfer transaction
   * Pure API call - no decryption or verification
   */
  static async transferMemberPrivateKey(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    await ue(t).post(`${s}lms/admin/transferMemberPrivateKey`, r);
  }
  /**
   * Get transferred member private key by transaction id.
   */
  static async getTransferredMemberPrivateKey(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${s}lms/admin/transferredMemberPrivateKey`,
      { params: { transactionId: r } }
    )).data;
  }
  /**
   * Complete lockbox transfer by target owner acceptance.
   * Uses admin endpoint that accepts transaction id, source owner id, and optional passcode.
   */
  static async completeLockBoxTransfer(t, r) {
    var d, v;
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    const n = se();
    if (!n)
      throw new Error("Internal not found");
    if (!t)
      throw new Error("Session ID is required");
    const i = r.sourceOrgMemberId || r.sourceCompanyMemberId;
    if (!i)
      throw new Error("Source org member id is required");
    const o = await n.getFromStorage(
      t,
      P.MEMBER_PRIVATE_KEY
    ), c = await ft.getMemberApps(
      t,
      r.passcode ? i : void 0
    );
    for (const b of c.memberApps || []) {
      if (!await n.retrieveAndverifyLastSignature(
        t,
        b.memberAppId,
        { tag: n.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
      ))
        throw new Error("Member app id signature verification failed");
      b.memberAppId = b.memberAppId.split(Pe)[0];
    }
    const l = [], u = await Ae.getTransferredMemberPrivateKey(
      t,
      r.transactionId
    ), m = await n.getFromStorage(
      t,
      P.ADMIN_SIGNING_PUBLIC_KEY
    );
    if (!m)
      throw new Error("Admin signing public key not found");
    if (!await n.verifyMessageForPublicKeyTag(
      t,
      u.transferredMemberPrivateKey_kek,
      n.getMessageFromSignatureString(m),
      n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG
    ))
      throw new Error(
        "Signature verification failed for transferred member private key kek"
      );
    u.transferredMemberPrivateKey_kek = u.transferredMemberPrivateKey_kek.split(
      Pe
    )[0];
    const g = await n.getFromStorage(
      t,
      P.ORG_MEMBER_ID
    );
    if (!g)
      throw new Error("Org member id not found");
    const w = await n.decryptAsymmetric(
      u.transferredMemberPrivateKey,
      o,
      u.transferredMemberPrivateKey_kek,
      g,
      await we(t)
    );
    let y = "";
    if (u.transferredMemberSigningPrivateKey && u.transferredMemberSigningPrivateKey_kek) {
      let b = u.transferredMemberSigningPrivateKey_kek;
      if (!await n.verifyMessageForPublicKeyTag(
        t,
        b,
        n.getMessageFromSignatureString(m),
        n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG
      ))
        throw new Error(
          "Signature verification failed for transferred member signing private key kek"
        );
      b = b.split(Pe)[0], y = await n.decryptAsymmetric(
        u.transferredMemberSigningPrivateKey,
        o,
        b,
        g,
        await we(t)
      );
    }
    if (!y)
      throw new Error("Transferred member signing private key is required");
    const p = await n.getFromStorage(
      t,
      P.USER_ID
    ), A = await n.getFromStorage(
      t,
      P.EMAIL_ADDRESS
    ), f = await n.getFromStorage(
      t,
      P.USER_PUBLIC_KEY
    ), h = await n.getFromStorage(
      t,
      P.USER_PRIVATE_KEY
    ), x = await n.getFromStorage(
      t,
      P.USER_SIGNING_PRIVATE_KEY
    );
    let M = null, S = null;
    if (A && p && f && h) {
      const b = Xe.getUserSigningVerificationKeyTag(x, {
        userSigningPublicKeyTag: n.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG
      }), C = await n.encryptAsymmetric(
        w,
        f,
        p,
        await we(t)
      );
      M = C.encryptedText, S = C.keyEncryptionKey;
      const _ = Xe.getContextForMemberPrivateKeyOuterKek(A), Q = await n.signData(
        S,
        x,
        _,
        await ye(t)
      );
      S = await n.appendSignatureAndMetadata(
        S,
        Q,
        b,
        _
      );
    }
    let K = null;
    const R = r.passcode || "", j = (d = c.memberSalts) == null ? void 0 : d.memberAuthSalt, L = (v = c.memberSalts) == null ? void 0 : v.memberKeySalt, I = await n.getFromStorage(
      t,
      P.ORG_NAME
    ), G = await n.getFromStorage(
      t,
      P.MULTI_FACTOR_AUTH
    );
    if (R.length > 0) {
      if (!j || !L)
        throw new Error(
          "Source member salts are required to set the new passcode"
        );
      K = await n.derivePbkdf2Encoded(
        R,
        j
      );
      for (const b of c.memberApps || []) {
        if (!b.createdWithPasscode) continue;
        let C = null, _ = null, Q = null;
        const O = await we(t), F = await ye(t), Y = await n.generateAndExportEccKeyPair(O), $ = await n.generateAndExportEccSigningKeyPair(F), te = await n.aeadEncryptWithPasscode(
          Y.privateKey,
          R,
          L,
          i
        ), ae = await n.aeadEncryptWithPasscode(
          $.privateKey,
          R,
          L,
          i
        ), pe = ss + at + I + i + b.appId, ve = await n.signData(
          Y.publicKey.trim(),
          $.privateKey.trim(),
          pe,
          await ye(t)
        );
        let T = await n.appendSignatureAndMetadata(
          Y.publicKey,
          ve,
          n.signingPublicKeyTags.MEMBER_APP_SIGNING_PUBLIC_KEY_TAG,
          pe
        );
        const N = Xe.getContextForMemberAppPublicKeyLayer2(
          I,
          i,
          b.appId,
          ve
        ), V = await n.signData(
          Y.publicKey,
          y,
          N,
          await ye(t)
        );
        if (T = await n.appendSignatureAndMetadata(
          T,
          V,
          n.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
          N
        ), G !== st.SINGLE_FA_WITH_SECURITY_QUESTIONS && G !== st.SINGLE_FA_WITH_SECURITY_QUESTIONS_AND_PASSPHRASE) {
          const le = await Ae.getEncryptedMemberPrivateKey(
            t,
            w,
            f,
            Y.publicKey,
            G,
            p,
            i
          );
          if (Q = le.encryptedMemberPrivateKey, C = le.memberPrivateKeyInnerDEK, _ = le.memberPrivateKeyOuterDEK, C) {
            const oe = Xe.getContextForMemberPrivateKeyInnerKek(
              I,
              i,
              b.appId
            ), fe = await n.signData(
              C,
              y,
              oe,
              await ye(t)
            );
            C = await n.appendSignatureAndMetadata(
              C,
              fe,
              n.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
              oe
            );
          }
          if (_) {
            if (!A || !h)
              throw new Error(
                "User credentials missing for outer KEK signature"
              );
            const oe = Xe.getUserSigningVerificationKeyTag(
              x,
              {
                userSigningPublicKeyTag: n.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG
              }
            ), fe = Xe.getContextForMemberPrivateKeyOuterKek(A), de = await n.signData(
              _,
              x,
              fe,
              await ye(t)
            );
            _ = await n.appendSignatureAndMetadata(
              _,
              de,
              oe,
              fe
            );
          }
        }
        l.push({
          memberAppId: b.memberAppId,
          memberPrivateKey: Q || "",
          memberPrivateKeyInner_kek: C,
          memberPrivateKeyOuter_kek: _,
          memberAppKeyPairRequest: {
            privateKey: te,
            publicKey: T,
            signingPublicKey: $.publicKey,
            signingPrivateKey: ae
          }
        });
      }
      if (l.length === 0)
        throw new Error(
          "Source member has no passcode applications to update"
        );
    }
    const W = await Be(n, t), z = await n.generateHMacHash(
      W,
      "lms" + I
    ), U = await n.getFromStorage(
      t,
      P.MEMBER_STATUS
    );
    if (!await n.retrieveAndverifyLastSignature(
      t,
      r.signedTransactionId,
      { tag: n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error("Signed transaction ID verification failed");
    let X = null;
    (U === ge.ADMIN || U === ge.SECURITY_ADMIN) && (X = await Oe.getAdminPrivateKey(t));
    const J = X ? await Re(t) : null, q = await St(t), ne = await n.aeadEncryptWithAssociatedData(
      Z.COMPLETED,
      "lms" + I,
      z
    );
    let ee = null;
    J ? (ee = await n.signData(
      r.transactionId,
      J,
      n.context.getTransactionIdContext(
        r.transactionId,
        Z.COMPLETED,
        be.TRANSFER_LOCK_BOX,
        I,
        g
      ),
      await ye(t)
    ), ee = await n.appendSignatureAndMetadata(
      r.signedTransactionId,
      ee,
      n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      n.context.getTransactionIdContext(
        r.transactionId,
        Z.COMPLETED,
        be.TRANSFER_LOCK_BOX,
        I,
        g
      )
    )) : (ee = await n.signData(
      r.transactionId,
      q,
      n.context.getTransactionIdContext(
        r.transactionId,
        Z.COMPLETED,
        be.TRANSFER_LOCK_BOX,
        I,
        g
      ),
      await ye(t)
    ), ee = await n.appendSignatureAndMetadata(
      r.signedTransactionId,
      ee,
      n.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
      n.context.getTransactionIdContext(
        r.transactionId,
        Z.COMPLETED,
        be.TRANSFER_LOCK_BOX,
        I,
        g
      )
    ));
    const ie = {
      transactionId: r.transactionId,
      authPasscodeHash: K || "",
      transactionStatus: ne,
      signedTransactionId: ee,
      lmsTransactionKey: z,
      recreateMemberAppLockBoxRequests: l,
      encryptedMemberPrivateKeySSO: M || "",
      memberPrivateKeyOuterKeyKekSSO: S || ""
    }, D = await Ae.apiCompleteLockBoxTransfer(
      t,
      s,
      ie
    );
    if (D.data && D.data.errorType)
      throw new Error(
        D.data.errorMessage || "Failed to complete lockbox transfer"
      );
    return D.data;
  }
  static async apiCompleteLockBoxTransfer(t, r, s) {
    return ue(t).post(
      `${r}lms/admin/completeLockBoxTransfer`,
      s
    );
  }
  /**
   * Initiate lockbox transfer transaction
   * Pure API call - no orchestration
   */
  static async initiateLockBoxTransferTransaction(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).post(
      `${s}lms/admin/initiateLockBoxTransfer`,
      r
    )).data;
  }
  static async initiateUserAccountRecoveryTransaction(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).post(
      `${s}lms/admin/initiateUserAccountRecovery`,
      r
    )).data;
  }
  static async completeUserAccountRecovery(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).post(
      `${s}lms/admin/completeUserAccountRecovery`,
      r
    )).data;
  }
  /**
   * Get admin-encrypted target user passphrase details for recovery.
   */
  static async getUserAccountRecoveryPassphraseDetails(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).post(
      `${s}lms/admin/userAccountRecoveryPassphraseDetails`,
      r
    )).data;
  }
  /**
   * User recovery authentication salts/details for a transaction.
   * Matches backend:
   * GET /admin/userAccountRecoveryAuthSaltDetailsForTransactionId?transactionId=...
   */
  static async getUserAccountRecoveryAuthSaltDetailsForTransactionId(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${s}lms/admin/userAccountRecoveryAuthSaltDetailsForTransactionId`,
      { params: { transactionId: r } }
    )).data;
  }
  /**
   * Get all backdoor private key parts for a transaction
   * Pure API call - no decryption or verification
   */
  static async getAllBackdoorPrivateKeyParts(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${s}lms/admin/allBackdoorPrivateKeyParts`,
      { params: { transactionId: r } }
    )).data;
  }
  /**
   * Get approval transaction key detail for transaction ID
   * Pure API call - no decryption or verification
   */
  static async getApprovalTransactionKeyDetail(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    return (await ue(t).get(
      `${s}lms/admin/approvalTransactionKeyDetailForTransactionId`,
      { params: { transactionId: r } }
    )).data;
  }
  /**
   * Get approval transaction status
   * Pure API call - returns list of approval transaction statuses
   */
  static async getApprovalTransactionStatus(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    try {
      return ((await ue(t).post(
        `${s}lms/admin/approvalTransactionStatus`,
        {
          orgName: r.orgName,
          lmsTransactionKey: r.lmsTransactionKey
        }
      )).data || []).map(
        Ae.normalizeApprovalTransactionStatus
      );
    } catch (n) {
      throw console.error("Error fetching approval transaction status:", n), n;
    }
  }
  /**
   * Approve a transaction
   * Pure API call - approves a transaction with given parameters
   */
  static async approveTransaction(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    try {
      const n = {
        transactionId: r.transactionId,
        backdoorPrivateKeyPart: r.backdoorPrivateKeyPart,
        backdoorSigningPrivateKeyPart: r.backdoorSigningPrivateKeyPart,
        authPasscodeHash: r.authPasscodeHash,
        memberAppId: r.memberAppId,
        lmsTransactionKey: r.lmsTransactionKey,
        transactionEncryptionKeyRequestList: r.transactionEncryptionKeyRequestList,
        signedTransactionId: r.signedTransactionId
      };
      return r.currentApprovalCount !== void 0 && (n.currentApprovalCount = r.currentApprovalCount), r.minimumApprovalCount !== void 0 && (n.minimumApprovalCount = r.minimumApprovalCount), (await ue(t).post(
        `${s}lms/admin/approveTransaction`,
        n
      )).data;
    } catch (n) {
      throw console.error("Error approving transaction:", n), n;
    }
  }
  /**
   * Decline a transaction
   * Pure API call - declines a transaction with given parameters
   */
  static async declineTransaction(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    try {
      const n = await ue(t).post(
        `${s}lms/admin/declineTransaction`,
        {
          transactionId: r.transactionId,
          lmsTransactionKey: r.lmsTransactionKey,
          transactionStatus: r.transactionStatus,
          signedTransactionId: r.signedTransactionId
        }
      );
      if (n.data && n.data.errorType)
        throw new Error(
          n.data.errorMessage || "Failed to decline transaction"
        );
    } catch (n) {
      throw console.error("Error declining transaction:", n), n;
    }
  }
  /**
   * Initiate edit minimum approval count transaction
   * Pure API call - initiates a transaction to edit minimum approval count
   */
  static async initiateEditMinimumApprovalCount(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    try {
      return (await ue(t).post(
        `${s}lms/admin/initiateEditMinimumApprovalCount`,
        r
      )).data;
    } catch (n) {
      throw console.error(
        "Error initiating edit minimum approval count transaction:",
        n
      ), n;
    }
  }
  /**
   * Complete edit minimum approval count transaction
   * Pure API call - completes a transaction to edit minimum approval count
   */
  static async completeEditMinimumApprovalCount(t, r) {
    const s = ce();
    if (!s)
      throw new Error("Base URL not found in cookies");
    try {
      await ue(t).post(
        `${s}lms/admin/completeEditMinimumApprovalCount`,
        r
      );
    } catch (n) {
      throw console.error(
        "Error completing edit minimum approval count transaction:",
        n
      ), n;
    }
  }
  /**
   * Fetch all members for lockbox transfer
   * Pure HTTP call with error handling
   */
  static async getAllMembers(t) {
    try {
      const r = ce();
      if (!r)
        throw new Error("Base URL not found in cookies");
      return (await ue(t).get(
        `${r}lms/admin/getAllMembers`
      )).data || [];
    } catch (r) {
      throw console.error("Error fetching members for lockbox transfer:", r), new Error("Failed to load member data. Please try again.");
    }
  }
  /**
   * Fetch all user emails for user account recovery
   * Pure HTTP call with error handling
   */
  static async getAllUsers(t) {
    try {
      const r = ce();
      if (!r)
        throw new Error("Base URL not found in cookies");
      return (await ue(t).get(
        `${r}lms/admin/getAllUsers`
      )).data || [];
    } catch (r) {
      throw console.error("Error fetching users for account recovery:", r), new Error("Failed to load user emails. Please try again.");
    }
  }
  /**
   * Transfer lockbox ownership from one member to another
   * Delegates to TransactionService which handles orchestration
   */
  static async initiateLockBoxTransfer(t, r) {
    var s, n, i, o, c, l;
    try {
      await nt.initiateLockBoxTransfer(t, r);
    } catch (u) {
      if (console.error("Error transferring lockbox ownership:", u), Me.isAxiosError(u))
        if (((s = u.response) == null ? void 0 : s.status) === 400) {
          const m = (n = u.response.data) == null ? void 0 : n.errorMessage;
          throw new Error(
            m || "Invalid request: Please check the provided member IDs"
          );
        } else {
          if (((i = u.response) == null ? void 0 : i.status) === 403)
            throw new Error(
              "Access denied: You don't have permission to transfer lockbox ownership"
            );
          if (((o = u.response) == null ? void 0 : o.status) === 404)
            throw new Error("Member not found: One or both members don't exist");
          if (((c = u.response) == null ? void 0 : c.status) === 409)
            throw new Error(
              "Conflict: Lockbox transfer cannot be completed at this time"
            );
          if (((l = u.response) == null ? void 0 : l.status) >= 500)
            throw new Error("Server error: Please try again later");
        }
      throw new Error(
        "Failed to transfer lockbox ownership. Please try again."
      );
    }
  }
  /**
   * Initiate assisted user account recovery
   * Delegates to TransactionService (same orchestration pattern as lockbox transfer)
   */
  static async initiateUserAccountRecovery(t, r) {
    var s, n, i, o, c, l;
    try {
      return await nt.initiateUserAccountRecovery(
        t,
        r
      );
    } catch (u) {
      if (console.error("Error initiating user account recovery:", u), Me.isAxiosError(u)) {
        const m = (s = u.response) == null ? void 0 : s.data, g = (m == null ? void 0 : m.errorMessage) || (m == null ? void 0 : m.message);
        if (g != null && g.trim())
          throw new Error(g);
        if (((n = u.response) == null ? void 0 : n.status) === 400)
          throw new Error(
            "Invalid request: Please check the email and try again"
          );
        if (((i = u.response) == null ? void 0 : i.status) === 403)
          throw new Error(
            "Access denied: You don't have permission to initiate recovery"
          );
        if (((o = u.response) == null ? void 0 : o.status) === 404)
          throw new Error("User or account not found");
        if (((c = u.response) == null ? void 0 : c.status) === 409)
          throw new Error(
            "Conflict: Recovery cannot be initiated at this time"
          );
        if (((l = u.response) == null ? void 0 : l.status) >= 500)
          throw new Error("Server error: Please try again later");
      }
      throw u instanceof Error && u.message.trim() ? u : new Error(
        "Failed to initiate user account recovery. Please try again."
      );
    }
  }
}
class Oe {
  /**
   * Get admin private key with caching, decryption, and verification
   */
  static async getAdminPrivateKey(t) {
    try {
      const r = se();
      if (!r)
        throw new Error("Internal not found");
      if (!t)
        throw new Error("Session ID is required");
      const s = await r.getFromStorage(
        t,
        P.ORG_MEMBER_ID
      ), n = await r.getFromStorage(
        t,
        P.ORG_NAME
      );
      if (!s || !n)
        throw new Error("Org member ID or org name not found");
      const i = `${P.ADMIN_PRIVATE_KEY}_${s}_${n}`;
      let o = fa.get(t, i);
      if (o && await Oe.hasRestoredSigningKeys(t))
        return o;
      const c = await Ae.getAdminSensitiveData(t), l = await r.getFromStorage(
        t,
        P.MEMBER_PRIVATE_KEY
      );
      if (!await r.retrieveAndverifyLastSignature(
        t,
        c.adminPrivateKeyKek,
        { tag: r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
      ))
        throw new Error("Admin private key KEK verification failed");
      return o = await r.decryptAsymmetric(
        c.adminPrivateKey,
        l,
        c.adminPrivateKeyKek,
        s,
        await we(t)
      ), fa.set(t, i, o), await Oe.restoreSigningKeys(
        t,
        s,
        l,
        c
      ), o;
    } catch (r) {
      throw console.error("Error fetching admin sensitive data:", r), r;
    }
  }
  /**
   * True when every escrowed signing key this session's role is entitled to is already present.
   *
   * Keyed on the role rather than on "at least one key", because a member who is both admin and
   * security admin is entitled to both. Accepting either one let such a session return from cache
   * with the other key still missing, which surfaced much later as a signing failure.
   */
  static async hasRestoredSigningKeys(t) {
    const r = se();
    if (!r)
      return !1;
    const [s, n] = await Promise.all([
      r.getFromStorage(t, P.IS_ADMIN),
      r.getFromStorage(
        t,
        P.ADMIN_SIGNING_PRIVATE_KEY
      )
    ]);
    return String(s) === "true" || s == null ? !!n : !0;
  }
  /**
   * Decrypts and stores the escrowed admin/backdoor signing private keys.
   */
  static async restoreSigningKeys(t, r, s, n) {
    const i = se();
    if (!i)
      throw new Error("Internal not found");
    const o = await i.getFromStorage(
      t,
      P.ORG_NAME
    ), c = [
      {
        encrypted: n.adminSigningPrivateKey,
        kek: n.adminSigningPrivateKeyKek,
        preference: P.ADMIN_SIGNING_PRIVATE_KEY,
        label: "Admin signing private key",
        context: await i.context.getAdminSigningPrivateKeyKekContext(
          o,
          r
        )
      }
    ];
    for (const l of c) {
      if (!l.encrypted || !l.kek)
        continue;
      if (!await i.retrieveAndverifyLastSignature(t, l.kek, {
        tag: i.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        context: l.context
      }))
        throw new Error(`${l.label} KEK verification failed`);
      const u = await i.decryptAsymmetric(
        l.encrypted,
        s,
        l.kek,
        r,
        await we(t)
      );
      if (!u)
        throw new Error(`${l.label} could not be decrypted`);
      await i.saveInStorage(t, l.preference, u);
    }
  }
}
const La = "Approval of employee in process", Kr = "Some members are currently being approved by other admins. Please retry in a moment.";
function Sa(a) {
  var s, n, i, o, c;
  const t = Number((s = a == null ? void 0 : a.response) == null ? void 0 : s.status), r = String(
    ((i = (n = a == null ? void 0 : a.response) == null ? void 0 : n.data) == null ? void 0 : i.errorMessage) || ((c = (o = a == null ? void 0 : a.response) == null ? void 0 : o.data) == null ? void 0 : c.message) || ""
  ).trim();
  return t === 400 && r === La;
}
function ja(a) {
  return a.trim() === La;
}
function rd(a, t) {
  var n, i, o, c;
  const r = ((i = (n = a == null ? void 0 : a.response) == null ? void 0 : n.data) == null ? void 0 : i.errorMessage) || ((c = (o = a == null ? void 0 : a.response) == null ? void 0 : o.data) == null ? void 0 : c.message);
  if (typeof r == "string" && r.trim())
    return r;
  const s = a == null ? void 0 : a.message;
  return typeof s == "string" && s.trim() ? s : t;
}
const Na = async (a, t, r, s = !1) => {
  var f;
  const n = [], i = [], o = [], [c, l] = await Promise.all([
    r == null ? void 0 : r.getFromStorage(a, P.MEMBER_APP_ID),
    r == null ? void 0 : r.getFromStorage(a, P.ORG_NAME)
  ]), [u, m] = await Promise.all([
    r == null ? void 0 : r.getFromStorage(a, P.ORG_KEY),
    r == null ? void 0 : r.getFromStorage(
      a,
      P.ORG_SIGNING_PRIVATE_KEY
    )
  ]);
  if (!u || !m)
    return {
      successes: [],
      errors: [
        {
          errorMessage: m ? "Org key is missing from this session." : "Org private key is missing from this session."
        }
      ]
    };
  const g = await Oe.getAdminPrivateKey(a), w = await Re(a), y = await St(a), p = await ye(a), A = await we(a);
  for (const h of t)
    try {
      if (!await (r == null ? void 0 : r.retrieveAndverifyLastSignature(a, h.id, {
        tag: r.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG
      }))) {
        n.push({
          memberId: h.id,
          // Use signed member.id as-is
          orgMemberId: h.orgMemberId,
          errorMessage: "Member ID signature verification failed"
        });
        continue;
      }
      const x = h.id.split(Pe)[0], M = h.publicKey;
      let S = h.archivedPublicKey;
      await (r == null ? void 0 : r.verifyMemberPublicKey(
        a,
        M,
        ht.ACTIVATE_MEMBER,
        null,
        l,
        h.orgMemberId,
        h.memberStatus,
        h.appPublicKey,
        null,
        null,
        // The app layers of this chain were signed by the app the member registered on, which is
        // not necessarily this one. Without the server-sent keys, approving a member who
        // registered through another app resolves the wrong verification key or none at all.
        $s(r, h)
      ));
      const K = M.split(Pe), R = K[0];
      if (!((f = h.memberTrustedAdminPublicKey) != null && f.trim()))
        throw new Error("Admin public key not found");
      let j = r.getMessageFromSignatureString(
        h.memberTrustedAdminPublicKey
      );
      if (!await r.publicKeysMatch(
        g,
        j,
        A
      ))
        throw new Error(
          "Admin public key does not match member's trusted admin key"
        );
      let I = h.memberTrustedAdminPublicKey;
      if (h.memberStatus === ge.CANCELLED) {
        const ae = h.memberSigningPublicKey ? r.getMessageFromSignatureString(
          h.memberSigningPublicKey
        ) : null;
        if (!ae)
          throw new Error("Member signing public key is required");
        if (await r.verifyMessageForPublicKeyTag(
          a,
          I,
          ae,
          r.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG
        ))
          I = r.removeSignatureLayersForPublicKeyTag(
            h.memberTrustedAdminPublicKey,
            r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG
          );
        else
          throw new Error("Admin public key verification failed");
      }
      const W = await r.context.getAdminPublicKeyContext(a), z = await r.signData(
        j,
        w,
        W,
        p
      );
      if (!z)
        throw new Error("Member trusted admin public key verification failed");
      const U = await r.appendSignatureAndMetadata(
        I,
        z,
        r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        W
      );
      if (!U)
        throw new Error("Member trusted admin public key verification failed");
      I = U;
      const X = h.orgMemberId, J = await (r == null ? void 0 : r.encryptAsymmetric(
        u,
        R,
        X,
        A
      )), q = await (r == null ? void 0 : r.encryptAsymmetric(
        m,
        R,
        X,
        A
      )), ne = [
        ...K
      ];
      for (; ne.length > 5; )
        ne.pop();
      let ee = ne.join(Pe);
      const ie = await (r == null ? void 0 : r.context.getMemberPublicKeyContext(
        l,
        X
      ));
      ee = await (r == null ? void 0 : r.signDataAndAppendSignatureWithMetadata(
        ee,
        y,
        ie,
        r == null ? void 0 : r.signingPublicKeyTags.APPROVING_MEMBER_PUBLIC_KEY_TAG,
        p,
        a
      )), S = await (r == null ? void 0 : r.signDataAndAppendSignatureWithMetadata(
        S,
        y,
        ie,
        r == null ? void 0 : r.signingPublicKeyTags.APPROVING_MEMBER_PUBLIC_KEY_TAG,
        p,
        a
      )), ee = await (r == null ? void 0 : r.signDataAndAppendSignatureWithMetadata(
        ee,
        w,
        ie,
        r == null ? void 0 : r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        p,
        a
      )), S = await (r == null ? void 0 : r.signDataAndAppendSignatureWithMetadata(
        S,
        w,
        ie,
        r == null ? void 0 : r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        p,
        a
      ));
      let D = null;
      h.trustedMemberPublicKeySignature || (D = await (r == null ? void 0 : r.signDataAndAppendSignatureWithMetadata(
        R,
        y,
        ie,
        r == null ? void 0 : r.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
        p,
        a
      )));
      const d = await (r == null ? void 0 : r.context.getOrgKeyContext(a)), v = await (r == null ? void 0 : r.signData(
        u,
        y,
        d,
        p
      )), b = await (r == null ? void 0 : r.context.getOrgPrivateKeyContext(a)), C = await (r == null ? void 0 : r.signData(
        m,
        y,
        b,
        p
      ));
      let _ = J.keyEncryptionKey, Q = q.keyEncryptionKey;
      const O = r == null ? void 0 : r.context.getOrgKeyKekMemberLockboxContextFor(
        l,
        X
      ), F = await (r == null ? void 0 : r.signData(
        _,
        w,
        O,
        p
      ));
      _ = await (r == null ? void 0 : r.appendSignatureAndMetadata(
        _,
        F,
        r == null ? void 0 : r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        O
      ));
      const Y = r == null ? void 0 : r.context.getOrgPrivateKeyKekContextFor(
        l,
        X
      ), $ = await (r == null ? void 0 : r.signData(
        Q,
        w,
        Y,
        p
      ));
      Q = await (r == null ? void 0 : r.appendSignatureAndMetadata(
        Q,
        $,
        r == null ? void 0 : r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
        Y
      ));
      const te = {
        memberId: x,
        // Use unsigned for API request
        authPasscodeHash: "",
        memberAppId: c || "",
        encryptedOrgKey: J.encryptedText,
        encryptedOrgKey_kek: _,
        orgPrivateKey: q.encryptedText,
        orgPrivateKey_kek: Q,
        signedMemberPublicKey: ee,
        archivedMemberPublicKey: S,
        trusteeSignedMemberPublicKey: D,
        signedOrgKey: v,
        signedOrgPrivateKey: C,
        memberTrustedAdminPublicKey: I
      };
      i.push(te), o.push({
        member: h,
        trimmedUpdatedMemberPublicKey: ee
      });
    } catch (x) {
      console.error(`Error processing member ${h.orgMemberId}:`, x);
      const M = x instanceof Error ? x.message : "Failed to process member. Please try again.";
      n.push({
        memberId: h.id,
        // Use signed member.id as-is
        orgMemberId: h.orgMemberId,
        errorMessage: M
      });
    }
  if (i.length === 0)
    return {
      successes: [],
      errors: n
    };
  try {
    const h = await ze.activateMembers(a, {
      memberActivations: i,
      individualRequest: s
    }), x = new Set(h.errors.map((K) => K.memberId)), M = o.filter((K) => {
      const R = K.member.id.split(Pe)[0];
      return !x.has(R);
    }), S = h.errors.map((K) => {
      const R = t.find(
        (j) => j.id.split(Pe)[0] === K.memberId
      );
      return {
        memberId: (R == null ? void 0 : R.id) || K.memberId,
        // Use signed member.id if found, else API's unsigned
        orgMemberId: R == null ? void 0 : R.orgMemberId,
        errorMessage: K.errorMessage
      };
    });
    return {
      successes: M,
      errors: [...n, ...S]
    };
  } catch (h) {
    console.error("Error calling activateMembers API:", h);
    const x = Sa(h) ? La : rd(h, $t);
    return {
      successes: [],
      errors: [
        ...n,
        {
          errorMessage: x
        }
      ]
    };
  }
}, ad = async (a, t, r, s, n) => {
  try {
    const i = t.orgMemberId, o = t.publicKey, c = await (r == null ? void 0 : r.getFromStorage(
      a,
      P.ORG_NAME
    ));
    await (r == null ? void 0 : r.verifyMemberPublicKey(
      a,
      o,
      null,
      t.trustedMemberPublicKeySignature,
      c,
      i,
      t.memberStatus,
      null,
      null
    ));
    const l = o.split(Pe)[0], u = await Oe.getAdminPrivateKey(a), m = await Re(a), g = await ye(a), w = await we(a), y = await (r == null ? void 0 : r.encryptAsymmetric(
      u,
      l,
      i,
      w
    )), p = y.encryptedText, A = y.keyEncryptionKey, f = await (r == null ? void 0 : r.context.getAdminPrivateKeyKekContext(
      c,
      i
    )), h = await (r == null ? void 0 : r.signData(
      A,
      m,
      f,
      g
    )), x = await (r == null ? void 0 : r.appendSignatureAndMetadata(
      A,
      h,
      r == null ? void 0 : r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      f
    )), M = await (r == null ? void 0 : r.encryptAsymmetric(
      m,
      l,
      i,
      w
    ));
    if (!M)
      throw new Error("Failed to encrypt admin signing private key");
    const S = M.encryptedText, K = await (r == null ? void 0 : r.context.getAdminSigningPrivateKeyKekContext(
      c,
      i
    )), R = await (r == null ? void 0 : r.signData(
      M.keyEncryptionKey,
      m,
      K,
      g
    )), j = await (r == null ? void 0 : r.appendSignatureAndMetadata(
      M.keyEncryptionKey,
      R,
      r == null ? void 0 : r.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      K
    ));
    let L = null;
    if (!t.trustedMemberPublicKeySignature) {
      const G = await St(a), W = await (r == null ? void 0 : r.context.getMemberPublicKeyContext(
        c,
        i
      ));
      L = await (r == null ? void 0 : r.signDataAndAppendSignatureWithMetadata(
        l,
        G,
        W,
        r == null ? void 0 : r.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
        g,
        a
      ));
    }
    const I = {
      authPasscodeHash: "",
      encryptedAdminPrivateKey: p,
      adminPrivateKey_kek: x,
      encryptedAdminSigningPrivateKey: S,
      adminSigningPrivateKey_kek: j,
      trusteeSignedMemberPublicKey: L
    };
    await ze.promoteMember(a, t.id, I), Pt(s, t.id, ge.ADMIN), n(
      `Member ${t.orgMemberId} promoted successfully!`,
      "success"
    );
  } catch (i) {
    console.error("Error promoting member:", i), n("Failed to promote member. Please try again.", "error");
  }
};
function On(a) {
  if (a == null) return null;
  if (typeof a == "string" && a.trim().length > 0)
    return a.length > 500 ? `${a.slice(0, 500)}…` : a;
  if (typeof a != "object") return null;
  const t = a;
  return ((...s) => {
    for (const n of s) {
      const i = t[n];
      if (typeof i == "string" && i.trim().length > 0) return i;
    }
    return null;
  })("message", "error", "errorMessage", "detail", "title") ?? (typeof t.errors == "object" && t.errors !== null ? (() => {
    try {
      return JSON.stringify(t.errors);
    } catch {
      return null;
    }
  })() : null) ?? (() => {
    try {
      const s = JSON.stringify(a);
      return s.length > 600 ? `${s.slice(0, 600)}…` : s;
    } catch {
      return null;
    }
  })();
}
function nd(a) {
  var n, i, o;
  if (Me.isAxiosError(a)) {
    const c = (n = a.response) == null ? void 0 : n.status, l = (i = a.response) == null ? void 0 : i.statusText, u = On((o = a.response) == null ? void 0 : o.data), m = c != null ? `HTTP ${c}${l ? ` ${l}` : ""}` : "Request error";
    return u ? `${m}: ${u}` : a.message ? `${m}: ${a.message}` : m;
  }
  if (a instanceof Error)
    return a.message;
  const t = a, r = t == null ? void 0 : t.response, s = On(r == null ? void 0 : r.data);
  if (s) return s;
  if (typeof (t == null ? void 0 : t.message) == "string" && t.message.length > 0)
    return t.message;
  try {
    return JSON.stringify(a);
  } catch {
    return "Failed to initiate promote admin transaction. Please try again.";
  }
}
const sd = async (a, t, r, s, n, i, o, c) => {
  if (!n) {
    c("Internal API not available", "error");
    return;
  }
  try {
    const l = await yt.prepareAndInitiatePromoteAdmin(
      a,
      n,
      t.id,
      r,
      s
    );
    console.log("Initiate promote admin response:", l);
    const u = (i == null ? void 0 : i.minimumApprovalCount) || "1";
    if (parseInt(u) === 1) {
      Pt(
        o,
        t.id,
        ge.SECURITY_ADMIN
      );
      const m = (i == null ? void 0 : i.securityAdminCount) || 0;
      zs(o, m + 1), Ws(o, r);
    } else
      Vs(
        o,
        `A promote/demote transaction is already in progress for member ${t.orgMemberId}.`,
        t.orgMemberId
      );
    c(
      `Promote Admin transaction initiated successfully! Transaction ID: ${l.transactionId}`,
      "success"
    );
  } catch (l) {
    const u = nd(l);
    console.error("Error promoting admin:", u, l), c(u, "error");
  }
}, id = async (a, t, r, s, n, i, o, c, l) => {
  if (!n) {
    c("Internal API not available", "error");
    return;
  }
  try {
    const u = await yt.prepareAndInitiateDemoteSecurityAdmin(
      a,
      n,
      t.id,
      r,
      s
    );
    console.log("Initiate demote security admin response:", u);
    const m = (i == null ? void 0 : i.minimumApprovalCount) || "1", g = (i == null ? void 0 : i.securityAdminCount) || 0;
    parseInt(m) === 1 ? (Pt(
      o,
      t.id,
      ge.ADMIN
    ), zs(o, g - 1), Ws(o, r)) : Vs(
      o,
      `A promote/demote transaction is already in progress for member ${t.orgMemberId}.`,
      t.orgMemberId
    ), c(
      `Demote Security Admin transaction initiated successfully! Transaction ID: ${u.transactionId}`,
      "success"
    ), l();
  } catch (u) {
    console.error("Error demoting security admin:", u), c(
      u instanceof Error ? u.message : "Failed to initiate demote security admin transaction. Please try again.",
      "error"
    );
  }
}, od = async (a, t, r, s) => {
  try {
    await ze.demoteAdmin(a, t.id), Pt(r, t.id, ge.APPROVED), s(
      `Admin ${t.orgMemberId} demoted successfully!`,
      "success"
    );
  } catch (n) {
    console.error("Error demoting admin:", n), s("Failed to demote admin. Please try again.", "error");
  }
}, cd = async (a, t, r, s, n) => {
  try {
    await ze.deactivateMember(a, t.id), n ? n() : Pt(
      r,
      t.id,
      ge.CANCELLED
    ), s(
      `Member ${t.orgMemberId} deactivated successfully!`,
      "success"
    );
  } catch (i) {
    console.error("Error deactivating member:", i), s("Failed to deactivate member. Please try again.", "error");
  }
}, ld = async (a, t, r, s) => {
  const n = se();
  if (!n)
    throw new Error("Internal not found");
  if (!a)
    throw new Error("Session ID not found");
  const i = await n.getFromStorage(
    a,
    P.ORG_NAME
  ), o = await Be(n, a), c = await n.getFromStorage(
    a,
    P.ORG_MEMBER_ID
  ), l = await Re(a), u = await ye(a), m = await n.generateHMacHash(
    o,
    "lms" + i
  ), g = await n.aeadEncryptWithAssociatedData(
    Z.DECLINED,
    "lms" + i,
    m
  );
  if (!await n.retrieveAndverifyLastSignature(
    a,
    r,
    { tag: n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
  ))
    throw new Error("Signed transaction ID verification failed");
  const w = n.context.getTransactionIdContext(
    t,
    Z.DECLINED,
    s,
    i,
    c
  );
  let y = await n.signData(
    t,
    l,
    w,
    u
  );
  return y = await n.appendSignatureAndMetadata(
    r,
    y,
    n.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
    w
  ), {
    transactionId: t,
    lmsTransactionKey: m,
    transactionStatus: g,
    signedTransactionId: y
  };
}, dd = async (a, t, r, s) => {
  var n, i, o, c;
  try {
    if (!confirm(`Are you sure you want to delete member ${t.orgMemberId}?`))
      return;
    const l = await ze.checkDeleteEligibility(a, t.id);
    let u;
    l.transactionId && l.signedTransactionId && l.transactionLabel && (u = await ld(
      a,
      l.transactionId,
      l.signedTransactionId,
      l.transactionLabel
    )), await ze.deleteMember(a, t.id, u), r(
      `Member ${t.orgMemberId} deleted successfully!`,
      "success"
    ), s();
  } catch (l) {
    console.error("Error deleting member:", l);
    const u = ((i = (n = l == null ? void 0 : l.response) == null ? void 0 : n.data) == null ? void 0 : i.errorMessage) || ((c = (o = l == null ? void 0 : l.response) == null ? void 0 : o.data) == null ? void 0 : c.message) || (l == null ? void 0 : l.message) || "Failed to delete member. Please try again.";
    r(u, "error");
  }
}, kt = (a) => a.isAuthorized !== "false", ud = ({
  row: a,
  filteredData: t,
  isSecurityAdmin: r,
  handleActivateMember: s,
  handlePromoteMember: n,
  handlePromoteAdmin: i
}) => {
  const o = (t == null ? void 0 : t.onGoingSecurityAdminTransaction) || "";
  return kt(a) ? a.memberStatus === ge.CANCELLED ? {
    show: !0,
    disabled: !1,
    title: "Activate",
    onClick: () => s(a),
    style: {}
  } : a.memberStatus === ge.REGISTERED || a.memberStatus === ge.AUTO_APPROVED ? {
    show: !0,
    disabled: !1,
    title: "Approve",
    onClick: () => s(a),
    style: {}
  } : a.memberStatus === ge.APPROVED ? {
    show: !0,
    disabled: !1,
    title: "Promote Member to Admin",
    onClick: () => n(a),
    style: {}
  } : a.memberStatus === ge.ADMIN && r ? o === "" ? {
    show: !0,
    disabled: !1,
    title: "Promote Admin to Security Admin",
    onClick: () => i(a),
    style: {}
  } : {
    show: !0,
    disabled: !0,
    title: o,
    onClick: () => {
    },
    style: { color: "#aaaaaa", cursor: "not-allowed" }
  } : {
    show: !1,
    disabled: !1,
    title: "",
    onClick: () => {
    },
    style: {}
  } : {
    show: !0,
    disabled: !0,
    title: "Member is not yet authorized to be activated",
    onClick: () => {
    },
    style: { color: "#aaaaaa", cursor: "not-allowed" }
  };
}, md = ({
  row: a,
  filteredData: t,
  isSecurityAdmin: r,
  handleDemoteAdmin: s,
  handleDeactivateMember: n,
  handleDemoteSecurityAdmin: i
}) => {
  const o = (t == null ? void 0 : t.onGoingSecurityAdminTransaction) || "", c = (t == null ? void 0 : t.targetOrgMemberId) || "";
  if (!kt(a))
    return {
      show: !1,
      disabled: !1,
      title: "",
      onClick: () => {
      },
      style: {}
    };
  if (a.memberStatus === ge.ADMIN)
    return o !== "" && a.orgMemberId === c ? {
      show: !0,
      disabled: !0,
      title: o,
      onClick: () => {
      },
      style: { color: "#aaaaaa", cursor: "not-allowed" }
    } : {
      show: !0,
      disabled: !1,
      title: "Demote Admin to Regular Member",
      onClick: () => s(a),
      style: {}
    };
  if (a.memberStatus === ge.APPROVED || a.memberStatus === ge.AUTO_APPROVED)
    return {
      show: !0,
      disabled: !1,
      title: "Deactivate",
      onClick: () => n(a),
      style: {}
    };
  if (a.memberStatus === ge.SECURITY_ADMIN && r)
    if (o === "") {
      const l = (t == null ? void 0 : t.securityAdminCount) || 0, u = (t == null ? void 0 : t.minimumApprovalCount) || "1";
      return {
        show: !0,
        disabled: !1,
        title: "Demote Security Admin to Regular Admin",
        onClick: () => i(
          a,
          u,
          l
        ),
        style: {}
      };
    } else
      return {
        show: !0,
        disabled: !0,
        title: o,
        onClick: () => {
        },
        style: { color: "#aaaaaa", cursor: "not-allowed" }
      };
  return {
    show: !1,
    disabled: !1,
    title: "",
    onClick: () => {
    },
    style: {}
  };
}, pd = ({
  row: a,
  filteredData: t,
  deleteMember: r,
  setOpenActionMenuMemberId: s,
  setActionMenuPosition: n
}) => {
  const i = (t == null ? void 0 : t.onGoingSecurityAdminTransaction) || "", o = (t == null ? void 0 : t.targetOrgMemberId) || "";
  return a.memberStatus === ge.SECURITY_ADMIN ? {
    disabled: !0,
    title: "Deleting a Security Admin is not allowed. Please demote the Security Admin first.",
    onClick: () => {
    },
    style: { color: "#aaaaaa", cursor: "not-allowed" }
  } : i !== "" && a.orgMemberId === o ? {
    disabled: !0,
    title: "This member is in the process of being promoted/demoted.",
    onClick: () => {
    },
    style: { color: "#aaaaaa", cursor: "not-allowed" }
  } : {
    disabled: !1,
    title: "Delete Member",
    onClick: () => {
      s(null), n(null), r(a);
    },
    style: {}
  };
};
function Se({
  loading: a = !1,
  loadingText: t,
  children: r,
  disabled: s,
  ...n
}) {
  return /* @__PURE__ */ e.jsx("button", { ...n, disabled: s || a, children: a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("div", { className: "btn-spinner", "aria-hidden": "true" }),
    t ?? r
  ] }) : r });
}
function gd() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-info-circle",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M12 9h.01" }),
        /* @__PURE__ */ e.jsx("path", { d: "M11 12h1v4h1" })
      ]
    }
  ) });
}
const _t = 10, Ar = 8, yd = 10050, hd = 120;
function fd() {
  return document.body;
}
function Bn(a) {
  a.stopPropagation();
}
function Ue({
  content: a,
  children: t,
  className: r = "",
  wide: s = !1,
  variant: n = "light",
  placement: i = "auto"
}) {
  const o = ke(null), c = ke(null), l = ke(null), [u, m] = E(!1), [g, w] = E({ top: 0, left: 0 }), [y, p] = E(
    i === "bottom" ? "bottom" : "top"
  ), [A, f] = E(!1), h = () => {
    l.current && (clearTimeout(l.current), l.current = null);
  }, x = () => {
    h(), m(!0);
  }, M = () => {
    h(), l.current = setTimeout(() => m(!1), hd);
  }, S = Rr(() => {
    const R = o.current, j = c.current;
    if (!R || !j) return;
    const L = R.getBoundingClientRect(), I = j.getBoundingClientRect(), G = window.innerWidth, W = window.innerHeight;
    let z, U;
    i === "bottom" ? (z = "bottom", U = L.bottom + Ar) : i === "top" ? (z = "top", U = L.top - I.height - Ar) : (z = "top", U = L.top - I.height - Ar, U < _t && (U = L.bottom + Ar, z = "bottom")), U = Math.max(
      _t,
      Math.min(U, W - I.height - _t)
    );
    let X = L.left + L.width / 2 - I.width / 2;
    X = Math.max(
      _t,
      Math.min(X, G - I.width - _t)
    ), p(z), w({ top: U, left: X }), f(!0);
  }, [i]);
  ho(() => {
    if (!u) {
      f(!1);
      return;
    }
    S();
    const R = requestAnimationFrame(() => S());
    return () => cancelAnimationFrame(R);
  }, [u, a, s, n, i, S]), he(() => {
    if (!u) return;
    const R = () => S();
    return window.addEventListener("resize", R), window.addEventListener("scroll", R, !0), () => {
      window.removeEventListener("resize", R), window.removeEventListener("scroll", R, !0);
    };
  }, [u, S]), he(() => () => h(), []);
  const K = !!t;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      "span",
      {
        ref: o,
        className: [
          "info-tooltip-trigger",
          K && "info-tooltip-trigger-custom",
          n === "dark" && "info-tooltip-trigger-dark",
          r
        ].filter(Boolean).join(" "),
        onMouseEnter: x,
        onMouseLeave: M,
        onFocus: x,
        onBlur: M,
        onClick: Bn,
        onMouseDown: Bn,
        children: t ?? /* @__PURE__ */ e.jsx(gd, {})
      }
    ),
    u && Ao(
      /* @__PURE__ */ e.jsx(
        "div",
        {
          ref: c,
          className: [
            "info-tooltip-portal",
            s && "info-tooltip-portal-wide",
            n === "dark" && "info-tooltip-portal-dark",
            y === "top" ? "info-tooltip-portal-top" : "info-tooltip-portal-bottom"
          ].filter(Boolean).join(" "),
          style: {
            position: "fixed",
            top: g.top,
            left: g.left,
            zIndex: yd,
            visibility: A ? "visible" : "hidden"
          },
          role: "tooltip",
          onMouseEnter: x,
          onMouseLeave: M,
          children: a
        }
      ),
      fd()
    )
  ] });
}
const bd = 1800 * 1e3, Cr = /* @__PURE__ */ new Map(), na = /* @__PURE__ */ new Set(), rr = /* @__PURE__ */ new Map();
function sa(a, t) {
  var n, i, o, c;
  const r = ((i = (n = a == null ? void 0 : a.response) == null ? void 0 : n.data) == null ? void 0 : i.errorMessage) || ((c = (o = a == null ? void 0 : a.response) == null ? void 0 : o.data) == null ? void 0 : c.message);
  if (typeof r == "string" && r.trim())
    return r;
  const s = a == null ? void 0 : a.message;
  return typeof s == "string" && s.trim() ? s : t;
}
function Ln(a) {
  const t = Cr.get(a);
  t !== void 0 && (clearInterval(t), Cr.delete(a));
}
function Ga(a) {
  rr.delete(a);
}
async function Gn(a) {
  var n, i, o;
  if (na.has(a))
    return;
  na.add(a);
  let t = !1, r = !1;
  const s = (c, l = "error") => {
    var u, m;
    r || (r = !0, (m = (u = rr.get(a)) == null ? void 0 : u.onNotification) == null || m.call(u, c, l));
  };
  try {
    const c = se();
    if (!a || !c) {
      Ln(a);
      return;
    }
    const l = await c.getFromStorage(
      a,
      P.MEMBER_STATUS
    );
    if (!l) {
      Ln(a);
      return;
    }
    const u = String(l || "").toLowerCase();
    if (u !== "admin" && u !== "securityadmin")
      return;
    for (; ; ) {
      let m;
      try {
        m = await ze.fetchAutoApproveMembers(a);
      } catch (w) {
        const y = Sa(w);
        y || (t = !0);
        const p = y ? Kr : sa(w, $t);
        s(p, y ? "info" : "error"), console.error("Auto-approve fetch failed:", w);
        return;
      }
      const g = Array.isArray(m) ? m : [];
      if (g.length > 0) {
        const w = await Na(
          a,
          g,
          c,
          !1
        );
        if (w.errors.length > 0) {
          const y = ((n = w.errors.find((A) => A.errorMessage)) == null ? void 0 : n.errorMessage) || $t, p = ja(y);
          p || (t = !0), s(
            p ? Kr : y,
            p ? "info" : "error"
          ), console.error(
            "Background auto-activation failed; stopping flow:",
            w.errors
          );
          return;
        }
        w.successes.length > 0 && ((o = (i = rr.get(a)) == null ? void 0 : i.onActivateSuccess) == null || o.call(i, w.successes));
      }
      if (g.length < 20) {
        t = !0;
        break;
      }
    }
  } catch (c) {
    Sa(c) || (t = !0), s(sa(c, $t)), console.error("Failed to fetch auto-approve members:", c);
  } finally {
    if (na.delete(a), t)
      try {
        await ze.releaseAutoApproveMembersLock(a);
      } catch (c) {
        s(
          sa(c, $t)
        ), console.error("Failed to release auto-approve members lock:", c);
      }
  }
}
async function Fa(a, t) {
  t ? rr.set(a, t) : rr.delete(a);
  const r = se();
  if (!a || !r)
    return;
  const s = await r.getFromStorage(
    a,
    P.MEMBER_STATUS
  ), n = String(s || "").toLowerCase();
  n !== "admin" && n !== "securityadmin" || Cr.has(a) || (Cr.set(
    a,
    setInterval(() => {
      Gn(a);
    }, bd)
  ), Gn(a));
}
function vt() {
  const [a, t] = E(!1), [r, s] = E(""), [n, i] = E("info"), o = Rr(
    (c, l = "info") => {
      s(c), i(l), t(!0);
    },
    []
  );
  return {
    snackbarOpen: a,
    snackbarMessage: r,
    snackbarType: n,
    setSnackbarOpen: t,
    showSnackbar: o
  };
}
const Ad = async (a, t) => {
  const r = ce();
  if (!r)
    throw new Error("Base URL not found in cookies");
  return (await ue(a).post(
    `${r}lms/admin/userRecoveryKey`,
    t
  )).data;
};
function wd(a, t) {
  const r = se();
  if (typeof (r == null ? void 0 : r.downloadTextFile) == "function") {
    r.downloadTextFile(t, a);
    return;
  }
  const s = new Blob([a], { type: "text/plain" }), n = URL.createObjectURL(s), i = document.createElement("a");
  i.href = n, i.download = t, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(n);
}
async function vd({
  internal: a,
  sessionId: t
}) {
  const [r, s, n] = await Promise.all([
    a.getFromStorage(t, P.USER_PRIVATE_KEY),
    a.getFromStorage(t, P.USER_PUBLIC_KEY),
    a.getFromStorage(t, P.USER_ID)
  ]);
  if (!r || !s || !n)
    throw new Error("Required user key material is unavailable in storage.");
  const i = await a.generateAesKey(), o = Oa(a, i), c = await a.aeadEncryptWithAssociatedData(
    r,
    n,
    i
  ), l = await a.encryptAsymmetric(
    o,
    s,
    n,
    await we(t)
  ), u = await a.context.getRecoveryKeyKekContext(
    t
  ), m = await qs(t), g = Xe.getUserSigningVerificationKeyTag(m, {
    userSigningPublicKeyTag: a.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG
  }), w = await a.signData(
    l.keyEncryptionKey,
    m,
    u,
    await ye(t)
  ), y = await a.appendSignatureAndMetadata(
    l.keyEncryptionKey,
    w,
    g,
    u
  );
  return {
    userId: n,
    recoveryKey: o,
    encryptedUserPrivateKeyByRecoveryKey: c,
    encryptedRecoveryKey: l.encryptedText,
    encryptedRecoveryKeyKek: y
  };
}
async function si(a, t, r) {
  const {
    userId: s,
    recoveryKey: n,
    encryptedUserPrivateKeyByRecoveryKey: i,
    encryptedRecoveryKey: o,
    encryptedRecoveryKeyKek: c
  } = await vd({ internal: a, sessionId: t }), { recoveryKeyId: l } = await Ad(t, {
    encryptedUserPrivateKey: i,
    userRecoveryKey: o,
    userRecoveryKeyKek: c
  }), u = a.serializeUserRecoveryKeyFile(
    n,
    l
  );
  await ze.updateFirstComponentRendringStatus(t, !0), wd(u, "bayun-recovery-key.txt"), a.saveInStorage(t, P.FIRST_TIME_LOG_IN, !1), r && r();
}
function Ed(a) {
  var r, s;
  const t = (r = a == null ? void 0 : a.response) == null ? void 0 : r.data;
  return (t == null ? void 0 : t.errorType) === "INVALID_OPERATION" && ((s = t.errorMessage) != null && s.toLowerCase().includes("user recovery key already exists")) ? "A recovery key already exists for your account. You can download it later from Security Settings." : t != null && t.errorMessage ? t.errorMessage : a instanceof Error && a.message ? a.message : "Failed to download recovery key. Please try again.";
}
function ii({
  isOpen: a,
  onClose: t
}) {
  const r = Ce(), [s, n] = E(!1), [i, o] = E(!1), {
    snackbarOpen: c,
    snackbarMessage: l,
    snackbarType: u,
    setSnackbarOpen: m,
    showSnackbar: g
  } = vt(), w = se();
  if (!a) return null;
  const y = async () => {
    const A = r.id;
    if (!w || !A) {
      console.error("Bayun internal bridge or session is unavailable."), g(
        "Unable to download recovery key. Session is unavailable.",
        "error"
      );
      return;
    }
    try {
      n(!0), await si(w, A, t);
    } catch (f) {
      console.error("Failed to prepare recovery key download.", f), g(Ed(f), "error");
    } finally {
      n(!1);
    }
  }, p = async () => {
    const A = r.id;
    try {
      o(!0), await ze.updateFirstComponentRendringStatus(A, !0);
    } catch (f) {
      console.error("Failed to update first component rendering status.", f);
    } finally {
      o(!1);
    }
    w == null || w.saveInStorage(
      A,
      P.FIRST_TIME_LOG_IN,
      !1
    ), t();
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", "data-testid": "recovery-key-popup", children: /* @__PURE__ */ e.jsxs("div", { className: "add-participant-popup-content recovery-key-popup-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "recovery-key-popup-header", children: /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h3", { className: "recovery-key-popup-title", children: "Recovery Key" }),
        /* @__PURE__ */ e.jsx("p", { className: "recovery-key-popup-subtitle", children: "In case you forget your credentials, your recovery key can help you regain access to your account. If you download it, make sure you keep it in a safe place, because a stolen recovery key can be used to compromise your account and data." })
      ] }) }),
      /* @__PURE__ */ e.jsx("div", { className: "popup-form", children: /* @__PURE__ */ e.jsxs("div", { className: "recovery-key-options-row", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "recovery-key-option-box", children: [
          /* @__PURE__ */ e.jsx("h4", { className: "recovery-key-option-title", children: "Download" }),
          /* @__PURE__ */ e.jsx("p", { className: "recovery-key-option-description", children: "Save recovery key in a local folder so you can transfer it out later, or in a cloud drive where it can be used from another device in case this device is no longer available." }),
          /* @__PURE__ */ e.jsx(
            Se,
            {
              type: "button",
              className: "popup-button-submit recovery-key-option-button",
              onClick: y,
              "data-testid": "recovery-key-download",
              loading: s,
              loadingText: "Downloading...",
              children: "Download Key"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "recovery-key-or-separator", children: "OR" }),
        /* @__PURE__ */ e.jsxs("div", { className: "recovery-key-option-box", children: [
          /* @__PURE__ */ e.jsx("h4", { className: "recovery-key-option-title", children: "Skip" }),
          /* @__PURE__ */ e.jsxs("div", { className: "recovery-key-skip-section", children: [
            /* @__PURE__ */ e.jsx("span", { className: "recovery-key-option-description", children: "WARNING: While this is the best option if you are sure you will never forget answers to your minimum required Security Questions, it may permanently lock you out if you do forget your credentials. You can still decide to download the recovery key later from under Security Settings." }),
            /* @__PURE__ */ e.jsx("div", { className: "recovery-key-skip-actions", children: /* @__PURE__ */ e.jsx(
              Se,
              {
                type: "button",
                className: "popup-button-submit",
                onClick: p,
                "data-testid": "recovery-key-skip",
                loading: i,
                loadingText: "Skipping...",
                children: "Skip"
              }
            ) })
          ] })
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: c,
        message: l,
        onClose: () => m(!1),
        type: u
      }
    )
  ] });
}
function xd(a = 8e3) {
  if (typeof window > "u")
    return Promise.resolve();
  const t = window;
  return t.__bayunWkAuthReady || !t.BayunStorageBridge ? Promise.resolve() : new Promise((r) => {
    let s = !1;
    const n = () => {
      s || (s = !0, window.removeEventListener("bayun-auth-ready", i), r());
    }, i = () => n();
    window.addEventListener("bayun-auth-ready", i), window.setTimeout(n, a);
  });
}
let ia = !1;
const oa = (a) => !!(a.id && ce());
async function Fn(a, t = 8e3) {
  if (!(typeof window > "u")) {
    if (ia || oa(a)) {
      ia = !0;
      return;
    }
    try {
      if (await xd(t), oa(a) || !window.BayunStorageBridge)
        return;
      const s = Date.now() + t;
      for (; Date.now() < s; ) {
        if (oa(a))
          return;
        await new Promise((n) => window.setTimeout(n, 200));
      }
    } finally {
      ia = !0;
    }
  }
}
const Mt = "ALL", oi = [
  { value: Mt, label: "All" },
  { value: ge.REGISTERED, label: "Registered" },
  { value: ge.APPROVED, label: "Approved" },
  { value: ge.CANCELLED, label: "Cancelled" },
  { value: ge.ADMIN, label: "Admin" },
  { value: ge.SECURITY_ADMIN, label: "SecurityAdmin" },
  { value: ge.AUTO_APPROVED, label: "AutoApproved" }
], wr = (a) => {
  var t;
  return ((t = oi.find((r) => r.value === a)) == null ? void 0 : t.label) ?? a;
}, ci = (a) => {
  if (!a) return !1;
  const t = a.trim();
  return t !== "" && t !== "N/A" && t !== "null";
}, Un = (a) => {
  const t = ci(a.linkedUserId), r = !!a.memberHaveAppsWithPasscode;
  return !(t && !r);
}, Yn = () => typeof window < "u" && window.matchMedia("(max-width: 768px)").matches, Md = (a) => {
  if (!a) return "—";
  const t = {
    SingleFAWithPasscode: "1FA with Passcode",
    SingleFAWithPassword: "1FA with Passcode",
    SingleFAWithSecurityQuestions: "1FA with Security Questions",
    SingleFAWithSecurityQuestionsAndPassphrase: "1FA with Security Questions + Passphrase",
    TwoFactorAuthenticationWithoutPassphrase: "2FA without Passphrase",
    TwoFactorAuthenticationWithPassphrase: "2FA with Passphrase"
  };
  return t[a] ? t[a] : a.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").trim();
};
function Pd() {
  var nn;
  const a = Ce(), { getLoader: t } = Ve(), [r, s] = E(""), [n, i] = E(Mt), [o, c] = E(!1), [l, u] = E(null), [m, g] = E(
    null
  ), [w, y] = E(!0), [p, A] = E(null), [f, h] = E(null), [x, M] = E(null), [S, K] = E(
    null
  ), [R, j] = E(!1), [L, I] = E(!1), [G, W] = E(null), [z, U] = E(null), [X, J] = E(null), [q, ne] = E(null), [ee, ie] = E(""), [D, d] = E(""), [v, b] = E(""), [C, _] = E(
    /* @__PURE__ */ new Set()
  ), [Q, O] = E(!1), [F, Y] = E(!1), [$, te] = E(!1), [ae, pe] = E(
    null
  ), [ve, T] = E(!1), [N, V] = E(
    /* @__PURE__ */ new Set()
  ), [le, oe] = E(!1), [fe, de] = E(!1), [Ne, je] = E(""), [Le, Ye] = E("info"), {
    snackbarOpen: He,
    snackbarMessage: jt,
    setSnackbarOpen: Nt
  } = Fr(!0), Qe = (k, B = "info") => {
    je(k), Ye(B), de(!0);
  }, Fe = a.id, Te = se(), ct = ke(null), Bt = ke(null), Ze = ke(null), Qt = ke(null), Et = ke(!0), Vt = ke(!0), mt = ke(n);
  mt.current = n;
  const ur = ke(r);
  ur.current = r;
  const Lt = ke(null), Yr = ke(!1), mr = ke(!1), Hr = ke(!0), pr = ke(0), Ya = ke(null), Ha = ke(null), Qr = ke(async () => {
  }), ji = (k, B) => {
    const re = new Set(k.map((Ee) => Ee.id)), me = B.filter((Ee) => !re.has(Ee.id));
    return [...k, ...me];
  }, Qa = (k) => Me.isCancel(k) || k instanceof Error && k.name === "AbortError", Vr = () => {
    var k, B;
    (k = ct.current) == null || k.abort(), (B = Bt.current) == null || B.abort();
  }, gr = () => {
    Vr();
    const k = new AbortController();
    return ct.current = k, k;
  }, Ni = () => {
    var B;
    (B = Bt.current) == null || B.abort();
    const k = new AbortController();
    return Bt.current = k, k;
  }, Va = async (k) => {
    const B = await (Te == null ? void 0 : Te.getFromStorage(
      Fe,
      P.ORG_NAME
    )), re = await Be(Te, Fe);
    if (k.minimumApprovalCount && Te)
      try {
        const me = await Promise.race([
          Te.aeadDecryptWithAssociatedData(
            k.minimumApprovalCount,
            B,
            re
          ),
          new Promise(
            (Ee, Ge) => setTimeout(
              () => Ge(new Error("minimumApprovalCount decrypt timeout")),
              8e3
            )
          )
        ]);
        k.minimumApprovalCount = me;
      } catch (me) {
        console.warn(
          "[BayunAdmin] minimumApprovalCount decrypt failed; continuing with ciphertext",
          me
        );
      }
    return k;
  }, za = (k) => {
    Lt.current = k.nextCursor ?? null, Yr.current = !!k.hasMore;
  }, zr = () => {
    Lt.current = null, Yr.current = !1;
  };
  he(() => {
    (async () => (await Fn(a, 8e3), await Ki(), await Ti()))();
  }, []), he(() => () => Ga(a.id), []);
  const Wa = ke(!1), Ii = () => {
    Wa.current || (Wa.current = !0, Fa(a.id, {
      onNotification: (k, B) => {
        Qe(k, B ?? "error");
      },
      onActivateSuccess: (k) => {
        for (const B of k)
          Pt(
            g,
            B.member.id,
            ge.APPROVED,
            (re) => mt.current === Mt || re.memberStatus === mt.current
          ), ra(
            g,
            B.member.id,
            B.trimmedUpdatedMemberPublicKey
          );
      }
    }));
  }, Ti = async () => {
    if (!Te) return;
    const [k, B, re, me] = await Promise.all([
      Te.getFromStorage(Fe, P.FIRST_TIME_LOG_IN),
      Te.getFromStorage(Fe, P.USER_ID),
      Te.getFromStorage(Fe, P.EMAIL_ADDRESS),
      Te.getFromStorage(Fe, "email")
    ]), Ee = typeof re == "string" && re.trim() || typeof me == "string" && me.trim() || (typeof B == "string" && B.includes("@") ? B.trim() : "") || "", Ge = (k === !0 || k === "true" || k === "1") && ua(B, Ee);
    T(Ge);
  }, ki = (k, B = "error") => {
    var Ee;
    if (k.some(
      (Ge) => ja(Ge.errorMessage)
    )) {
      Qe(Kr, "info");
      return;
    }
    const me = (Ee = k.find((Ge) => Ge.errorMessage)) == null ? void 0 : Ee.errorMessage;
    me && Qe(me, B);
  };
  he(() => {
    if (x && S) {
      const k = Et.current, B = Qt.current !== null && Qt.current !== n;
      if (k || B) {
        k && (Et.current = !1), Qt.current = n, Ze.current && (clearTimeout(Ze.current), Ze.current = null);
        const re = gr();
        _(/* @__PURE__ */ new Set()), zt(r, re.signal);
      } else
        Qt.current = n;
    }
  }, [x, S, n]), he(() => {
    if (Vt.current && r.length === 0)
      return;
    if (!(r.length === 0 || r.length >= 3)) {
      Ze.current && (clearTimeout(Ze.current), Ze.current = null);
      return;
    }
    return Ze.current && clearTimeout(Ze.current), Vr(), x && S && (Ze.current = setTimeout(() => {
      const B = gr();
      _(/* @__PURE__ */ new Set()), zt(r, B.signal);
    }, 400)), () => {
      Ze.current && clearTimeout(Ze.current);
    };
  }, [r, x, S]), he(() => () => {
    Ze.current && clearTimeout(Ze.current), Vr();
  }, []), he(() => {
    const k = Ya.current, B = Ha.current, re = !!(m != null && m.hasMore);
    if (!k || !B || w || !re)
      return;
    const me = new IntersectionObserver(
      (De) => {
        var qe;
        (qe = De[0]) != null && qe.isIntersecting && Qr.current();
      },
      { root: k, rootMargin: "120px", threshold: 0 }
    );
    me.observe(B);
    const Ge = requestAnimationFrame(() => {
      const De = k.getBoundingClientRect();
      B.getBoundingClientRect().top <= De.bottom + 120 && Qr.current();
    });
    return () => {
      cancelAnimationFrame(Ge), me.disconnect();
    };
  }, [w, m == null ? void 0 : m.hasMore, (nn = m == null ? void 0 : m.memberResponses) == null ? void 0 : nn.length]), he(() => {
    He && (Qe(
      jt || "You have pending approvals",
      "info"
    ), Nt(!1));
  }, [He, jt, Nt]);
  const Ki = async () => {
    if (!Te) {
      console.warn("Bayun internal bridge not available"), y(!1), h({
        kind: "generic",
        message: "Could not reach the Bayun SDK. Please reload the page."
      });
      return;
    }
    try {
      const [k, B, re, me, Ee] = await Promise.all([
        Te.getFromStorage(Fe, P.MEMBER_APP_ID),
        Te.getFromStorage(Fe, P.ORG_KEY),
        Te.getFromStorage(Fe, P.ORG_NAME),
        Te.getFromStorage(
          Fe,
          P.LMS_TRANSACTION_KEY
        ),
        Te.getFromStorage(Fe, P.MEMBER_STATUS)
      ]), Ge = me || (B && re ? await Te.generateHMacHash(
        await Be(Te, Fe),
        "lms" + re
      ) : null);
      M(k), K(Ge);
      const De = String(Ee || "").toLowerCase();
      j(
        De === ge.SECURITY_ADMIN.toLowerCase() || De === "securityadmin"
      ), (!k || !Ge) && (y(!1), h({
        kind: "generic",
        message: "Admin session is not ready (missing member or org keys). Complete login and approval, then reopen Admin from the app."
      }));
    } catch (k) {
      if (console.error("Error loading keys", k), y(!1), At(k, Fe)) {
        h({
          kind: "session_over",
          message: "Your session has ended. Please sign in again."
        });
        return;
      }
      h({
        kind: "generic",
        message: "Failed to load members. Please try again."
      });
    }
  };
  he(() => {
    if (!z && !o) return;
    const k = (B) => {
      const re = B.target;
      re instanceof Element && (re.closest(".more-actions") || re.closest(".action-menu")) || (U(null), J(null), c(!1), u(null));
    };
    return document.addEventListener("mousedown", k), () => {
      document.removeEventListener("mousedown", k);
    };
  }, [z, o]);
  const qa = (k, B) => {
    if (k.stopPropagation(), z === B.id) {
      U(null), J(null);
      return;
    }
    const me = k.currentTarget.getBoundingClientRect(), Ee = 240;
    let Ge = me.bottom + 6, De = me.left - Ee;
    if (Yn()) {
      U(B.id), J(null);
      return;
    }
    U(B.id), J({ top: Ge, left: De });
  }, zt = async (k = "", B, re) => {
    var Ge, De, qe, pt, sn, on;
    if (!x || !S)
      return;
    const me = ++pr.current, Ee = () => me === pr.current;
    try {
      y(!0), Hr.current = !0, oe(!1), mr.current = !1, h(null), A(null), zr();
      const We = await ze.fetchMembers(
        a.id,
        {
          memberAppId: x,
          lmsTransactionKey: S,
          searchParameter: k,
          memberStatus: n === Mt ? null : n
        },
        B
      );
      if (!Ee() || B != null && B.aborted || (await Va(We), !Ee() || B != null && B.aborted))
        return;
      g(We), za(We), typeof We.totalNoOfMember == "number" ? A(We.totalNoOfMember) : A(null);
    } catch (We) {
      if (Qa(We) || B != null && B.aborted || !Ee())
        return;
      const Jr = Me.isAxiosError(We) ? {
        status: (Ge = We.response) == null ? void 0 : Ge.status,
        errorType: (qe = (De = We.response) == null ? void 0 : De.data) == null ? void 0 : qe.errorType,
        errorMessage: (sn = (pt = We.response) == null ? void 0 : pt.data) == null ? void 0 : sn.errorMessage,
        message: We.message
      } : We instanceof Error ? { message: We.message, name: We.name } : { raw: String(We) };
      if (console.error(
        "Error fetching members",
        typeof Jr == "object" ? JSON.stringify(Jr) : Jr
      ), Me.isAxiosError(We) && ((on = We.response) != null && on.data)) {
        const cn = We.response.data;
        if (cn.errorType === "ACCESS_DENIED") {
          if (!(re != null && re.accessDeniedRetried) && Te)
            return console.warn(
              "[BayunAdmin] ACCESS_DENIED on resetAndFetch; retrying after session settle"
            ), await Fn(a, 5e3), await new Promise((mo) => window.setTimeout(mo, 1200)), zt(k, B, {
              accessDeniedRetried: !0
            });
          if (!Ee())
            return;
          h({
            kind: "access_denied",
            message: cn.errorMessage || "Access Denied"
          }), g(null), A(null), zr();
          return;
        }
      }
      if (!Ee())
        return;
      h({
        kind: "generic",
        message: "Failed to load members. Please try again."
      }), g(null), A(null), zr();
    } finally {
      if (B != null && B.aborted || !Ee())
        return;
      Vt.current = !1, y(!1), Hr.current = !1, Ii();
    }
  }, Ci = async () => {
    if (!Yr.current || mr.current || Hr.current || Lt.current == null || !x || !S)
      return;
    const k = ++pr.current, B = () => k === pr.current;
    mr.current = !0, oe(!0);
    const re = Ni();
    try {
      const me = await ze.fetchMembers(
        a.id,
        {
          memberAppId: x,
          lmsTransactionKey: S,
          cursor: Lt.current,
          searchParameter: ur.current,
          memberStatus: mt.current === Mt ? null : mt.current
        },
        re.signal
      );
      if (!B() || re.signal.aborted || (await Va(me), !B() || re.signal.aborted))
        return;
      g((Ee) => Ee ? {
        ...me,
        memberResponses: ji(
          Ee.memberResponses || [],
          me.memberResponses || []
        ),
        totalNoOfMember: me.totalNoOfMember ?? Ee.totalNoOfMember
      } : me), za(me);
    } catch (me) {
      if (Qa(me) || re.signal.aborted || !B())
        return;
      console.error("Error loading more members", me), Qe("Failed to load more members. Please try again.", "error");
    } finally {
      if (re.signal.aborted || !B())
        return;
      mr.current = !1, oe(!1);
    }
  };
  Qr.current = Ci;
  const Ri = (k) => {
    s(k), _(/* @__PURE__ */ new Set());
  }, Xa = (k) => {
    i(k), _(/* @__PURE__ */ new Set());
  }, Ja = (k) => {
    if (o) {
      c(!1), u(null);
      return;
    }
    const B = k.currentTarget.getBoundingClientRect();
    u({
      top: B.bottom + 8,
      left: B.left
    }), c(!0);
  }, Za = (k) => n === Mt || k.memberStatus === n, _a = (k) => {
    k.length !== 0 && _((B) => {
      const re = new Set(B);
      return k.forEach((me) => re.delete(me)), re;
    });
  }, yr = () => m != null && m.memberResponses ? m.memberResponses : [], Di = (k) => ud({
    row: k,
    filteredData: m,
    isSecurityAdmin: R,
    handleActivateMember: Gi,
    handlePromoteMember: Fi,
    handlePromoteAdmin: Ui
  }), Oi = (k) => md({
    row: k,
    filteredData: m,
    isSecurityAdmin: R,
    handleDemoteAdmin: Vi,
    handleDeactivateMember: zi,
    handleDemoteSecurityAdmin: Wi
  }), Bi = (k) => pd({
    row: k,
    filteredData: m,
    deleteMember: qi,
    setOpenActionMenuMemberId: U,
    setActionMenuPosition: J
  }), Li = async (k, B) => {
    if (!ae) {
      pe(k);
      try {
        await B();
      } finally {
        pe(null);
      }
    }
  }, Gi = async (k) => {
    await Li(k.id, async () => {
      const B = await Na(Fe, [k], Te, !0), re = [];
      for (const me of B.successes)
        re.push(me.member.id), Pt(
          g,
          me.member.id,
          ge.APPROVED,
          Za
        ), ra(
          g,
          me.member.id,
          me.trimmedUpdatedMemberPublicKey
        ), Qe(
          `Member ${me.member.orgMemberId} activated successfully!`,
          "success"
        );
      _a(re), ki(B.errors, "error");
    });
  }, Fi = async (k) => {
    await ad(
      Fe,
      k,
      Te,
      g,
      Qe
    );
  }, Ui = (k) => {
    ne(k), W("promote"), d(""), b("");
    const B = (m == null ? void 0 : m.minimumApprovalCount) || "1";
    ie(B), Wt(B, "submitPromoteAdmin"), I(!0);
  }, Wt = (k, B) => {
    const re = (m == null ? void 0 : m.securityAdminCount) || 0, me = new RegExp("^[0-9]*$");
    if (b(""), d(""), k !== "") {
      if (isNaN(Number(k)) || !me.test(k))
        return b("Please enter a numeric value"), !1;
      if (k === "1")
        d(
          re === 2 && B === "submitDemoteSecurityAdmin" ? "You would be the only Security Admin left when this transaction is completed" : "Any Security Admin will be able to complete a transaction without consent from anyone else"
        );
      else {
        if (Number(k) < 1)
          return b(
            "Please enter a value greater than or equal to 1"
          ), !1;
        if (B === "submitPromoteAdmin") {
          if (Number(k) === Number(re) + 1)
            d(
              "All the Security Admins will be required to approve any future transaction"
            );
          else if (Number(k) > Number(re) + 1)
            return b(
              `Please enter a value less than or equal to the future number of Security Admins (i.e. ${Number(re) + 1})`
            ), !1;
        } else if (B === "submitDemoteSecurityAdmin") {
          if (Number(k) === re - 1)
            d(
              "All the Security Admins will be required to approve any future transaction"
            );
          else if (Number(k) > re - 1)
            return b(
              `Please enter a value less than or equal to the future number of Security Admins (i.e. ${re - 1})`
            ), !1;
        }
      }
    }
    return !0;
  }, Yi = (k) => {
    const B = k.replace(/[^0-9]/g, "");
    ie(B), Wt(B, G === "promote" ? "submitPromoteAdmin" : "submitDemoteSecurityAdmin");
  }, Wr = () => {
    I(!1), ne(null), W(null), ie(""), d(""), b("");
  }, Hi = async () => {
    if (q && Wt(ee, "submitPromoteAdmin")) {
      te(!0);
      try {
        await sd(
          Fe,
          q,
          ee,
          x,
          Te,
          m,
          g,
          Qe
        ), Wr();
      } finally {
        te(!1);
      }
    }
  }, Qi = async () => {
    if (q && Wt(ee, "submitDemoteSecurityAdmin")) {
      te(!0);
      try {
        await id(
          Fe,
          q,
          ee,
          x,
          Te,
          m,
          g,
          Qe,
          Wr
        );
      } finally {
        te(!1);
      }
    }
  }, Vi = async (k) => {
    await od(
      a.id,
      k,
      g,
      Qe
    );
  }, zi = async (k) => {
    await cd(
      a.id,
      k,
      g,
      Qe,
      () => {
        const B = gr();
        return zt(r, B.signal);
      }
    );
  }, Wi = (k, B, re) => {
    ne(k), W("demote"), d(""), b("");
    const me = parseInt(B, 10);
    let Ee;
    me === re ? Ee = (re - 1).toString() : Ee = B, ie(Ee), Wt(Ee, "submitDemoteSecurityAdmin"), I(!0);
  }, qi = async (k) => {
    await dd(a.id, k, Qe, () => {
      const B = gr();
      return zt(r, B.signal);
    });
  }, $a = (k) => {
    _((B) => {
      const re = new Set(B);
      return re.has(k) ? re.delete(k) : re.add(k), re;
    });
  }, Xi = () => {
    if (!(m != null && m.memberResponses)) return;
    const k = yr();
    if (k.length > 0 && k.every((re) => C.has(re.id)))
      _(/* @__PURE__ */ new Set());
    else {
      const re = new Set(k.map((me) => me.id));
      _(re);
    }
  }, en = () => {
    const k = yr();
    return k.length === 0 ? [] : k.filter((B) => C.has(B.id));
  }, xt = () => {
    const k = en();
    return k.length === 0 ? [] : k.filter(
      (B) => kt(B) && (B.memberStatus === ge.AUTO_APPROVED || B.memberStatus === ge.REGISTERED || B.memberStatus === ge.CANCELLED)
    );
  }, tn = () => xt().some(
    (k) => k.memberStatus === ge.CANCELLED
  ), rn = () => {
    const k = en();
    return k.length === 0 ? !1 : k.every(
      (B) => kt(B) && (B.memberStatus === ge.AUTO_APPROVED || B.memberStatus === ge.REGISTERED || B.memberStatus === ge.CANCELLED)
    );
  }, Ji = () => {
    if (!rn()) {
      Qe(
        "This action works only when all selected members are Registered, AutoApproved, or Cancelled.",
        "info"
      );
      return;
    }
    if (xt().length === 0) {
      Qe("No approvable members selected.", "info");
      return;
    }
    O(!0);
  }, qr = () => {
    O(!1);
  }, Zi = async () => {
    const k = xt();
    if (k.length === 0) {
      Qe("No approvable members selected.", "info"), qr();
      return;
    }
    Y(!0);
    const B = k.some(
      (De) => De.memberStatus === ge.CANCELLED
    ), re = await Na(
      Fe,
      k,
      Te,
      !1
    ), me = [];
    for (const De of re.successes)
      me.push(De.member.id), Pt(
        g,
        De.member.id,
        ge.APPROVED,
        Za
      ), ra(
        g,
        De.member.id,
        De.trimmedUpdatedMemberPublicKey
      );
    Y(!1), qr(), _a(me);
    const Ee = re.successes.length, Ge = re.errors.length;
    if (Ge === 0)
      Qe(
        B ? `Successfully activated ${Ee} member(s)!` : `Successfully approved ${Ee} member(s)!`,
        "success"
      );
    else {
      if (re.errors.every(
        (qe) => ja(qe.errorMessage)
      )) {
        Qe(Kr, "info");
        return;
      }
      Qe(
        B ? `Activated ${Ee} member(s). Failed to activate ${Ge} member(s).` : `Approved ${Ee} member(s). Failed to approve ${Ge} member(s).`,
        "error"
      );
    }
  }, _i = () => L ? /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", "data-testid": "promote-admin-popup", children: /* @__PURE__ */ e.jsxs("div", { className: "add-participant-popup-content promote-admin-popup-content", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "promote-admin-popup-header", children: [
      /* @__PURE__ */ e.jsx(
        "h3",
        {
          className: "promote-admin-popup-title",
          "data-testid": "promote-admin-popup-title",
          "data-popup-mode": G,
          children: G === "promote" ? "Promote to Security Admin" : "Demote Security Admin to Admin"
        }
      ),
      q && /* @__PURE__ */ e.jsx("p", { className: "promote-admin-popup-subtitle", children: q.orgMemberId })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "popup-form", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "approval-count-display", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "approval-count-label-wrapper", children: [
          /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "approval-count-label-icon",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e.jsx("span", { className: "approval-count-label-text", children: "No. of Approvals Required For this Transaction" })
        ] }),
        /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "approval-count-value",
            "data-testid": "current-approval-count",
            children: (m == null ? void 0 : m.minimumApprovalCount) || "1"
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "approval-count-description", children: "Specify the new minimum number of Security Admins required for approvals. (This will take effect after the transaction is completed.)" }),
      /* @__PURE__ */ e.jsxs("div", { className: "approval-count-input-wrapper", children: [
        /* @__PURE__ */ e.jsx(
          "label",
          {
            htmlFor: "minimumApprovalCount",
            className: "approval-count-input-label",
            children: "Edit New Minimum Approval Count"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "text",
            id: "minimumApprovalCount",
            "data-testid": "minimum-approval-count-input",
            value: ee,
            onChange: (k) => Yi(k.target.value),
            placeholder: "Enter number",
            className: `approval-count-input ${v ? "error" : ""}`
          }
        )
      ] }),
      D && /* @__PURE__ */ e.jsxs("div", { id: "warningMessagePopUp", className: "approval-count-warning", children: [
        /* @__PURE__ */ e.jsx(
          "span",
          {
            className: "approval-count-warning-icon",
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ e.jsx("span", { children: D })
      ] }),
      v && /* @__PURE__ */ e.jsxs("div", { id: "errorMessagePopUp", className: "approval-count-error", children: [
        /* @__PURE__ */ e.jsx(
          "span",
          {
            className: "approval-count-error-icon",
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ e.jsx("span", { children: v })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "popup-actions", children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            onClick: Wr,
            className: "popup-button-cancel",
            disabled: $,
            "data-testid": "promote-admin-cancel",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ e.jsx(
          Se,
          {
            type: "button",
            onClick: G === "promote" ? Hi : Qi,
            disabled: !!v || !ee,
            className: "popup-button-submit",
            loading: $,
            loadingText: "Submitting...",
            "data-testid": "promote-admin-submit",
            children: "Submit"
          }
        )
      ] })
    ] })
  ] }) }) : null, $i = () => {
    if (!Q) return null;
    const k = tn();
    return /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "add-participant-popup-content approve-all-popup-content", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "approve-all-popup-header", children: [
        /* @__PURE__ */ e.jsx("h3", { className: "approve-all-popup-title", children: k ? "Activate All Members" : "Approve All Members" }),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "approval-count-warning",
            style: { marginTop: "var(--space-2)" },
            children: [
              /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "approval-count-warning-icon",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: k ? "Are you sure you want to activate all these selected members?" : "Are you sure you want to approve all these selected members?" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "popup-form", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "approve-all-member-list", children: [
          /* @__PURE__ */ e.jsx("div", { className: "approve-all-list-header", children: /* @__PURE__ */ e.jsxs("span", { className: "approve-all-list-title", children: [
            "Selected Members (",
            xt().length,
            ")"
          ] }) }),
          /* @__PURE__ */ e.jsx("div", { className: "approve-all-list-container", children: xt().length > 0 ? /* @__PURE__ */ e.jsx("ul", { className: "approve-all-member-list-items", children: xt().map((B) => /* @__PURE__ */ e.jsx("li", { className: "approve-all-member-item", children: /* @__PURE__ */ e.jsx("span", { className: "approve-all-member-id", children: B.orgMemberId }) }, B.id)) }) : /* @__PURE__ */ e.jsx("div", { className: "approve-all-empty-state", children: /* @__PURE__ */ e.jsx("p", { children: "No approvable members selected." }) }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "popup-actions", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              onClick: qr,
              className: "popup-button-cancel",
              disabled: F,
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ e.jsx(
            Se,
            {
              type: "button",
              onClick: Zi,
              disabled: xt().length === 0,
              className: "popup-button-submit",
              loading: F,
              loadingText: k ? "Activating..." : "Approving...",
              children: k ? "Activate All" : "Approve All"
            }
          )
        ] })
      ] })
    ] }) });
  }, Xr = () => {
    U(null), J(null);
  }, an = (k, B) => {
    const re = Di(k), me = Oi(k), Ee = () => k.memberStatus === ge.CANCELLED ? "Activate" : k.memberStatus === ge.APPROVED ? "Promote to Admin" : k.memberStatus === ge.ADMIN ? "Promote to Security Admin" : "Approve", Ge = () => k.memberStatus === ge.SECURITY_ADMIN ? "Demote to Admin" : k.memberStatus === ge.ADMIN ? "Demote to Regular Member" : k.memberStatus === ge.APPROVED || k.memberStatus === ge.AUTO_APPROVED ? "Deactivate" : "Demote", De = ae === k.id;
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: `action-menu ${B === "mobile" ? "action-menu-mobile" : "action-menu-desktop"}`,
        "data-testid": B === "desktop" ? "member-action-menu" : void 0,
        style: B === "desktop" && X ? {
          position: "fixed",
          top: X.top,
          left: X.left
        } : void 0,
        onMouseDown: (qe) => qe.stopPropagation(),
        children: [
          re.show && /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "action-menu-item",
              "data-testid": "member-action-promote",
              "data-action-label": Ee(),
              onClick: () => {
                De || (Xr(), re.onClick());
              },
              title: re.title,
              disabled: re.disabled || !!ae,
              style: re.style,
              children: [
                De && /* @__PURE__ */ e.jsx("div", { className: "btn-spinner", "aria-hidden": "true" }),
                Ee()
              ]
            }
          ),
          me.show && /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "action-menu-item",
              "data-testid": "member-action-demote",
              "data-action-label": Ge(),
              onClick: () => {
                De || (Xr(), me.onClick());
              },
              title: me.title,
              disabled: me.disabled || !!ae,
              style: me.style,
              children: [
                De && /* @__PURE__ */ e.jsx("div", { className: "btn-spinner", "aria-hidden": "true" }),
                Ge()
              ]
            }
          ),
          (() => {
            const qe = Bi(k);
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: "action-menu-item",
                "data-testid": "member-action-delete",
                onClick: () => {
                  De || (Xr(), qe.onClick());
                },
                disabled: qe.disabled || !!ae,
                title: qe.title,
                style: qe.style,
                children: [
                  De && /* @__PURE__ */ e.jsx("div", { className: "btn-spinner", "aria-hidden": "true" }),
                  "Delete"
                ]
              }
            );
          })()
        ]
      }
    );
  }, eo = (k) => z !== k.id ? null : an(k, "mobile"), to = () => {
    if (Yn() || !z || !X || !m)
      return null;
    const k = m.memberResponses.find(
      (B) => B.id === z
    ) || null;
    return k ? an(k, "desktop") : null;
  }, ro = () => !o || !l ? null : /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "header-filter-menu",
      role: "menu",
      style: {
        position: "fixed",
        top: l.top,
        left: l.left
      },
      onMouseDown: (k) => k.stopPropagation(),
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "header-filter-title", children: "Status" }),
        oi.map((k) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            role: "menuitemradio",
            "aria-checked": n === k.value,
            className: `header-filter-item ${n === k.value ? "active" : ""}`,
            onClick: () => {
              Xa(k.value), c(!1), u(null);
            },
            children: k.label
          },
          k.value
        ))
      ]
    }
  ), ao = () => n === Mt ? null : /* @__PURE__ */ e.jsxs("div", { className: "active-status-filter-bar", children: [
    /* @__PURE__ */ e.jsxs("span", { className: "active-status-filter-label", children: [
      "Showing status:",
      /* @__PURE__ */ e.jsx("span", { className: "active-status-filter-value", children: wr(n) })
    ] }),
    /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "active-status-filter-clear",
        onClick: () => Xa(Mt),
        children: "Clear filter"
      }
    )
  ] }), no = () => {
    const k = yr().length;
    if (!m) return null;
    const B = p != null ? `Showing ${k} of ${p} members` : `Showing ${k} members`;
    return /* @__PURE__ */ e.jsx("div", { className: "members-list-count", children: /* @__PURE__ */ e.jsx("span", { className: "page-info", children: B }) });
  }, so = (k) => {
    V((B) => {
      const re = new Set(B);
      return re.has(k) ? re.delete(k) : re.add(k), re;
    });
  }, io = (k, B) => {
    if (B !== "true")
      return "role-badge role-badge-pending";
    const re = k.toLowerCase();
    return re === ge.SECURITY_ADMIN.toLowerCase() ? "role-badge role-badge-security-admin" : re === ge.ADMIN.toLowerCase() || re === ge.APPROVED.toLowerCase() || re === ge.AUTO_APPROVED.toLowerCase() ? "role-badge role-badge-member" : re === ge.REGISTERED.toLowerCase() ? "role-badge role-badge-viewer" : "role-badge role-badge-default";
  }, oo = () => {
    const k = yr();
    return /* @__PURE__ */ e.jsxs("table", { className: "custom-table members-list-table", children: [
      /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
        /* @__PURE__ */ e.jsx("th", { children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "table-header-select",
            onMouseDown: (B) => B.stopPropagation(),
            children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: k.length > 0 && k.every(
                    (B) => C.has(B.id)
                  ),
                  onChange: Xi,
                  title: "Select all members"
                }
              ),
              /* @__PURE__ */ e.jsx("div", { className: "header-filter-wrapper", children: /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "header-filter-trigger",
                  onClick: Ja,
                  title: `Filter members by status (current: ${wr(n)})`,
                  "aria-haspopup": "menu",
                  "aria-expanded": o,
                  children: /* @__PURE__ */ e.jsx("span", { className: "header-filter-icon", "aria-hidden": "true", children: "▾" })
                }
              ) })
            ]
          }
        ) }),
        /* @__PURE__ */ e.jsx("th", { children: "Member ID" }),
        /* @__PURE__ */ e.jsx("th", { children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ e.jsx("div", { children: "Status" }),
              /* @__PURE__ */ e.jsx(Ue, { content: Ul })
            ]
          }
        ) }),
        /* @__PURE__ */ e.jsx("th", { children: "Linked User ID" }),
        /* @__PURE__ */ e.jsx("th", { children: "Passphrase enabled" }),
        /* @__PURE__ */ e.jsx("th", { children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center"
            },
            children: [
              "MFA Setting",
              /* @__PURE__ */ e.jsx(Ue, { content: Yl, wide: !0 })
            ]
          }
        ) }),
        /* @__PURE__ */ e.jsx("th", { style: { width: "5%" } })
      ] }) }),
      /* @__PURE__ */ e.jsx("tbody", { children: k.length > 0 ? k.map((B, re) => {
        var qe;
        const me = N.has(B.id), Ee = kt(B) ? ka(B.memberStatus) : "Authorization Pending", Ge = Un(B) ? Md(B.multiFactorAuthentication) : "N/A", De = ci(B.linkedUserId) ? B.isPassphraseSet ? "Yes" : "No" : "N/A";
        return /* @__PURE__ */ e.jsxs(Rt, { children: [
          /* @__PURE__ */ e.jsxs(
            "tr",
            {
              className: "member-row-desktop",
              "data-testid": `member-row-${B.orgMemberId}`,
              children: [
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: C.has(B.id),
                    onChange: () => $a(B.id),
                    title: "Select member",
                    "data-testid": `member-select-${B.orgMemberId}`
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { className: "actions-cell", children: /* @__PURE__ */ e.jsx("div", { className: "member-cell", children: /* @__PURE__ */ e.jsx("span", { className: "member-id", children: B.orgMemberId }) }) }),
                /* @__PURE__ */ e.jsx("td", { className: "actions-cell", children: kt(B) ? /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "member-status-active",
                    "data-testid": `member-status-${B.orgMemberId}`,
                    "data-member-status": B.memberStatus,
                    "data-member-authorized": "true",
                    children: /* @__PURE__ */ e.jsx("span", { className: "member-status-text", children: Ee })
                  }
                ) : /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "member-status-inactive",
                    "data-testid": `member-status-${B.orgMemberId}`,
                    "data-member-status": B.memberStatus,
                    "data-member-authorized": "false",
                    children: /* @__PURE__ */ e.jsx("span", { className: "member-status-text", children: Ee })
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { children: B.linkedUserId || "—" }),
                /* @__PURE__ */ e.jsx("td", { children: De }),
                /* @__PURE__ */ e.jsx("td", { children: Un(B) ? /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `mfa-badge mfa-${(qe = B.multiFactorAuthentication) == null ? void 0 : qe.toLowerCase()}`,
                    children: Ge
                  }
                ) : "N/A" }),
                /* @__PURE__ */ e.jsx("td", { style: { width: "5%" }, children: /* @__PURE__ */ e.jsx("div", { className: "action-buttons", children: /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "action-menu-wrapper",
                    onMouseDown: (pt) => pt.stopPropagation(),
                    children: /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "more-actions",
                        onClick: (pt) => qa(pt, B),
                        title: "More actions",
                        "data-testid": `member-actions-${B.orgMemberId}`,
                        children: /* @__PURE__ */ e.jsx("span", { className: "more-actions-icon", children: "⋮" })
                      }
                    )
                  }
                ) }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "tr",
            {
              className: `member-row-mobile member-mobile-card ${me ? "expanded" : ""}`,
              children: /* @__PURE__ */ e.jsxs("td", { colSpan: 7, className: "member-card-shell", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "member-card-checkbox",
                      checked: C.has(B.id),
                      onChange: () => $a(B.id),
                      title: "Select member"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-field-label", children: "Member ID" }),
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-email", children: B.orgMemberId })
                  ] }),
                  /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "action-menu-wrapper member-card-menu-wrapper",
                      onMouseDown: (pt) => pt.stopPropagation(),
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `more-actions member-card-menu ${z === B.id ? "is-open" : ""}`,
                            onClick: (pt) => qa(pt, B),
                            title: "More actions",
                            "aria-expanded": z === B.id,
                            "aria-haspopup": "menu",
                            children: /* @__PURE__ */ e.jsx("span", { className: "more-actions-icon", children: "⋮" })
                          }
                        ),
                        eo(B)
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "member-card-fields", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-field", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-field-label", children: "Status" }),
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: kt(B) ? io(
                          B.memberStatus,
                          B.isAuthorized
                        ) : "role-badge role-badge-pending",
                        children: Ee
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-field", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-field-label", children: "MFA Setting" }),
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-field-value", children: Ge })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "member-card-details-btn",
                    onClick: () => so(B.id),
                    "aria-expanded": me,
                    "aria-label": me ? "Collapse member details" : "Expand member details",
                    children: [
                      /* @__PURE__ */ e.jsx("span", { children: "Details" }),
                      /* @__PURE__ */ e.jsx(
                        "svg",
                        {
                          className: "member-expand-chevron",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ e.jsx(
                            "path",
                            {
                              d: "M8 10l4 4 4-4",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          )
                        }
                      )
                    ]
                  }
                ),
                me && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "member-detail-icon", "aria-hidden": "true", children: "🔗" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Linked User ID" }),
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: B.linkedUserId || B.orgMemberId || "—" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "member-detail-icon", "aria-hidden": "true", children: "🛡" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Passphrase Enabled" }),
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: De })
                    ] })
                  ] })
                ] })
              ] })
            }
          )
        ] }, B.id || re);
      }) : /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { colSpan: 7, className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
        /* @__PURE__ */ e.jsx("div", { className: "empty-icon", "aria-hidden": "true" }),
        /* @__PURE__ */ e.jsx("h3", { children: "No members found" }),
        /* @__PURE__ */ e.jsx("p", { children: "Try adjusting your search criteria or add new members." })
      ] }) }) }) })
    ] });
  }, co = (k) => {
    if (!k) return null;
    const B = k.kind === "access_denied", re = k.kind === "session_over", me = k.message;
    return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx("div", { className: "error-state", children: /* @__PURE__ */ e.jsxs("div", { className: "error-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "error-icon", children: "🚫" }),
      /* @__PURE__ */ e.jsx("h3", { children: B ? "Access Denied" : re ? "Session ended" : "Unable to load members" }),
      /* @__PURE__ */ e.jsx("p", { children: me }),
      B ? /* @__PURE__ */ e.jsx("p", { className: "error-hint", children: "You don't have permission to view the member list. Please contact your administrator." }) : /* @__PURE__ */ e.jsx("p", { className: "error-hint", children: "Sign out and sign back in as an Admin or Security Admin, then reopen Bayun Dashboard. This is not caused by an empty member list." })
    ] }) }) });
  }, lo = () => t("Loading members..."), uo = () => {
    const k = xt(), B = rn(), re = tn();
    return /* @__PURE__ */ e.jsxs("div", { className: "search-member", children: [
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn approve approve-all-btn",
          onClick: Ji,
          disabled: !B,
          style: {
            display: B ? "block" : "none"
          },
          title: B ? re ? `Activate ${k.length} selected member(s)` : `Approve ${k.length} selected member(s)` : "Select members to approve or activate",
          children: re ? "Activate All" : "Approve All"
        }
      ),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "text",
          placeholder: "Search by Member ID",
          value: r,
          onChange: (me) => Ri(me.target.value),
          "data-testid": "member-search"
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: "member-status-filter-narrow",
          onClick: Ja,
          title: `Filter members by status (current: ${wr(n)})`,
          "aria-haspopup": "menu",
          "aria-expanded": o,
          "data-testid": "member-status-filter",
          children: [
            /* @__PURE__ */ e.jsx("span", { children: "Status" }),
            /* @__PURE__ */ e.jsxs("span", { className: "member-status-filter-narrow-value", children: [
              wr(n),
              /* @__PURE__ */ e.jsx("span", { className: "member-status-filter-narrow-caret", "aria-hidden": "true", children: "▾" })
            ] })
          ]
        }
      )
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "members-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Members",
        subtitle: "Manage member permissions and access",
        actions: uo()
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "table-container members-table-container", children: w ? lo() : f ? co(f) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      ao(),
      /* @__PURE__ */ e.jsxs("div", { className: "members-list-scroll", ref: Ya, children: [
        oo(),
        /* @__PURE__ */ e.jsx(
          "div",
          {
            ref: Ha,
            className: "members-list-sentinel",
            "aria-hidden": "true"
          }
        ),
        le && /* @__PURE__ */ e.jsx("div", { className: "members-list-load-more", children: t("Loading more...") })
      ] }),
      no()
    ] }) }),
    _i(),
    $i(),
    ro(),
    to(),
    /* @__PURE__ */ e.jsx(
      ii,
      {
        isOpen: ve,
        onClose: () => T(!1)
      }
    ),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: fe,
        message: Ne,
        onClose: () => de(!1),
        type: Le
      }
    )
  ] });
}
const vr = (a) => {
  try {
    return new Date(a).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return a;
  }
}, Ia = (a) => {
  const t = a.match(/name=([^)]+)/);
  return t ? t[1] : a;
}, Er = (a) => Ia(a).toLowerCase().replace(/\s+/g, "-"), Hn = (a) => [...a].sort(
  (t, r) => new Date(r.actionAt).getTime() - new Date(t.actionAt).getTime()
);
function Sd() {
  const a = Ce(), { renderLoader: t } = Ve(), [r, s] = E(!0), [n, i] = E(null), [o, c] = E(null), [l, u] = E(/* @__PURE__ */ new Set()), [m, g] = E(
    /* @__PURE__ */ new Set()
  );
  he(() => {
    w();
  }, []);
  const w = async () => {
    var h, x;
    try {
      s(!0), c(null);
      const M = await Us.getApprovalHistoryList(a.id);
      i(M);
    } catch (M) {
      console.error("Error fetching approval history:", M);
      const S = M && typeof M == "object" && "response" in M && ((x = (h = M.response) == null ? void 0 : h.data) == null ? void 0 : x.message);
      c(
        S || "Failed to load approval history. Please try again."
      );
    } finally {
      s(!1);
    }
  }, y = (h) => {
    u((x) => {
      const M = new Set(x);
      return M.has(h) ? M.delete(h) : M.add(h), M;
    });
  }, p = (h) => {
    g((x) => {
      const M = new Set(x);
      return M.has(h) ? M.delete(h) : M.add(h), M;
    });
  }, A = Hn(
    (n == null ? void 0 : n.orgApplicationApprovalHistoryList) ?? []
  ), f = Hn(
    (n == null ? void 0 : n.memberApprovalHistoryList) ?? []
  );
  return /* @__PURE__ */ e.jsxs("div", { className: "notifications-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Notifications",
        subtitle: "View admin approval requests and recent action items"
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "notifications-content", children: r ? t(r, "Loading approval history...") : o ? /* @__PURE__ */ e.jsxs("div", { className: "notifications-error admin-mobile-card", children: [
      /* @__PURE__ */ e.jsx("p", { children: o }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn save notifications-retry-btn",
          onClick: w,
          children: "Retry"
        }
      )
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("section", { className: "notifications-section admin-mobile-card", children: [
        /* @__PURE__ */ e.jsxs("h2", { className: "notifications-section-title", children: [
          "Application Approval History",
          A.length > 0 ? /* @__PURE__ */ e.jsx("span", { className: "notifications-section-count", children: A.length }) : null
        ] }),
        A.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "table-container notifications-table-container", children: /* @__PURE__ */ e.jsxs("table", { className: "custom-table notifications-app-list-table mobile-card-list-table", children: [
          /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
            /* @__PURE__ */ e.jsx("th", { children: "App Name" }),
            /* @__PURE__ */ e.jsx("th", { children: "App ID" }),
            /* @__PURE__ */ e.jsx("th", { children: "Org" }),
            /* @__PURE__ */ e.jsx("th", { children: "Member ID" }),
            /* @__PURE__ */ e.jsx("th", { children: "Status" }),
            /* @__PURE__ */ e.jsx("th", { children: "Auto Approved" }),
            /* @__PURE__ */ e.jsx("th", { children: "Action Date" })
          ] }) }),
          /* @__PURE__ */ e.jsx("tbody", { children: A.map((h, x) => {
            const M = `app-${h.applicationId}-${x}`, S = l.has(M), K = Ia(h.status);
            return /* @__PURE__ */ e.jsxs(Rt, { children: [
              /* @__PURE__ */ e.jsxs("tr", { className: "notification-row-desktop", children: [
                /* @__PURE__ */ e.jsx("td", { children: h.applicationName || "—" }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "member-id", children: h.applicationId || "—" }) }),
                /* @__PURE__ */ e.jsx("td", { children: h.orgName || "—" }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "member-id", children: h.orgMemberId || "—" }) }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `status-badge status-${Er(h.status)}`,
                    children: K
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `auto-approved-badge ${h.autoApproved ? "auto-approved" : "manual"}`,
                    children: h.autoApproved ? "Yes" : "No"
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "operation-time", children: vr(h.actionAt) }) })
              ] }),
              /* @__PURE__ */ e.jsx(
                "tr",
                {
                  className: `notification-row-mobile member-row-mobile member-mobile-card ${S ? "expanded" : ""}`,
                  children: /* @__PURE__ */ e.jsxs("td", { colSpan: 7, className: "member-card-shell", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-card-leading", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "member-expand-btn",
                          onClick: () => y(M),
                          "aria-expanded": S,
                          "aria-label": S ? "Collapse details" : "Expand details",
                          children: /* @__PURE__ */ e.jsx(
                            "svg",
                            {
                              className: "member-expand-chevron",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ e.jsx(
                                "path",
                                {
                                  d: "M8 10l4 4 4-4",
                                  stroke: "currentColor",
                                  strokeWidth: "2",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round"
                                }
                              )
                            }
                          )
                        }
                      ) }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-card-email", children: h.applicationName || "—" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-card-meta", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `status-badge status-${Er(h.status)}`,
                              children: K
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "member-card-mfa", children: h.autoApproved ? "Auto approved" : "Manual" })
                        ] })
                      ] })
                    ] }),
                    S && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "member-detail-icon",
                            "aria-hidden": "true",
                            children: "#"
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "App ID" }),
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: h.applicationId || "—" })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "member-detail-icon",
                            "aria-hidden": "true",
                            children: "◫"
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Org" }),
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: h.orgName || "—" })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "member-detail-icon",
                            "aria-hidden": "true",
                            children: "👤"
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Member ID" }),
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: h.orgMemberId || "—" })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "member-detail-icon",
                            "aria-hidden": "true",
                            children: "◷"
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Action Date" }),
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: vr(h.actionAt) })
                        ] })
                      ] })
                    ] })
                  ] })
                }
              )
            ] }, M);
          }) })
        ] }) }) : /* @__PURE__ */ e.jsx("p", { className: "notifications-empty-state", children: "No application approval history available." })
      ] }),
      /* @__PURE__ */ e.jsxs("section", { className: "notifications-section admin-mobile-card", children: [
        /* @__PURE__ */ e.jsxs("h2", { className: "notifications-section-title", children: [
          "Member Approval History",
          f.length > 0 ? /* @__PURE__ */ e.jsx("span", { className: "notifications-section-count", children: f.length }) : null
        ] }),
        f.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "table-container notifications-table-container", children: /* @__PURE__ */ e.jsxs("table", { className: "custom-table notifications-member-list-table mobile-card-list-table", children: [
          /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
            /* @__PURE__ */ e.jsx("th", { children: "Approved For Member" }),
            /* @__PURE__ */ e.jsx("th", { children: "Action By Member" }),
            /* @__PURE__ */ e.jsx("th", { children: "Status" }),
            /* @__PURE__ */ e.jsx("th", { children: "Action Date" })
          ] }) }),
          /* @__PURE__ */ e.jsx("tbody", { children: f.map((h, x) => {
            const M = `member-${h.approvedForOrgMemberId}-${h.actionByOrgMemberId}-${x}`, S = m.has(M), K = Ia(h.status);
            return /* @__PURE__ */ e.jsxs(Rt, { children: [
              /* @__PURE__ */ e.jsxs("tr", { className: "notification-row-desktop", children: [
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "member-id", children: h.approvedForOrgMemberId || "—" }) }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "member-id", children: h.actionByOrgMemberId || "—" }) }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `status-badge status-${Er(h.status)}`,
                    children: K
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "operation-time", children: vr(h.actionAt) }) })
              ] }),
              /* @__PURE__ */ e.jsx(
                "tr",
                {
                  className: `notification-row-mobile member-row-mobile member-mobile-card ${S ? "expanded" : ""}`,
                  children: /* @__PURE__ */ e.jsxs("td", { colSpan: 4, className: "member-card-shell", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-card-leading", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "member-expand-btn",
                          onClick: () => p(M),
                          "aria-expanded": S,
                          "aria-label": S ? "Collapse details" : "Expand details",
                          children: /* @__PURE__ */ e.jsx(
                            "svg",
                            {
                              className: "member-expand-chevron",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ e.jsx(
                                "path",
                                {
                                  d: "M8 10l4 4 4-4",
                                  stroke: "currentColor",
                                  strokeWidth: "2",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round"
                                }
                              )
                            }
                          )
                        }
                      ) }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-card-email", children: h.approvedForOrgMemberId || "—" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-card-meta", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `status-badge status-${Er(h.status)}`,
                              children: K
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("span", { className: "member-card-mfa", children: [
                            "by ",
                            h.actionByOrgMemberId || "—"
                          ] })
                        ] })
                      ] })
                    ] }),
                    S && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "member-detail-icon",
                            "aria-hidden": "true",
                            children: "👤"
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Action By Member" }),
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: h.actionByOrgMemberId || "—" })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "member-detail-icon",
                            "aria-hidden": "true",
                            children: "◷"
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Action Date" }),
                          /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: vr(h.actionAt) })
                        ] })
                      ] })
                    ] })
                  ] })
                }
              )
            ] }, M);
          }) })
        ] }) }) : /* @__PURE__ */ e.jsx("p", { className: "notifications-empty-state", children: "No member approval history available." })
      ] })
    ] }) })
  ] });
}
function li({
  expanded: a,
  onToggle: t,
  className: r = "",
  label: s = "Show approval details"
}) {
  return /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: `member-expand-btn transaction-expand-btn ${r}`.trim(),
      onClick: t,
      "aria-expanded": a,
      "aria-label": a ? "Collapse approval details" : "Expand approval details",
      title: s,
      children: /* @__PURE__ */ e.jsx(
        "svg",
        {
          className: "member-expand-chevron",
          viewBox: "0 0 24 24",
          width: "16",
          height: "16",
          fill: "none",
          "aria-hidden": "true",
          children: /* @__PURE__ */ e.jsx(
            "path",
            {
              d: "M8 10l4 4 4-4",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          )
        }
      )
    }
  );
}
function di({
  expanded: a,
  onToggle: t,
  children: r
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "transaction-mobile-title-row", children: [
    /* @__PURE__ */ e.jsx(
      li,
      {
        expanded: a,
        onToggle: t,
        className: "transaction-expand-btn-mobile"
      }
    ),
    /* @__PURE__ */ e.jsx("span", { className: "transaction-mobile-title", children: r })
  ] });
}
function cr({
  approvalCount: a,
  minimumApprovalCount: t,
  expanded: r,
  onToggle: s,
  warningMessage: n
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "transaction-approvals-summary", children: [
    /* @__PURE__ */ e.jsxs("span", { className: "transaction-approval-count", children: [
      "(",
      a,
      "/",
      t,
      ")"
    ] }),
    n ? /* @__PURE__ */ e.jsx(
      "span",
      {
        className: "security-admin-transactions-warning",
        title: n,
        children: "⚠"
      }
    ) : null,
    /* @__PURE__ */ e.jsx(
      li,
      {
        expanded: r,
        onToggle: s,
        className: "transaction-expand-btn-desktop"
      }
    )
  ] });
}
const xr = (a) => {
  if (!a) return "";
  const t = new Date(a);
  if (isNaN(t.getTime())) return "";
  const r = t.getDate().toString().padStart(2, "0"), n = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ][t.getMonth()], i = t.getFullYear().toString().slice(-2);
  let o = t.getHours();
  const c = t.getMinutes().toString().padStart(2, "0"), l = o >= 12 ? "PM" : "AM";
  o = o % 12 || 12;
  const u = o.toString().padStart(2, "0");
  return `${r} ${n} ${i}, ${u}:${c} ${l}`;
};
function ui({
  transaction: a,
  showAcceptanceStep: t = !1
}) {
  const r = a.transactionStatus === Z.DECLINED && !!a.declinedByMember, s = t && !!a.acceptedDate;
  return /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-cards-grid", children: [
    a.initiator && /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-card security-admin-transactions-card-initiated", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-name", children: a.initiator }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-action", children: "Initiated" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-date", children: xr(a.initiatedOn) })
    ] }),
    a.approvedByMembers && Object.entries(a.approvedByMembers).map(
      ([n, i]) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "security-admin-transactions-card security-admin-transactions-card-approved",
          children: [
            /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-name", children: n }),
            /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-action", children: "Approved" }),
            /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-date", children: xr(i) })
          ]
        },
        n
      )
    ),
    r && /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-card security-admin-transactions-card-declined", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-name", children: a.declinedByMember }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-action", children: "Declined" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-date", children: xr(a.declineDate) })
    ] }),
    s && /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-card security-admin-transactions-card-accepted", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-name", children: a.targetUserEmailAddress || a.targetOrgMemberId }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-action", children: "Accepted" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-card-date", children: xr(a.acceptedDate) })
    ] })
  ] });
}
function lr({
  transaction: a,
  colSpan: t = 6,
  showAcceptanceStep: r = !1
}) {
  return /* @__PURE__ */ e.jsx("tr", { className: "security-admin-transactions-info-row", children: /* @__PURE__ */ e.jsx("td", { colSpan: t, children: /* @__PURE__ */ e.jsxs("div", { className: "transaction-approval-details", children: [
    /* @__PURE__ */ e.jsx("div", { className: "transaction-approval-details-title", children: "Approval history" }),
    /* @__PURE__ */ e.jsx(
      ui,
      {
        transaction: a,
        showAcceptanceStep: r
      }
    )
  ] }) }) });
}
function dr(a) {
  return `security-admin-transactions-data-row${a ? " expanded" : ""}`;
}
const jd = (a) => a === be.PROMOTE_ADMIN ? "Promotion to Security Admin" : a === be.DEMOTE_SECURITY_ADMIN ? "Demotion to Admin" : a, Nd = (a) => a === Z.IN_PROGRESS ? "In Progress" : a;
function Id({
  transactions: a,
  isLoading: t = !1,
  onTransactionsUpdated: r
}) {
  const s = Ce(), { renderLoader: n } = Ve(), [i, o] = E(/* @__PURE__ */ new Set()), [c, l] = E(""), [u, m] = E(!1), [g, w] = E(!1), [y, p] = E(null), [A, f] = E(!1), {
    snackbarOpen: h,
    snackbarMessage: x,
    snackbarType: M,
    setSnackbarOpen: S,
    showSnackbar: K
  } = vt(), [R, j] = E(!1), [L, I] = E(!1);
  he(() => {
    (async () => {
      try {
        const v = se(), b = s.id;
        if (v && b) {
          const C = await v.getFromStorage(
            b,
            P.ORG_MEMBER_ID
          );
          C && l(C);
        }
      } catch (v) {
        console.error("Error fetching logged in org member ID:", v);
      }
    })();
  }, []);
  const G = (d) => {
    const v = new Set(i);
    v.has(d) ? v.delete(d) : v.add(d), o(v);
  }, W = (d) => {
    p(d), m(!0);
  }, z = () => {
    m(!1), p(null), f(!1);
  }, U = () => {
    j(!1), p(null), I(!1);
  }, X = async () => {
    if (!y) return;
    f(!0);
    const d = se();
    if (!d)
      throw new Error("Internal not found");
    const v = s.id;
    if (!v)
      throw new Error("Session ID not found");
    const b = await d.getFromStorage(
      v,
      P.MEMBER_PRIVATE_KEY
    ), C = await d.getFromStorage(
      v,
      P.ORG_NAME
    ), _ = await Oe.getAdminPrivateKey(v), Q = await Re(v), O = await ye(v), F = ce();
    if (!F)
      throw new Error("Base URL not found in cookies");
    if (!await d.retrieveAndverifyLastSignature(
      v,
      y.signedTransactionId,
      { tag: d.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error("Signed transaction ID verification failed");
    let Y = null, $ = null, te = [];
    if (y.createTransactionEncryptionKeys === "true") {
      Y = await d.generateAesKey();
      const de = await _e(
        v,
        C,
        d
      );
      te = await wt(
        v,
        Y,
        de,
        _,
        b,
        C,
        d
      ), $ = await rt(
        v,
        F,
        b,
        null,
        Y,
        d
      );
    } else
      $ = await rt(
        v,
        F,
        b,
        y.transactionId,
        null,
        d
      );
    const ae = await Be(d, v), pe = await d.generateHMacHash(
      ae,
      "lms" + C
    ), ve = await d.getFromStorage(
      v,
      P.MEMBER_APP_ID
    ) || "";
    if (!($ != null && $.backdoorPrivateKeyPart))
      throw new Error("Backdoor private key part not found");
    let T = await d.signData(
      y.transactionId,
      Q,
      d.context.getTransactionIdContext(y.transactionId, Z.IN_PROGRESS, y.transactionLabel, C, c),
      O
    );
    T = await d.appendSignatureAndMetadata(
      y.signedTransactionId,
      T,
      d.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      d.context.getTransactionIdContext(y.transactionId, Z.IN_PROGRESS, y.transactionLabel, C, c)
    );
    const N = {
      transactionId: y.transactionId,
      backdoorPrivateKeyPart: $.backdoorPrivateKeyPart,
      backdoorSigningPrivateKeyPart: $.backdoorSigningPrivateKeyPart,
      authPasscodeHash: null,
      memberAppId: ve,
      lmsTransactionKey: pe,
      transactionEncryptionKeyRequestList: te,
      signedTransactionId: T
    }, V = Object.keys(
      y.approvedByMembers || {}
    ).length, le = y.transactionLabel === be.PROMOTE_ADMIN || y.transactionLabel === be.DEMOTE_SECURITY_ADMIN, oe = y.targetOrgMemberId === c, fe = le && oe && V + 1 === Number(y.minimumApprovalCount);
    try {
      const de = await Ae.approveTransaction(v, N);
      await or(
        v,
        de,
        y.transactionId,
        ae,
        pe,
        Y,
        b,
        c,
        C,
        V.toString(),
        _,
        T,
        y.transactionLabel
      ), z(), fe ? w(!0) : r && await r();
    } catch (de) {
      console.error("Error approving transaction:", de), K("Failed to approve transaction. Please try again.", "error"), f(!1);
    }
  }, J = () => y ? y.warningMessage ? y.warningMessage.trim() === "" ? "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to " + (y.newMinimumApprovalCount || y.minimumApprovalCount) + ". Would you still like to approve this transaction?" : y.warningMessage + " Would you still like to approve this transaction?" : "Would you like to approve this transaction?" : "", q = (d) => {
    p(d), j(!0);
  }, ne = async () => {
    var d, v;
    if (y) {
      I(!0);
      try {
        const b = se();
        if (!b)
          throw new Error("Internal not found");
        const C = s.id;
        if (!C)
          throw new Error("Session ID not found");
        const _ = await b.getFromStorage(
          C,
          P.ORG_NAME
        ), Q = await Re(C), O = await ye(C);
        await Oe.getAdminPrivateKey(C);
        const F = await Be(b, C), Y = await b.generateHMacHash(
          F,
          "lms" + _
        ), $ = await b.aeadEncryptWithAssociatedData(
          Z.DECLINED,
          "lms" + _,
          Y
        );
        if (!await b.retrieveAndverifyLastSignature(
          C,
          y.signedTransactionId,
          { tag: b.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
        ))
          throw new Error("Signed transaction ID verification failed");
        let te = await b.signData(
          y.transactionId,
          Q,
          b.context.getTransactionIdContext(
            y.transactionId,
            Z.DECLINED,
            y.transactionLabel,
            _,
            c
          ),
          O
        );
        te = await b.appendSignatureAndMetadata(
          y.signedTransactionId,
          te,
          b.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          b.context.getTransactionIdContext(
            y.transactionId,
            Z.DECLINED,
            y.transactionLabel,
            _,
            c
          )
        ), await Ae.declineTransaction(C, {
          transactionId: y.transactionId,
          lmsTransactionKey: Y,
          transactionStatus: $,
          signedTransactionId: te
        }), U(), r ? await r() : Dt();
      } catch (b) {
        console.error("Error declining transaction:", b);
        const C = ((v = (d = b == null ? void 0 : b.response) == null ? void 0 : d.data) == null ? void 0 : v.errorMessage) || (b == null ? void 0 : b.message) || "Failed to decline transaction. Please try again.";
        alert(C), I(!1);
      }
    }
  }, ee = (d) => {
    let v = d.approvedByMembers ? Object.keys(d.approvedByMembers).length : 0;
    return d.declinedByMember && d.approvedByMembers && Object.keys(d.approvedByMembers).includes(
      d.declinedByMember
    ) && v--, v;
  }, ie = (d) => d.approvedByMembers ? Object.keys(d.approvedByMembers).includes(
    c
  ) : !1, D = (d) => d.transactionStatus !== Z.COMPLETED && d.transactionStatus !== Z.DECLINED;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    u && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        "data-testid": "sa-approve-confirm-modal",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: J() }),
          /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
            /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "security-admin-transactions-modal-button-yes",
                onClick: X,
                loading: A,
                loadingText: "Approving...",
                "data-testid": "sa-approve-confirm-yes",
                children: "Yes"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                className: "security-admin-transactions-modal-button-no",
                onClick: z,
                disabled: A,
                "data-testid": "sa-approve-confirm-no",
                children: "No"
              }
            )
          ] })
        ] })
      }
    ),
    g && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        "data-testid": "sa-status-changed-modal",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Your user status has changed. Please reload." }),
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-buttons", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              className: "security-admin-transactions-modal-button-yes",
              onClick: Mo,
              "data-testid": "sa-status-changed-reload",
              children: "Reload"
            }
          ) })
        ] })
      }
    ),
    R && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        "data-testid": "sa-decline-confirm-modal",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Would you like to decline this transaction?" }),
          /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
            /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "security-admin-transactions-modal-button-yes",
                onClick: ne,
                loading: L,
                loadingText: "Declining...",
                "data-testid": "sa-decline-confirm-yes",
                children: "Yes"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                className: "security-admin-transactions-modal-button-no",
                onClick: U,
                disabled: L,
                "data-testid": "sa-decline-confirm-no",
                children: "No"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: "Security Admin Promotion/Demotion Transactions" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? n(t, "Loading security admin transactions...") : /* @__PURE__ */ e.jsxs(
        "table",
        {
          className: "security-admin-transactions-table",
          "data-testid": "sa-transactions-table",
          children: [
            /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
              /* @__PURE__ */ e.jsx("th", { children: "Operation" }),
              /* @__PURE__ */ e.jsx("th", { children: "Target Member" }),
              /* @__PURE__ */ e.jsx("th", { children: "Initiator" }),
              /* @__PURE__ */ e.jsx("th", { children: "Status" }),
              /* @__PURE__ */ e.jsx("th", { children: "Action" }),
              /* @__PURE__ */ e.jsx("th", { children: "Approvals" })
            ] }) }),
            /* @__PURE__ */ e.jsx("tbody", { children: a.map((d) => {
              const v = ee(d), b = ie(d), C = D(d), _ = i.has(d.transactionId);
              return /* @__PURE__ */ e.jsxs(it.Fragment, { children: [
                /* @__PURE__ */ e.jsxs(
                  "tr",
                  {
                    className: dr(_),
                    "data-testid": `sa-transaction-${d.transactionId}`,
                    children: [
                      /* @__PURE__ */ e.jsx("td", { className: "transaction-operation-cell", children: /* @__PURE__ */ e.jsx(
                        di,
                        {
                          expanded: _,
                          onToggle: () => G(d.transactionId),
                          children: jd(d.transactionLabel)
                        }
                      ) }),
                      /* @__PURE__ */ e.jsx("td", { "data-label": "Target Member", "data-testid": "sa-transaction-target", children: d.targetOrgMemberId }),
                      /* @__PURE__ */ e.jsx("td", { "data-label": "Initiator", children: d.initiator }),
                      /* @__PURE__ */ e.jsx("td", { "data-label": "Status", children: /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          "data-testid": "sa-transaction-status",
                          "data-transaction-status": d.transactionStatus,
                          className: `status-badge ${d.transactionStatus === Z.IN_PROGRESS ? "status-in-progress" : d.transactionStatus === Z.COMPLETED ? "status-completed" : d.transactionStatus === Z.DECLINED ? "status-declined" : ""}`,
                          children: Nd(d.transactionStatus)
                        }
                      ) }),
                      /* @__PURE__ */ e.jsx("td", { "data-label": "Action", children: C ? b ? /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          className: "security-admin-transactions-decline",
                          onClick: () => q(d),
                          title: "Decline",
                          "data-testid": "sa-transaction-decline",
                          children: "✕"
                        }
                      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-approve",
                            onClick: () => W(d),
                            title: "Approve",
                            "data-testid": "sa-transaction-approve",
                            children: "✓"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-decline",
                            onClick: () => q(d),
                            title: "Decline",
                            "data-testid": "sa-transaction-decline",
                            children: "✕"
                          }
                        )
                      ] }) : /* @__PURE__ */ e.jsx("span", { "data-testid": "sa-transaction-no-actions", children: "N/A" }) }),
                      /* @__PURE__ */ e.jsx(
                        "td",
                        {
                          "data-label": "Approvals",
                          className: "transaction-approvals-cell",
                          "data-testid": "sa-transaction-approvals",
                          "data-approval-count": v,
                          "data-minimum-approval-count": d.minimumApprovalCount,
                          "data-new-minimum-approval-count": d.newMinimumApprovalCount ?? "",
                          children: /* @__PURE__ */ e.jsx(
                            cr,
                            {
                              approvalCount: v,
                              minimumApprovalCount: d.minimumApprovalCount,
                              expanded: _,
                              onToggle: () => G(d.transactionId),
                              warningMessage: d.warningMessage
                            }
                          )
                        }
                      )
                    ]
                  }
                ),
                _ && /* @__PURE__ */ e.jsx(lr, { transaction: d })
              ] }, d.transactionId);
            }) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: h,
        message: x,
        onClose: () => S(!1),
        type: M
      }
    )
  ] });
}
const Td = /* @__PURE__ */ e.jsx(e.Fragment, { children: "Copy this passphrase and give it to the user whose account is being recovered. After all approvals, they will be notified to reset their security questions using this passphrase." });
function mi({
  isOpen: a,
  passphrase: t,
  onClose: r,
  title: s = "One-time recovery passphrase",
  description: n = Td,
  targetUserEmail: i,
  isLoading: o = !1,
  loadingMessage: c = "Fetching and decrypting passphrase...",
  errorMessage: l = "",
  closeButtonLabel: u = "Close",
  copyButtonLabel: m = "Copy",
  copySuccessText: g = "Copied",
  copyErrorText: w = "Copy failed",
  onCopySuccess: y,
  onCopyError: p
}) {
  const [A, f] = E(m), h = ke(null);
  if (he(() => {
    f(m), h.current && (window.clearTimeout(h.current), h.current = null);
  }, [m, a, t]), he(() => () => {
    h.current && window.clearTimeout(h.current);
  }, []), !a) return null;
  const x = () => {
    h.current && window.clearTimeout(h.current), h.current = window.setTimeout(() => {
      f(m), h.current = null;
    }, 1500);
  }, M = async () => {
    if (t) {
      try {
        await navigator.clipboard.writeText(t), f(g), y == null || y();
      } catch (S) {
        console.error("Error copying passphrase:", S), f(w), p == null || p();
      }
      x();
    }
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "security-admin-transactions-modal-overlay",
      role: "dialog",
      "aria-modal": "true",
      "data-testid": "recovery-passphrase-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content security-admin-transactions-passphrase-modal", children: [
        /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-title", children: s }),
        /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-message", children: [
          i && /* @__PURE__ */ e.jsxs("div", { children: [
            "Target user: ",
            i
          ] }),
          n && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-passphrase-description", children: n }),
          o ? /* @__PURE__ */ e.jsx("div", { children: c }) : l ? /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-passphrase-error", children: l }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("label", { className: "security-admin-transactions-passphrase-label", children: "Passphrase" }),
            /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-passphrase-field", children: [
              /* @__PURE__ */ e.jsx(
                "textarea",
                {
                  readOnly: !0,
                  value: t,
                  className: "security-admin-transactions-passphrase-textarea",
                  "aria-label": "User recovery passphrase",
                  "data-testid": "recovery-passphrase-value"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "security-admin-transactions-modal-button-yes security-admin-transactions-copy-button",
                  onClick: M,
                  disabled: !t,
                  "data-testid": "recovery-passphrase-copy",
                  children: A
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-buttons", children: /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "security-admin-transactions-modal-button-no",
            onClick: r,
            "data-testid": "recovery-passphrase-close",
            children: u
          }
        ) })
      ] })
    }
  );
}
const kd = (a) => a === Z.IN_PROGRESS ? "In Progress" : a, Kd = (a) => a.transactionStatus === Z.DECLINED && a.userMemberDeletedMidTransaction === !0 ? "Only member linked to user got deleted" : null;
function Ir({
  transactions: a,
  isLoading: t = !1,
  onTransactionsUpdated: r,
  statusOnly: s = !1
}) {
  const n = Ce();
  console.log("transactions", a);
  const { renderLoader: i } = Ve(), [o, c] = E(/* @__PURE__ */ new Set()), [l, u] = E(""), [m, g] = E(!1), [w, y] = E(!1), [p, A] = E(!1), [f, h] = E(null), [x, M] = E(!1), [S, K] = E(!1), {
    snackbarOpen: R,
    snackbarMessage: j,
    snackbarType: L,
    setSnackbarOpen: I,
    showSnackbar: G
  } = vt(), [W, z] = E(!1), [U, X] = E(null), [J, q] = E(""), [ne, ee] = E(""), [ie, D] = E(null);
  he(() => {
    (async () => {
      try {
        const V = se(), le = n.id;
        if (V && le) {
          const [oe, fe] = await Promise.all([
            V.getFromStorage(
              le,
              P.ORG_MEMBER_ID
            ),
            V.getFromStorage(
              le,
              P.MEMBER_STATUS
            )
          ]);
          oe && u(oe);
          const de = bt(fe);
          g(
            de.memberStatus === Ke.ADMIN
          );
        }
      } catch (V) {
        console.error("Error fetching logged in member info:", V);
      }
    })();
  }, []);
  const d = (N) => {
    const V = new Set(o);
    V.has(N) ? V.delete(N) : V.add(N), c(V);
  }, v = (N) => {
    h(N), y(!0);
  }, b = () => {
    y(!1), h(null), M(!1);
  }, C = async () => {
    if (!f) return;
    M(!0);
    const N = se();
    if (!N)
      throw new Error("Internal not found");
    const V = n.id;
    if (!V)
      throw new Error("Session ID not found");
    const le = await N.getFromStorage(
      V,
      P.MEMBER_PRIVATE_KEY
    ), oe = await N.getFromStorage(
      V,
      P.ORG_NAME
    ), fe = await Oe.getAdminPrivateKey(V), de = await Re(V), Ne = await ye(V), je = ce();
    if (!je)
      throw new Error("Base URL not found in cookies");
    if (!await N.retrieveAndverifyLastSignature(
      V,
      f.signedTransactionId,
      { tag: N.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error("Signed transaction ID verification failed");
    let Le = null, Ye = null, He = [];
    if (f.createTransactionEncryptionKeys === "true") {
      Le = await N.generateAesKey();
      const ct = await _e(
        V,
        oe,
        N
      );
      He = await wt(
        V,
        Le,
        ct,
        fe,
        le,
        oe,
        N
      ), Ye = await rt(
        V,
        je,
        le,
        null,
        Le,
        N
      );
    } else
      Ye = await rt(
        V,
        je,
        le,
        f.transactionId,
        null,
        N
      );
    const jt = await Be(N, V), Nt = await N.generateHMacHash(
      jt,
      "lms" + oe
    ), Qe = await N.getFromStorage(
      V,
      P.MEMBER_APP_ID
    ) || "";
    if (!(Ye != null && Ye.backdoorPrivateKeyPart))
      throw new Error("Backdoor private key part not found");
    let Fe = await N.signData(
      f.transactionId,
      de,
      N.context.getTransactionIdContext(f.transactionId, Z.IN_PROGRESS, f.transactionLabel, oe, l),
      Ne
    );
    Fe = await N.appendSignatureAndMetadata(
      f.signedTransactionId,
      Fe,
      N.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      N.context.getTransactionIdContext(f.transactionId, Z.IN_PROGRESS, f.transactionLabel, oe, l)
    );
    const Te = {
      transactionId: f.transactionId,
      backdoorPrivateKeyPart: Ye.backdoorPrivateKeyPart,
      backdoorSigningPrivateKeyPart: Ye.backdoorSigningPrivateKeyPart,
      authPasscodeHash: null,
      memberAppId: Qe,
      lmsTransactionKey: Nt,
      transactionEncryptionKeyRequestList: He,
      signedTransactionId: Fe
    };
    try {
      const ct = await Ae.approveTransaction(V, Te);
      await or(
        V,
        ct,
        f.transactionId,
        jt,
        Nt,
        Le,
        le,
        l,
        oe,
        Object.keys(f.approvedByMembers).length.toString(),
        fe,
        Fe,
        f.transactionLabel
      ), b(), r && await r();
    } catch (ct) {
      console.error("Error approving transaction:", ct), G("Failed to approve transaction. Please try again.", "error"), M(!1);
    }
  }, _ = () => f ? f.warningMessage ? f.warningMessage.trim() === "" ? "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to " + (f.newMinimumApprovalCount || f.minimumApprovalCount) + ". Would you still like to approve this transaction?" : f.warningMessage + " Would you still like to approve this transaction?" : "Would you like to approve this transaction?" : "", Q = (N) => {
    h(N), A(!0);
  }, O = () => {
    A(!1), h(null), K(!1);
  }, F = async () => {
    var N, V;
    if (f) {
      K(!0);
      try {
        const le = se();
        if (!le)
          throw new Error("Internal not found");
        const oe = n.id;
        if (!oe)
          throw new Error("Session ID not found");
        const fe = await le.getFromStorage(
          oe,
          P.ORG_NAME
        ), de = await Be(le, oe);
        await Oe.getAdminPrivateKey(oe);
        const Ne = await Re(oe), je = await ye(oe), Le = await le.generateHMacHash(
          de,
          "lms" + fe
        ), Ye = await le.aeadEncryptWithAssociatedData(
          Z.DECLINED,
          "lms" + fe,
          Le
        );
        if (!f.signedTransactionId)
          throw new Error("Signed transaction ID not found");
        if (!await le.retrieveAndverifyLastSignature(
          oe,
          f.signedTransactionId,
          { tag: le.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
        ))
          throw new Error("Signed transaction ID verification failed");
        let He = await le.signData(
          f.transactionId,
          Ne,
          le.context.getTransactionIdContext(f.transactionId, Z.DECLINED, f.transactionLabel, fe, l),
          je
        );
        He = await le.appendSignatureAndMetadata(
          f.signedTransactionId,
          He,
          le.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          le.context.getTransactionIdContext(f.transactionId, Z.DECLINED, f.transactionLabel, fe, l)
        ), await Ae.declineTransaction(oe, {
          transactionId: f.transactionId,
          lmsTransactionKey: Le,
          transactionStatus: Ye,
          signedTransactionId: He
        }), O(), r ? await r() : Dt();
      } catch (le) {
        console.error("Error declining transaction:", le);
        const oe = ((V = (N = le == null ? void 0 : le.response) == null ? void 0 : N.data) == null ? void 0 : V.errorMessage) || (le == null ? void 0 : le.message) || "Failed to decline transaction. Please try again.";
        G(oe, "error"), K(!1);
      }
    }
  }, Y = (N) => {
    let V = N.approvedByMembers ? Object.keys(N.approvedByMembers).length : 0;
    return N.declinedByMember && N.approvedByMembers && Object.keys(N.approvedByMembers).includes(
      N.declinedByMember
    ) && V--, V;
  }, $ = (N) => N.transactionStatus === Z.APPROVED ? !0 : N.approvedByMembers ? Object.keys(N.approvedByMembers).includes(
    l
  ) : !1, te = (N) => N.transactionStatus !== Z.COMPLETED && N.transactionStatus !== Z.DECLINED, ae = (N) => N.transactionStatus !== Z.COMPLETED && N.transactionStatus !== Z.DECLINED, pe = (N) => N.initiator === l, ve = async (N) => {
    var V, le;
    if (pe(N)) {
      X(N), q(""), ee(""), z(!0), D(N.transactionId);
      try {
        const oe = se();
        if (!oe)
          throw new Error("Internal not found");
        const fe = n.id;
        if (!fe)
          throw new Error("Session ID not found");
        const de = await Ae.getUserAccountRecoveryPassphraseDetails(fe, {
          transactionId: N.transactionId,
          userEmailAddress: N.targetUserEmailAddress
        }), Ne = await oe.getFromStorage(
          fe,
          P.ADMIN_SIGNING_PUBLIC_KEY
        );
        if (!Ne)
          throw new Error("Admin signing public key not found");
        if (!await oe.verifyMessageForPublicKeyTag(
          fe,
          de.adminEncryptedTargetUserPassphrase_kek,
          oe.getMessageFromSignatureString(Ne),
          oe.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG
        ))
          throw new Error(
            "Signature verification failed for target user passphrase kek"
          );
        const Le = await Oe.getAdminPrivateKey(fe), Ye = await oe.decryptAsymmetric(
          de.adminEncryptedTargetUserPassphrase,
          Le,
          de.adminEncryptedTargetUserPassphrase_kek.split(
            Pe
          )[0],
          N.targetUserEmailAddress,
          await we(fe)
        );
        q(Ye);
      } catch (oe) {
        console.error("Error fetching user recovery passphrase:", oe), ee(
          ((le = (V = oe == null ? void 0 : oe.response) == null ? void 0 : V.data) == null ? void 0 : le.errorMessage) || (oe == null ? void 0 : oe.message) || "Failed to fetch passphrase. Please try again."
        );
      } finally {
        D(null);
      }
    }
  }, T = () => {
    z(!1), X(null), q(""), ee("");
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    w && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        "data-testid": "recovery-approve-confirm-modal",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: _() }),
          /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
            /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "security-admin-transactions-modal-button-yes",
                onClick: C,
                loading: x,
                loadingText: "Approving...",
                "data-testid": "recovery-approve-confirm-yes",
                children: "Yes"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                className: "security-admin-transactions-modal-button-no",
                onClick: b,
                disabled: x,
                "data-testid": "recovery-approve-confirm-no",
                children: "No"
              }
            )
          ] })
        ] })
      }
    ),
    p && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Would you like to decline this transaction?" }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: F,
            loading: S,
            loadingText: "Declining...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: O,
            disabled: S,
            children: "No"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsx(
      mi,
      {
        isOpen: W,
        title: "User Recovery Passphrase",
        description: null,
        targetUserEmail: U == null ? void 0 : U.targetUserEmailAddress,
        passphrase: J,
        isLoading: !!ie,
        errorMessage: ne,
        onClose: T
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: "User Account Recovery Transactions" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? i(t, "Loading user account recovery transactions...") : a.length > 0 ? /* @__PURE__ */ e.jsxs("table", { className: "security-admin-transactions-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: "Target user email" }),
          /* @__PURE__ */ e.jsx("th", { children: "Initiator" }),
          /* @__PURE__ */ e.jsxs("th", { children: [
            "Status",
            /* @__PURE__ */ e.jsx(
              Ue,
              {
                variant: "dark",
                wide: !0,
                content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("b", { children: "In Progress: " }),
                  " The transaction is currently in progress and requires minimum number of approvals to complete.",
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("b", { children: "Approved: " }),
                  " The transaction has received the required number of approvals and the user is required to reset their security questions using the recovery passphrase.",
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("b", { children: "Completed: " }),
                  " The user account recovery has been successfully completed.",
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("b", { children: "Declined: " }),
                  " The transaction is declined by one of the Security Admins."
                ] })
              }
            )
          ] }),
          !s && !m && /* @__PURE__ */ e.jsx("th", { children: "Action" }),
          !s && /* @__PURE__ */ e.jsx("th", { children: "Passphrase" }),
          !s && !m && /* @__PURE__ */ e.jsx("th", { children: "Approvals" })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: a.map((N) => {
          const V = Y(N), le = $(N), oe = te(N), fe = ae(N), de = pe(N), Ne = !s && o.has(N.transactionId), je = m ? 4 : 6, Le = Kd(N);
          return /* @__PURE__ */ e.jsxs(it.Fragment, { children: [
            /* @__PURE__ */ e.jsxs(
              "tr",
              {
                className: dr(Ne),
                "data-testid": `recovery-transaction-${N.targetUserEmailAddress}`,
                children: [
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Target user email", children: N.targetUserEmailAddress }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Initiator", children: N.initiator }),
                  /* @__PURE__ */ e.jsxs("td", { "data-label": "Status", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        "data-testid": "recovery-transaction-status",
                        "data-transaction-status": N.transactionStatus,
                        className: `status-badge ${N.transactionStatus === Z.IN_PROGRESS ? "status-in-progress" : N.transactionStatus === Z.COMPLETED ? "status-completed" : N.transactionStatus === Z.DECLINED ? "status-declined" : ""}`,
                        children: kd(N.transactionStatus)
                      }
                    ),
                    Le && /* @__PURE__ */ e.jsx(
                      Ue,
                      {
                        variant: "dark",
                        content: Le
                      }
                    )
                  ] }),
                  !s && !m && /* @__PURE__ */ e.jsx("td", { "data-label": "Action", children: oe ? le ? /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      className: "security-admin-transactions-decline",
                      onClick: () => Q(N),
                      title: "Decline",
                      "data-testid": "recovery-transaction-decline",
                      children: "✕"
                    }
                  ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        className: "security-admin-transactions-approve",
                        onClick: () => v(N),
                        title: "Approve",
                        "data-testid": "recovery-transaction-approve",
                        children: "✓"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        className: "security-admin-transactions-decline",
                        onClick: () => Q(N),
                        title: "Decline",
                        "data-testid": "recovery-transaction-decline",
                        children: "✕"
                      }
                    )
                  ] }) : /* @__PURE__ */ e.jsx("span", { "data-testid": "recovery-transaction-no-actions", children: "N/A" }) }),
                  !s && /* @__PURE__ */ e.jsx("td", { "data-label": "Passphrase", children: fe ? /* @__PURE__ */ e.jsx(
                    Se,
                    {
                      className: "security-admin-transactions-passphrase",
                      onClick: () => ve(N),
                      disabled: !de,
                      loading: ie === N.transactionId,
                      loadingText: "Loading...",
                      title: de ? "Show passphrase" : "Only the initiator can view the passphrase",
                      "data-testid": "recovery-transaction-show-passphrase",
                      "data-can-view": de,
                      children: "Show"
                    }
                  ) : /* @__PURE__ */ e.jsx("span", { "data-testid": "recovery-transaction-no-passphrase", children: "N/A" }) }),
                  !s && !m && /* @__PURE__ */ e.jsx("td", { "data-label": "Approvals", className: "transaction-approvals-cell", children: /* @__PURE__ */ e.jsx(
                    cr,
                    {
                      approvalCount: V,
                      minimumApprovalCount: N.minimumApprovalCount,
                      expanded: Ne,
                      onToggle: () => d(N.transactionId),
                      warningMessage: N.warningMessage
                    }
                  ) })
                ]
              }
            ),
            Ne && /* @__PURE__ */ e.jsx(
              lr,
              {
                transaction: N,
                colSpan: je
              }
            )
          ] }, N.transactionId);
        }) })
      ] }) : /* @__PURE__ */ e.jsx("div", { className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
        /* @__PURE__ */ e.jsx("div", { className: "empty-icon" }),
        /* @__PURE__ */ e.jsx("h3", { children: "No recovery transactions" }),
        /* @__PURE__ */ e.jsx("p", { children: "There are no user account recovery transactions to display." })
      ] }) }) })
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: R,
        message: j,
        onClose: () => I(!1),
        type: L
      }
    )
  ] });
}
const Cd = (a) => a === Z.IN_PROGRESS ? "In Progress" : a;
function Qn({
  transactions: a,
  isLoading: t = !1,
  onTransactionsUpdated: r,
  readOnly: s = !1
}) {
  const n = Ce(), { renderLoader: i } = Ve(), [o, c] = E(/* @__PURE__ */ new Set()), [l, u] = E(""), [m, g] = E(!1), [w, y] = E(!1), [p, A] = E(null), [f, h] = E(!1), [x, M] = E(!1), {
    snackbarOpen: S,
    snackbarMessage: K,
    snackbarType: R,
    setSnackbarOpen: j,
    showSnackbar: L
  } = vt();
  he(() => {
    (async () => {
      try {
        const v = se(), b = n.id;
        if (!v || !b) return;
        const C = await v.getFromStorage(
          b,
          P.ORG_MEMBER_ID
        );
        C && u(C);
      } catch (v) {
        console.error("Error fetching logged in org member ID:", v);
      }
    })();
  }, []);
  const I = (d) => {
    const v = new Set(o);
    v.has(d) ? v.delete(d) : v.add(d), c(v);
  }, G = (d) => {
    A(d), g(!0);
  }, W = (d) => {
    A(d), y(!0);
  }, z = () => {
    g(!1), A(null), h(!1);
  }, U = () => {
    y(!1), A(null), M(!1);
  }, X = async () => {
    r ? await r() : Dt();
  }, J = (d) => {
    let v = d.approvedByMembers ? Object.keys(d.approvedByMembers).length : 0;
    return d.declinedByMember && d.approvedByMembers && Object.keys(d.approvedByMembers).includes(
      d.declinedByMember
    ) && v--, v;
  }, q = (d) => d.transactionStatus !== Z.COMPLETED && d.transactionStatus !== Z.DECLINED, ne = (d) => {
    let v = !1, b = "";
    return d.approvedByMembers && (v = Object.keys(d.approvedByMembers).includes(
      l
    )), d.transactionStatus === Z.APPROVED && (v = !0), v || (!d.sourceMemberExist && !d.targetMemberExist ? (v = !0, b = "Transaction cannot proceed because: Old Owner and New Owner do not exist anymore") : d.sourceMemberExist ? d.targetMemberExist || (v = !0, b = "Transaction cannot proceed because: New Owner does not exist anymore") : (v = !0, b = "Transaction cannot proceed because: Old Owner does not exist anymore")), { showDecline: v, approveDisabledReason: b };
  }, ee = () => p != null && p.warningMessage ? p.warningMessage.trim() === "" ? "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to " + (p.newMinimumApprovalCount || p.minimumApprovalCount) + ". Would you still like to approve this transaction?" : `${p.warningMessage} Would you still like to approve this transaction?` : "Would you like to approve this transaction?", ie = async () => {
    if (p) {
      h(!0);
      try {
        const d = se();
        if (!d)
          throw new Error("Internal not found");
        const v = n.id;
        if (!v)
          throw new Error("Session ID not found");
        const b = await d.getFromStorage(
          v,
          P.MEMBER_PRIVATE_KEY
        ), C = await Oe.getAdminPrivateKey(v), _ = await Re(v), Q = await ye(v), O = await d.getFromStorage(
          v,
          P.ORG_NAME
        ), F = await Be(d, v), Y = await d.getFromStorage(
          v,
          P.MEMBER_APP_ID
        ) || "", $ = ce();
        if (!$)
          throw new Error("Base URL not found in cookies");
        if (!await d.retrieveAndverifyLastSignature(
          v,
          p.signedTransactionId,
          { tag: d.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
        ))
          throw new Error("Signed transaction ID verification failed");
        let te = null, ae = null, pe = [];
        if (p.createTransactionEncryptionKeys === "true") {
          te = await d.generateAesKey();
          const le = await _e(
            v,
            O,
            d
          );
          pe = await wt(
            v,
            te,
            le,
            C,
            b,
            O,
            d
          ), ae = await rt(
            v,
            $,
            b,
            null,
            te,
            d
          );
        } else
          ae = await rt(
            v,
            $,
            b,
            p.transactionId,
            null,
            d
          );
        if (!(ae != null && ae.backdoorPrivateKeyPart))
          throw new Error("Backdoor private key part not found");
        const ve = await d.generateHMacHash(
          F,
          "lms" + O
        );
        let T = await d.signData(
          p.transactionId,
          _,
          d.context.getTransactionIdContext(p.transactionId, Z.IN_PROGRESS, p.transactionLabel, O, l),
          Q
        );
        T = await d.appendSignatureAndMetadata(
          p.signedTransactionId,
          T,
          d.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          d.context.getTransactionIdContext(p.transactionId, Z.IN_PROGRESS, p.transactionLabel, O, l)
        );
        const N = {
          transactionId: p.transactionId,
          backdoorPrivateKeyPart: ae.backdoorPrivateKeyPart,
          backdoorSigningPrivateKeyPart: ae.backdoorSigningPrivateKeyPart,
          authPasscodeHash: null,
          memberAppId: Y,
          lmsTransactionKey: ve,
          transactionEncryptionKeyRequestList: pe,
          currentApprovalCount: Object.keys(
            p.approvedByMembers || {}
          ).length,
          minimumApprovalCount: p.minimumApprovalCount,
          signedTransactionId: T
        }, V = await Ae.approveTransaction(v, N);
        await or(
          v,
          V,
          p.transactionId,
          F,
          ve,
          te,
          b,
          l,
          O,
          Object.keys(
            p.approvedByMembers || {}
          ).length.toString(),
          C,
          T,
          p.transactionLabel
        ), z(), await X();
      } catch (d) {
        console.error("Error approving transaction:", d), L("Failed to approve transaction. Please try again.", "error"), h(!1);
      }
    }
  }, D = async () => {
    var d, v;
    if (p) {
      M(!0);
      try {
        const b = se();
        if (!b)
          throw new Error("Internal not found");
        const C = n.id;
        if (!C)
          throw new Error("Session ID not found");
        const _ = await b.getFromStorage(
          C,
          P.ORG_NAME
        ), Q = await Be(b, C);
        await Oe.getAdminPrivateKey(C);
        const O = await Re(C), F = await ye(C), Y = await b.generateHMacHash(
          Q,
          "lms" + _
        ), $ = await b.aeadEncryptWithAssociatedData(
          Z.DECLINED,
          "lms" + _,
          Y
        );
        if (!await b.retrieveAndverifyLastSignature(
          C,
          p.signedTransactionId,
          { tag: b.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
        ))
          throw new Error("Signed transaction ID verification failed");
        let te = await b.signData(
          p.transactionId,
          O,
          b.context.getTransactionIdContext(p.transactionId, Z.DECLINED, p.transactionLabel, _, l),
          F
        );
        te = await b.appendSignatureAndMetadata(
          p.signedTransactionId,
          te,
          b.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          b.context.getTransactionIdContext(p.transactionId, Z.DECLINED, p.transactionLabel, _, l)
        ), await Ae.declineTransaction(C, {
          transactionId: p.transactionId,
          lmsTransactionKey: Y,
          transactionStatus: $,
          signedTransactionId: te
        }), U(), await X();
      } catch (b) {
        console.error("Error declining transaction:", b);
        const C = ((v = (d = b == null ? void 0 : b.response) == null ? void 0 : d.data) == null ? void 0 : v.errorMessage) || (b == null ? void 0 : b.message) || "Failed to decline transaction. Please try again.";
        L(C, "error"), M(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    m && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: ee() }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: ie,
            loading: f,
            loadingText: "Approving...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: z,
            disabled: f,
            children: "No"
          }
        )
      ] })
    ] }) }),
    w && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Would you like to decline this transaction?" }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: D,
            loading: x,
            loadingText: "Declining...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: U,
            disabled: x,
            children: "No"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: "Lockbox Ownership Transfer Transactions" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? i(t, "Loading lockbox ownership transfer transactions...") : /* @__PURE__ */ e.jsxs(
        "table",
        {
          className: "security-admin-transactions-table",
          id: "lockbox-transfer-transactions-table",
          children: [
            /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
              /* @__PURE__ */ e.jsx("th", { children: "Initiator" }),
              /* @__PURE__ */ e.jsx("th", { children: "Old Owner" }),
              /* @__PURE__ */ e.jsx("th", { children: "New Owner" }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Status",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    wide: !0,
                    content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsx("b", { children: "In Progress: " }),
                      " The transaction is currently in progress and requires minimum number of approvals to complete.",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Approved: " }),
                      " The transaction has received the required number of approvals and is waiting for the new owner to accept the lockbox.",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Completed: " }),
                      " The lockbox has been successfully transferred to the new owner.",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Declined: " }),
                      " The transaction is declined by one of the Security Admins."
                    ] })
                  }
                )
              ] }),
              !s && /* @__PURE__ */ e.jsxs("th", { children: [
                "Action",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    wide: !0,
                    content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsx("b", { children: "Approve: " }),
                      " Approval is registered for the transaction.",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Decline: " }),
                      " The transaction is completely scrapped if declined.",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "N/A: " }),
                      " No Pending Actions."
                    ] })
                  }
                )
              ] }),
              !s && /* @__PURE__ */ e.jsxs("th", { children: [
                "Approvals",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "Approvals / Approvals Required." })
                  }
                )
              ] })
            ] }) }),
            /* @__PURE__ */ e.jsx("tbody", { children: a.filter(
              (d) => d.transactionLabel === be.TRANSFER_LOCK_BOX
            ).map((d) => {
              const v = J(d), b = q(d), { showDecline: C, approveDisabledReason: _ } = ne(d), Q = !s && o.has(d.transactionId);
              return /* @__PURE__ */ e.jsxs(it.Fragment, { children: [
                /* @__PURE__ */ e.jsxs("tr", { className: dr(Q), children: [
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Initiator", children: d.initiator }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "From", children: d.sourceOrgMemberId }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "To", children: d.targetOrgMemberId }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Status", children: /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `status-badge ${d.transactionStatus === Z.IN_PROGRESS ? "status-in-progress" : d.transactionStatus === Z.COMPLETED ? "status-completed" : d.transactionStatus === Z.DECLINED ? "status-declined" : ""}`,
                      children: Cd(d.transactionStatus)
                    }
                  ) }),
                  !s && /* @__PURE__ */ e.jsx(
                    "td",
                    {
                      "data-label": "Action",
                      id: `approve-${d.transactionId}`,
                      children: b ? C ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-decline",
                            onClick: () => W(d),
                            title: "Decline",
                            children: "✕"
                          }
                        ),
                        _ && /* @__PURE__ */ e.jsx(
                          Ue,
                          {
                            variant: "dark",
                            content: _
                          }
                        )
                      ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-approve",
                            onClick: () => G(d),
                            title: "Approve",
                            children: "✓"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-decline",
                            onClick: () => W(d),
                            title: "Decline",
                            children: "✕"
                          }
                        )
                      ] }) : "N/A"
                    }
                  ),
                  !s && /* @__PURE__ */ e.jsx(
                    "td",
                    {
                      "data-label": "Approvals",
                      className: "transaction-approvals-cell",
                      id: `icon-${d.transactionId}`,
                      children: /* @__PURE__ */ e.jsx(
                        cr,
                        {
                          approvalCount: v,
                          minimumApprovalCount: d.minimumApprovalCount,
                          expanded: Q,
                          onToggle: () => I(d.transactionId),
                          warningMessage: d.warningMessage
                        }
                      )
                    }
                  )
                ] }),
                !s && Q && /* @__PURE__ */ e.jsx(
                  lr,
                  {
                    transaction: d,
                    colSpan: 6,
                    showAcceptanceStep: !0
                  }
                )
              ] }, d.transactionId);
            }) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: S,
        message: K,
        onClose: () => j(!1),
        type: R
      }
    )
  ] });
}
const Rd = (a) => a === Z.IN_PROGRESS ? "In Progress" : a;
function Dd({
  transactions: a,
  isLoading: t = !1
}) {
  const r = Ce(), { renderLoader: s } = Ve(), [n, i] = E(/* @__PURE__ */ new Set()), [o, c] = E(""), [l, u] = E(!1), [m, g] = E(!1), [w, y] = E(!1), [p, A] = E(null), [f, h] = E(!1), [x, M] = E(!1), {
    snackbarOpen: S,
    snackbarMessage: K,
    snackbarType: R,
    setSnackbarOpen: j,
    showSnackbar: L
  } = vt();
  he(() => {
    (async () => {
      try {
        const d = se(), v = r.id;
        if (d && v) {
          const b = await d.getFromStorage(
            v,
            P.ORG_MEMBER_ID
          );
          b && c(b);
        }
      } catch (d) {
        console.error("Error fetching logged in org member ID:", d);
      }
    })();
  }, []);
  const I = (D) => {
    const d = new Set(n);
    d.has(D) ? d.delete(D) : d.add(D), i(d);
  }, G = (D) => {
    A(D), u(!0);
  }, W = () => {
    u(!1), A(null), h(!1);
  }, z = () => {
    g(!1), A(null), M(!1);
  }, U = async () => {
    if (!p) return;
    h(!0);
    const D = se();
    if (!D)
      throw new Error("Internal not found");
    const d = r.id;
    if (!d)
      throw new Error("Session ID not found");
    const v = await D.getFromStorage(
      d,
      P.MEMBER_PRIVATE_KEY
    ), b = await D.getFromStorage(
      d,
      P.ORG_NAME
    ), C = await Oe.getAdminPrivateKey(d), _ = await Re(d), Q = await ye(d), O = ce();
    if (!O)
      throw new Error("Base URL not found in cookies");
    let F = null, Y = null, $ = [];
    if (p.createTransactionEncryptionKeys === "true") {
      F = await D.generateAesKey();
      const N = await _e(
        d,
        b,
        D
      );
      $ = await wt(
        d,
        F,
        N,
        C,
        v,
        b,
        D
      ), Y = await rt(
        d,
        O,
        v,
        null,
        F,
        D
      );
    } else
      Y = await rt(
        d,
        O,
        v,
        p.transactionId,
        null,
        D
      );
    const te = await Be(D, d), ae = await D.generateHMacHash(
      te,
      "lms" + b
    ), pe = await D.getFromStorage(
      d,
      P.MEMBER_APP_ID
    ) || "";
    if (!(Y != null && Y.backdoorPrivateKeyPart))
      throw new Error("Backdoor private key part not found");
    if (!await D.retrieveAndverifyLastSignature(
      d,
      p.signedTransactionId,
      { tag: D.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error("Signed transaction ID verification failed");
    let ve = await D.signData(
      p.transactionId,
      _,
      D.context.getTransactionIdContext(p.transactionId, Z.IN_PROGRESS, p.transactionLabel, b, o),
      Q
    );
    ve = await D.appendSignatureAndMetadata(
      p.signedTransactionId,
      ve,
      D.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      D.context.getTransactionIdContext(p.transactionId, Z.IN_PROGRESS, p.transactionLabel, b, o)
    );
    const T = {
      transactionId: p.transactionId,
      backdoorPrivateKeyPart: Y.backdoorPrivateKeyPart,
      backdoorSigningPrivateKeyPart: Y.backdoorSigningPrivateKeyPart,
      authPasscodeHash: null,
      memberAppId: pe,
      lmsTransactionKey: ae,
      transactionEncryptionKeyRequestList: $,
      minimumApprovalCount: p.minimumApprovalCount,
      signedTransactionId: ve
    };
    try {
      const N = await Ae.approveTransaction(d, T);
      await or(
        d,
        N,
        p.transactionId,
        te,
        ae,
        F,
        v,
        o,
        b,
        Object.keys(
          p.approvedByMembers || {}
        ).length.toString(),
        C,
        ve,
        p.transactionLabel
      ), W(), y(!0);
    } catch (N) {
      console.error("Error approving transaction:", N), L("Failed to approve transaction. Please try again.", "error"), h(!1);
    }
  }, X = () => p ? p.warningMessage ? p.warningMessage.trim() === "" ? "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to " + (p.newMinimumApprovalCount || p.minimumApprovalCount) + ". Would you still like to approve this transaction?" : p.warningMessage + " Would you still like to approve this transaction?" : "Would you like to approve this transaction?" : "", J = (D) => {
    A(D), g(!0);
  }, q = async () => {
    var D, d;
    if (p) {
      M(!0);
      try {
        const v = se();
        if (!v)
          throw new Error("Internal not found");
        const b = r.id;
        if (!b)
          throw new Error("Session ID not found");
        const C = await v.getFromStorage(
          b,
          P.ORG_NAME
        );
        await Oe.getAdminPrivateKey(b);
        const _ = await Re(b), Q = await ye(b), O = await Be(v, b), F = await v.generateHMacHash(
          O,
          "lms" + C
        ), Y = await v.aeadEncryptWithAssociatedData(
          Z.DECLINED,
          "lms" + C,
          F
        );
        if (!await v.retrieveAndverifyLastSignature(
          b,
          p.signedTransactionId,
          { tag: v.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
        ))
          throw new Error("Signed transaction ID verification failed");
        let $ = await v.signData(
          p.transactionId,
          _,
          v.context.getTransactionIdContext(p.transactionId, Z.DECLINED, p.transactionLabel, C, o),
          Q
        );
        $ = await v.appendSignatureAndMetadata(
          p.signedTransactionId,
          $,
          v.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          v.context.getTransactionIdContext(p.transactionId, Z.DECLINED, p.transactionLabel, C, o)
        ), await Ae.declineTransaction(b, {
          transactionId: p.transactionId,
          lmsTransactionKey: F,
          transactionStatus: Y,
          signedTransactionId: $
        }), z(), y(!0);
      } catch (v) {
        console.error("Error declining transaction:", v);
        const b = ((d = (D = v == null ? void 0 : v.response) == null ? void 0 : D.data) == null ? void 0 : d.errorMessage) || (v == null ? void 0 : v.message) || "Failed to decline transaction. Please try again.";
        L(b, "error"), M(!1);
      }
    }
  }, ne = (D) => {
    let d = D.approvedByMembers ? Object.keys(D.approvedByMembers).length : 0;
    return D.declinedByMember && D.approvedByMembers && Object.keys(D.approvedByMembers).includes(
      D.declinedByMember
    ) && d--, d;
  }, ee = (D) => D.approvedByMembers ? Object.keys(D.approvedByMembers).includes(
    o
  ) : !1, ie = (D) => D.transactionStatus !== Z.COMPLETED && D.transactionStatus !== Z.DECLINED;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    l && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: X() }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: U,
            loading: f,
            loadingText: "Approving...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: W,
            disabled: f,
            children: "No"
          }
        )
      ] })
    ] }) }),
    w && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        "data-testid": "min-approval-reload-modal",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Please reload Bayun Admin." }),
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-buttons", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              className: "security-admin-transactions-modal-button-yes",
              onClick: Dt,
              "data-testid": "min-approval-reload",
              children: "Reload"
            }
          ) })
        ] })
      }
    ),
    m && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Would you like to decline this transaction?" }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: q,
            loading: x,
            loadingText: "Declining...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: z,
            disabled: x,
            children: "No"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: /* @__PURE__ */ e.jsxs("span", { children: [
        "Transactions to Update Minimum Approvals Required",
        /* @__PURE__ */ e.jsx(
          Ue,
          {
            variant: "dark",
            wide: !0,
            content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "This transaction only changes the minimum number of security admins' approval required for all the future transactions." })
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? s(t, "Loading minimum approval transactions...") : /* @__PURE__ */ e.jsxs(
        "table",
        {
          className: "security-admin-transactions-table",
          id: "edit-minimum-approval-count-transactions-table",
          children: [
            /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
              /* @__PURE__ */ e.jsx("th", { children: "Operation" }),
              /* @__PURE__ */ e.jsx("th", { children: "Initiator" }),
              /* @__PURE__ */ e.jsx("th", { children: "Previous Count" }),
              /* @__PURE__ */ e.jsx("th", { children: "New Count" }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Status",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    wide: !0,
                    content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsx("b", { children: "In Progress: " }),
                      " The transaction is currently in progress and requires minimum number of approvals to get complete. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Completed: " }),
                      " The transaction has received the required number of approvals and is completed. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Declined: " }),
                      " The transaction is declined by one of the Security Admins."
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Action",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    wide: !0,
                    content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsx("b", { children: "Approve: " }),
                      " Approval is registered for the transaction. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Decline: " }),
                      " The transaction is completely scrapped if declined. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "N/A: " }),
                      " No Pending Actions."
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Approvals",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "Approvals / Approvals Required." })
                  }
                )
              ] })
            ] }) }),
            /* @__PURE__ */ e.jsx("tbody", { children: a.map((D) => {
              const d = ne(D), v = ee(D), b = ie(D), C = n.has(D.transactionId);
              return /* @__PURE__ */ e.jsxs(it.Fragment, { children: [
                /* @__PURE__ */ e.jsxs("tr", { className: dr(C), children: [
                  /* @__PURE__ */ e.jsx("td", { className: "transaction-operation-cell", children: /* @__PURE__ */ e.jsx(
                    di,
                    {
                      expanded: C,
                      onToggle: () => I(D.transactionId),
                      children: "Update minimum approvals"
                    }
                  ) }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Initiator", children: D.initiator }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Previous Count", children: D.minimumApprovalCount }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "New Count", children: D.newMinimumApprovalCount }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Status", children: /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `status-badge ${D.transactionStatus === Z.IN_PROGRESS ? "status-in-progress" : D.transactionStatus === Z.COMPLETED ? "status-completed" : D.transactionStatus === Z.DECLINED ? "status-declined" : D.transactionStatus === Z.APPROVED ? "status-approved" : ""}`,
                      children: Rd(D.transactionStatus)
                    }
                  ) }),
                  /* @__PURE__ */ e.jsx(
                    "td",
                    {
                      "data-label": "Action",
                      id: `approve-${D.transactionId}`,
                      children: b ? v ? /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          className: "security-admin-transactions-decline",
                          onClick: () => J(D),
                          title: "Decline",
                          children: "✕"
                        }
                      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-approve",
                            onClick: () => G(D),
                            title: "Approve",
                            children: "✓"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-decline",
                            onClick: () => J(D),
                            title: "Decline",
                            children: "✕"
                          }
                        )
                      ] }) : "N/A"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "td",
                    {
                      "data-label": "Approvals",
                      className: "transaction-approvals-cell",
                      id: `icon-${D.transactionId}`,
                      children: /* @__PURE__ */ e.jsx(
                        cr,
                        {
                          approvalCount: d,
                          minimumApprovalCount: D.minimumApprovalCount,
                          expanded: C,
                          onToggle: () => I(D.transactionId),
                          warningMessage: D.warningMessage
                        }
                      )
                    }
                  )
                ] }),
                C && /* @__PURE__ */ e.jsx(
                  lr,
                  {
                    transaction: D,
                    colSpan: 7
                  }
                )
              ] }, D.transactionId);
            }) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: S,
        message: K,
        onClose: () => j(!1),
        type: R
      }
    )
  ] });
}
const Od = (a) => a === Z.IN_PROGRESS ? "In Progress" : a;
function Bd({
  transactions: a,
  isLoading: t = !1,
  onTransactionsUpdated: r
}) {
  const s = Ce(), { renderLoader: n } = Ve(), [i, o] = E(/* @__PURE__ */ new Set()), [c, l] = E(""), [u, m] = E(!1), [g, w] = E(!1), [y, p] = E(null), [A, f] = E(!1), [h, x] = E(!1), {
    snackbarOpen: M,
    snackbarMessage: S,
    snackbarType: K,
    setSnackbarOpen: R,
    showSnackbar: j
  } = vt(), [L, I] = E(!1);
  he(() => {
    (async () => {
      var v;
      try {
        const b = se(), C = s.id;
        if (b && C) {
          const _ = await b.getFromStorage(
            C,
            P.ORG_MEMBER_ID
          );
          _ && l(_);
          const Q = await b.getFromStorage(
            C,
            P.MEMBER_STATUS
          ), O = bt(Q), F = (v = O == null ? void 0 : O.memberStatus) == null ? void 0 : v.toLowerCase();
          I(F === "securityadmin");
        }
      } catch (b) {
        console.error("Error fetching logged in org member ID:", b);
      }
    })();
  }, []);
  const G = (d) => {
    const v = new Set(i);
    v.has(d) ? v.delete(d) : v.add(d), o(v);
  }, W = (d) => {
    p(d), m(!0);
  }, z = () => {
    m(!1), p(null), f(!1);
  }, U = () => {
    w(!1), p(null), x(!1);
  }, X = async () => {
    if (!y) return;
    f(!0);
    const d = se();
    if (!d)
      throw new Error("Internal not found");
    const v = s.id;
    if (!v)
      throw new Error("Session ID not found");
    const b = await d.getFromStorage(
      v,
      P.MEMBER_PRIVATE_KEY
    ), C = await d.getFromStorage(
      v,
      P.ORG_NAME
    ), _ = await Oe.getAdminPrivateKey(v), Q = await Re(v), O = await ye(v), F = ce();
    if (!F)
      throw new Error("Base URL not found in cookies");
    let Y = null, $ = null, te = [];
    if (y.createTransactionEncryptionKeys === "true") {
      Y = await d.generateAesKey();
      const V = await _e(
        v,
        C,
        d
      );
      te = await wt(
        v,
        Y,
        V,
        _,
        b,
        C,
        d
      ), $ = await rt(
        v,
        F,
        b,
        null,
        Y,
        d
      );
    } else
      $ = await rt(
        v,
        F,
        b,
        y.transactionId,
        null,
        d
      );
    if (!await d.retrieveAndverifyLastSignature(
      v,
      y.signedTransactionId,
      { tag: d.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
    ))
      throw new Error("Signed transaction ID verification failed");
    const ae = await Be(d, v), pe = await d.generateHMacHash(
      ae,
      "lms" + C
    ), ve = await d.getFromStorage(
      v,
      P.MEMBER_APP_ID
    ) || "";
    if (!($ != null && $.backdoorPrivateKeyPart))
      throw new Error("Backdoor private key part not found");
    let T = await d.signData(
      y.transactionId,
      Q,
      d.context.getTransactionIdContext(y.transactionId, Z.IN_PROGRESS, y.transactionLabel, C, c),
      O
    );
    T = await d.appendSignatureAndMetadata(
      y.signedTransactionId,
      T,
      d.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
      d.context.getTransactionIdContext(y.transactionId, Z.IN_PROGRESS, y.transactionLabel, C, c)
    );
    const N = {
      transactionId: y.transactionId,
      backdoorPrivateKeyPart: $.backdoorPrivateKeyPart,
      backdoorSigningPrivateKeyPart: $.backdoorSigningPrivateKeyPart,
      authPasscodeHash: null,
      memberAppId: ve,
      lmsTransactionKey: pe,
      transactionEncryptionKeyRequestList: te,
      signedTransactionId: T
    };
    try {
      const V = await Ae.approveTransaction(v, N);
      await or(
        v,
        V,
        y.transactionId,
        ae,
        pe,
        Y,
        b,
        c,
        C,
        Object.keys(
          y.approvedByMembers || {}
        ).length.toString(),
        _,
        T,
        y.transactionLabel
      ), z(), r ? await r() : Dt();
    } catch (V) {
      console.error("Error approving transaction:", V), j("Failed to approve transaction. Please try again.", "error"), f(!1);
    }
  }, J = () => y ? y.warningMessage ? y.warningMessage + " Would you still like to approve this transaction?" : "Would you like to approve this transaction?" : "", q = (d) => {
    p(d), w(!0);
  }, ne = async () => {
    var d, v;
    if (y) {
      x(!0);
      try {
        const b = se();
        if (!b)
          throw new Error("Internal not found");
        const C = s.id;
        if (!C)
          throw new Error("Session ID not found");
        const _ = await b.getFromStorage(
          C,
          P.ORG_NAME
        );
        await Oe.getAdminPrivateKey(C);
        const Q = await Re(C), O = await ye(C), F = await Be(b, C), Y = await b.generateHMacHash(
          F,
          "lms" + _
        );
        if (!await b.retrieveAndverifyLastSignature(
          C,
          y.signedTransactionId,
          { tag: b.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG }
        ))
          throw new Error("Signed transaction ID verification failed");
        let $ = await b.signData(
          y.transactionId,
          Q,
          b.context.getTransactionIdContext(y.transactionId, Z.DECLINED, y.transactionLabel, _, c),
          O
        );
        $ = await b.appendSignatureAndMetadata(
          y.signedTransactionId,
          $,
          b.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          b.context.getTransactionIdContext(y.transactionId, Z.DECLINED, y.transactionLabel, _, c)
        );
        const te = await b.aeadEncryptWithAssociatedData(
          Z.DECLINED,
          "lms" + _,
          Y
        );
        await Ae.declineTransaction(C, {
          transactionId: y.transactionId,
          lmsTransactionKey: Y,
          transactionStatus: te,
          signedTransactionId: $
        }), U(), r ? await r() : Dt();
      } catch (b) {
        console.error("Error declining transaction:", b);
        const C = ((v = (d = b == null ? void 0 : b.response) == null ? void 0 : d.data) == null ? void 0 : v.errorMessage) || (b == null ? void 0 : b.message) || "Failed to decline transaction. Please try again.";
        j(C, "error"), x(!1);
      }
    }
  }, ee = (d) => {
    let v = d.approvedByMembers ? Object.keys(d.approvedByMembers).length : 0;
    return d.declinedByMember && d.approvedByMembers && Object.keys(d.approvedByMembers).includes(
      d.declinedByMember
    ) && v--, v;
  }, ie = (d) => d.approvedByMembers ? Object.keys(d.approvedByMembers).includes(
    c
  ) : !1, D = (d) => d.transactionStatus !== Z.COMPLETED && d.transactionStatus !== Z.DECLINED;
  return L ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    u && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: J() }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: X,
            loading: A,
            loadingText: "Approving...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: z,
            disabled: A,
            children: "No"
          }
        )
      ] })
    ] }) }),
    g && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "Would you like to decline this transaction?" }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "security-admin-transactions-modal-button-yes",
            onClick: ne,
            loading: h,
            loadingText: "Declining...",
            children: "Yes"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "security-admin-transactions-modal-button-no",
            onClick: U,
            disabled: h,
            children: "No"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: /* @__PURE__ */ e.jsxs("span", { children: [
        "Transactions to Add Participants in Group",
        /* @__PURE__ */ e.jsx(
          Ue,
          {
            variant: "dark",
            wide: !0,
            content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "This transaction add participants in a group." }),
            children: /* @__PURE__ */ e.jsx("i", { className: "fa fa-info-circle" })
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? n(t, "Loading add participant transactions...") : /* @__PURE__ */ e.jsxs(
        "table",
        {
          className: "security-admin-transactions-table",
          id: "edit-minimum-approval-count-transactions-table",
          children: [
            /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
              /* @__PURE__ */ e.jsx("th", { children: "Initiator" }),
              /* @__PURE__ */ e.jsx("th", { children: "Add Participant" }),
              /* @__PURE__ */ e.jsx("th", { children: "To Group" }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Status",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    wide: !0,
                    content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsx("b", { children: "In Progress: " }),
                      " The transaction is currently in progress and requires minimum number of approvals to get complete. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Completed: " }),
                      " The transaction has received the required number of approvals and is completed. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Declined: " }),
                      " The transaction is declined by one of the Security Admins."
                    ] }),
                    children: /* @__PURE__ */ e.jsx("i", { className: "fa fa-info-circle" })
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Action",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    wide: !0,
                    content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsx("b", { children: "Approve: " }),
                      " Approval is registered for the transaction. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "Decline: " }),
                      " The transaction is completely scrapped if declined. ",
                      /* @__PURE__ */ e.jsx("br", {}),
                      /* @__PURE__ */ e.jsx("b", { children: "N/A: " }),
                      " No Pending Actions."
                    ] }),
                    children: /* @__PURE__ */ e.jsx("i", { className: "fa fa-info-circle" })
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("th", { children: [
                "Approvals",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    variant: "dark",
                    content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "Approvals / Approvals Required." }),
                    children: /* @__PURE__ */ e.jsx("i", { className: "fa fa-info-circle" })
                  }
                )
              ] })
            ] }) }),
            /* @__PURE__ */ e.jsx("tbody", { children: a.map((d) => {
              const v = ee(d);
              let b = ie(d);
              const C = D(d), _ = i.has(d.transactionId), Q = d.groupExist === !1;
              return Q && !b && (b = !0), /* @__PURE__ */ e.jsxs(it.Fragment, { children: [
                /* @__PURE__ */ e.jsxs("tr", { className: dr(_), children: [
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Initiator", children: d.initiator }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Add Participant", children: d.targetOrgMemberId }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "To Group", children: d.groupId }),
                  /* @__PURE__ */ e.jsx("td", { "data-label": "Status", children: /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `status-badge ${d.transactionStatus === Z.IN_PROGRESS ? "status-in-progress" : d.transactionStatus === Z.COMPLETED ? "status-completed" : d.transactionStatus === Z.DECLINED ? "status-declined" : d.transactionStatus === Z.APPROVED ? "status-approved" : ""}`,
                      children: Od(d.transactionStatus)
                    }
                  ) }),
                  /* @__PURE__ */ e.jsx(
                    "td",
                    {
                      "data-label": "Action",
                      id: `approve-${d.transactionId}`,
                      children: C ? Q && !ie(d) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        /* @__PURE__ */ e.jsx(
                          "i",
                          {
                            className: "fa fa-check inactive",
                            title: "Group does not exist"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-decline",
                            onClick: () => q(d),
                            title: "Decline",
                            children: "✕"
                          }
                        )
                      ] }) : b ? /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          className: "security-admin-transactions-decline",
                          onClick: () => q(d),
                          title: "Decline",
                          children: "✕"
                        }
                      ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-approve",
                            onClick: () => W(d),
                            title: "Approve",
                            children: "✓"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            className: "security-admin-transactions-decline",
                            onClick: () => q(d),
                            title: "Decline",
                            children: "✕"
                          }
                        )
                      ] }) : "N/A"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "td",
                    {
                      "data-label": "Approvals",
                      className: "transaction-approvals-cell",
                      id: `icon-${d.transactionId}`,
                      children: /* @__PURE__ */ e.jsx(
                        cr,
                        {
                          approvalCount: v,
                          minimumApprovalCount: d.minimumApprovalCount,
                          expanded: _,
                          onToggle: () => G(d.transactionId),
                          warningMessage: d.warningMessage
                        }
                      )
                    }
                  )
                ] }),
                _ && /* @__PURE__ */ e.jsx(lr, { transaction: d })
              ] }, d.transactionId);
            }) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: M,
        message: S,
        onClose: () => R(!1),
        type: K
      }
    )
  ] }) : null;
}
const Vn = (a, t) => !a && t;
function pi({
  transactions: a,
  loading: t,
  onTransactionsUpdated: r
}) {
  const s = Ce(), { renderLoader: n } = Ve(), [i, o] = E(!1), [c, l] = E(null), [u, m] = E(""), [g, w] = E(""), [y, p] = E(""), [A, f] = E(""), [h, x] = E(!1), [M, S] = E(!1);
  console.log("transactions", a), he(() => {
    (async () => {
      const G = se(), W = s.id;
      if (!G || !W) {
        S(!1), x(!1);
        return;
      }
      const z = await G.getFromStorage(
        W,
        P.USER_PRIVATE_KEY
      ), U = await G.getFromStorage(
        W,
        P.EMAIL_ADDRESS
      );
      S(!!U && String(U).trim() !== ""), x(!!z && String(z).trim() !== "");
    })();
  }, []);
  const K = async (I, G) => {
    var W, z;
    try {
      const U = I.sourceCompanyMemberId || I.sourceOrgMemberId;
      f(I.transactionId), await Ae.completeLockBoxTransfer(s.id, {
        transactionId: I.transactionId,
        sourceCompanyMemberId: U,
        passcode: G,
        signedTransactionId: I.signedTransactionId
      }), j(), r == null || r();
    } catch (U) {
      const X = ((z = (W = U == null ? void 0 : U.response) == null ? void 0 : W.data) == null ? void 0 : z.errorMessage) || (U == null ? void 0 : U.message) || "Failed to accept lockbox transfer request.";
      p(X);
    } finally {
      f("");
    }
  }, R = async (I) => {
    if (p(""), Vn(h, M))
      return;
    if (I.sourceMemberHaveAppsWithPasscode === !0 || String(I.sourceMemberHaveAppsWithPasscode) === "true") {
      l(I);
      return;
    }
    await K(I);
  }, j = () => {
    l(null), m(""), w(""), p("");
  }, L = async () => {
    if (c) {
      if (!u) {
        p("Passcode cannot be empty");
        return;
      }
      if (u !== g) {
        p("Passcodes do not match");
        return;
      }
      await K(c, u);
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    c && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "lockbox-passcode-modal-title",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content security-admin-transactions-passcode-modal", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              id: "lockbox-passcode-modal-title",
              className: "security-admin-transactions-modal-title",
              children: "New Passcode"
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-message", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-passphrase-description", children: [
              "To acquire",
              " ",
              /* @__PURE__ */ e.jsx("strong", { children: c.sourceOrgMemberId }),
              "'s lockbox, you need to provide a new passcode. Remember this passcode to login with the account of",
              " ",
              c.sourceOrgMemberId,
              "."
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-passcode-fields", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-passcode-field", children: [
                /* @__PURE__ */ e.jsx(
                  "label",
                  {
                    htmlFor: "passcode",
                    className: "security-admin-transactions-passphrase-label",
                    children: "Passcode"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "password",
                    className: "security-admin-transactions-passcode-input",
                    id: "passcode",
                    name: "passcode",
                    placeholder: "Enter new passcode",
                    value: u,
                    onChange: (I) => m(I.target.value),
                    autoComplete: "new-password"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-passcode-field", children: [
                /* @__PURE__ */ e.jsx(
                  "label",
                  {
                    htmlFor: "confirmPasscode",
                    className: "security-admin-transactions-passphrase-label",
                    children: "Confirm Passcode"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "password",
                    className: "security-admin-transactions-passcode-input",
                    id: "confirmPasscode",
                    name: "confirmPasscode",
                    placeholder: "Re-enter passcode",
                    value: g,
                    onChange: (I) => w(I.target.value),
                    autoComplete: "new-password"
                  }
                )
              ] })
            ] }),
            y && /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-passphrase-error", children: y })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
            /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "security-admin-transactions-modal-button-yes",
                onClick: L,
                loading: A === c.transactionId,
                loadingText: "Submitting...",
                children: "Submit"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "security-admin-transactions-modal-button-no",
                onClick: j,
                disabled: A === c.transactionId,
                children: "Cancel"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: "Lockbox Ownership Transfer Requests" }),
      /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? n(i, "Loading lockbox transfer requests...") : a.length > 0 ? /* @__PURE__ */ e.jsxs("table", { className: "security-admin-transactions-table", id: "accept-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: "Old Owner" }),
          /* @__PURE__ */ e.jsxs("th", { children: [
            "Action",
            /* @__PURE__ */ e.jsx(
              Ue,
              {
                variant: "dark",
                wide: !0,
                content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "By clicking this button, you are accepting the lockbox of the member that was transferred to you." })
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: a.filter((I) => I.sourceMemberExist).map((I) => /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("td", { children: I.sourceOrgMemberId }),
          /* @__PURE__ */ e.jsx("td", { id: `accept-${I.transactionId}`, children: Vn(h, M) ? /* @__PURE__ */ e.jsx(
            Ue,
            {
              variant: "dark",
              wide: !0,
              content: "Accept this lockbox through the Bayun Developer Portal.",
              children: /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx(
                Se,
                {
                  className: "submitButton approveButton",
                  disabled: !0,
                  children: "Accept"
                }
              ) })
            }
          ) : /* @__PURE__ */ e.jsx(
            Se,
            {
              className: "submitButton approveButton",
              onClick: () => R(I),
              loading: A === I.transactionId,
              loadingText: "Accepting...",
              children: "Accept"
            }
          ) })
        ] }, I.transactionId)) })
      ] }) : /* @__PURE__ */ e.jsx("div", { className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
        /* @__PURE__ */ e.jsx("div", { className: "empty-icon" }),
        /* @__PURE__ */ e.jsx("h3", { children: "No transfer requests" }),
        /* @__PURE__ */ e.jsx("p", { children: "There are no pending lockbox ownership transfer requests." })
      ] }) }) })
    ] })
  ] });
}
const Ld = (a) => !a || Object.keys(a).length === 0 ? "0" : String(Object.keys(a).length);
function gi({
  transactions: a,
  loading: t,
  summaryMode: r = !1
}) {
  const { renderLoader: s } = Ve(), [n, i] = E(/* @__PURE__ */ new Set()), o = (c) => {
    const l = new Set(n);
    l.has(c) ? l.delete(c) : l.add(c), i(l);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions", children: [
    /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-title", children: "Acquired Lockboxes" }),
    /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-list", children: t ? s(t, "Loading acquired lockboxes...") : a.length > 0 ? /* @__PURE__ */ e.jsxs(
      "table",
      {
        className: "security-admin-transactions-table",
        id: "acquired-lockboxes-table",
        children: [
          /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
            /* @__PURE__ */ e.jsx("th", { children: "Transaction ID" }),
            /* @__PURE__ */ e.jsx("th", { children: "Old Owner" }),
            /* @__PURE__ */ e.jsx("th", { children: "Current Owner" }),
            /* @__PURE__ */ e.jsx("th", { children: "Initiated By" }),
            !r && /* @__PURE__ */ e.jsx("th", { children: "Approvals" }),
            /* @__PURE__ */ e.jsx("th", { children: "Status" })
          ] }) }),
          /* @__PURE__ */ e.jsx("tbody", { children: a.map((c) => /* @__PURE__ */ e.jsxs(it.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("tr", { children: [
              /* @__PURE__ */ e.jsx("td", { children: c.transactionId }),
              /* @__PURE__ */ e.jsx("td", { children: c.sourceCompanyMemberId || c.sourceOrgMemberId }),
              /* @__PURE__ */ e.jsx("td", { children: c.targetOrgMemberId }),
              /* @__PURE__ */ e.jsx("td", { children: c.initiator || "-" }),
              !r && /* @__PURE__ */ e.jsxs("td", { children: [
                /* @__PURE__ */ e.jsx("span", { children: Ld(c.approvedByMembers) }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    className: "security-admin-transactions-more-info",
                    onClick: () => o(c.transactionId),
                    title: "More info",
                    children: n.has(c.transactionId) ? "▲" : "▼"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx("td", { children: c.transactionStatus || "-" })
            ] }),
            !r && n.has(c.transactionId) && /* @__PURE__ */ e.jsx("tr", { className: "security-admin-transactions-info-row", children: /* @__PURE__ */ e.jsx("td", { colSpan: 6, children: /* @__PURE__ */ e.jsx(
              ui,
              {
                transaction: c,
                showAcceptanceStep: !0
              }
            ) }) })
          ] }, c.transactionId)) })
        ]
      }
    ) : /* @__PURE__ */ e.jsx("div", { className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "empty-icon" }),
      /* @__PURE__ */ e.jsx("h3", { children: "No acquired lockboxes" }),
      /* @__PURE__ */ e.jsx("p", { children: "There are no acquired lockboxes to display." })
    ] }) }) })
  ] });
}
const Gd = (a) => [...a].sort((t, r) => {
  const s = Number(t.transactionId), n = Number(r.transactionId);
  return !isNaN(s) && !isNaN(n) ? n - s : r.transactionId.localeCompare(t.transactionId);
}), Fd = async (a) => {
  const t = se();
  if (!t) throw new Error("Internal not found");
  const r = await Be(t, a), s = await t.getFromStorage(
    a,
    P.ORG_NAME
  ), n = await t.getFromStorage(
    a,
    P.ORG_MEMBER_ID
  ), i = await t.generateHMacHash(
    r,
    "lms" + s
  ), o = await t.getFromStorage(
    a,
    P.ADMIN_PUBLIC_KEY
  );
  return {
    internal: t,
    sessionId: a,
    orgKey: r,
    orgName: s,
    orgMemberId: n,
    lmsTransactionKey: i,
    adminPublicKey: o
  };
}, Ud = async (a, t, r) => {
  const s = await Ae.getApprovalTransactionStatus(a, {
    orgName: t,
    lmsTransactionKey: r
  });
  return Gd(s);
}, Yd = async (a, t) => {
  const {
    internal: r,
    sessionId: s,
    orgName: n,
    orgMemberId: i,
    lmsTransactionKey: o
  } = t, c = await (r == null ? void 0 : r.aeadDecryptWithAssociatedData(
    a.transactionStatus,
    "lms" + n,
    o
  ));
  if (c === Z.IN_PROGRESS) {
    if (a.approvedByMembers != null) {
      for (const m of Object.keys(
        a.approvedByMembers
      ))
        if (m === i) {
          t.pendingTransaction--;
          break;
        }
    }
    t.pendingTransaction++;
  }
  const l = await (r == null ? void 0 : r.aeadDecryptWithAssociatedData(
    a.transactionLabel,
    "lms" + n,
    o
  ));
  a.transactionLabel = l, a.transactionStatus = c;
  const u = await r.getFromStorage(
    s,
    P.MEMBER_STATUS
  );
  if ((u == null ? void 0 : u.toLowerCase()) === ge.SECURITY_ADMIN.toLowerCase()) {
    const m = await Oe.getAdminPrivateKey(s).catch(() => null);
    if (m) {
      const g = await (r == null ? void 0 : r.decryptAsymmetric(
        a.minimumApprovalCount,
        m,
        a.minimumApprovalCount_kek,
        n,
        await we(s)
      ));
      g && (a.minimumApprovalCount = g);
    }
    try {
      if (a.newMinimumApprovalCount && a.newMinimumApprovalCount.trim() !== "") {
        const g = await (r == null ? void 0 : r.decryptAsymmetric(
          a.newMinimumApprovalCount,
          m,
          a.newMinimumApprovalCount_kek,
          n,
          await we(s)
        ));
        g && (a.newMinimumApprovalCount = g);
      }
    } catch {
    }
  }
  return a.approvedByMembers && Object.keys(a.approvedByMembers).includes(
    i
  ) ? a.approvedByMember = "true" : a.approvedByMember = "false", { label: l, status: c, approvalTransactionStatusResponse: a };
}, Hd = (a, t, r, s, n) => {
  if (a === be.TRANSFER_LOCK_BOX && r.targetOrgMemberId === s && (t === Z.APPROVED ? (n.pendingTransaction++, n.lockBoxTransferRequests.push(r)) : t === Z.COMPLETED && n.acquiredLockboxes.push(r)), a === be.TRANSFER_LOCK_BOX)
    n.lockBoxTransferTransactionList.push(
      r
    );
  else if (a === be.EDIT_MINIMUM_APPROVAL_COUNT) {
    if (t === Z.IN_PROGRESS) {
      const i = Number(
        r.securityAdminCount
      );
      r.newMinimumApprovalCount === "1" ? r.warningMessage = "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to 1. Hence any security admin can approve and complete a transaction with their own consent." : String(i) === r.newMinimumApprovalCount && (r.warningMessage = "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to the number of security admins. Hence all security admins must approve the transaction for its completion.");
    }
    n.editMinimumApprovalCountTransactionList.push(
      r
    );
  } else if (a === be.ADD_GROUP_PARTICIPANT)
    n.addParticipantInGroupTransactionList.push(
      r
    );
  else if (a === be.RECOVER_USER)
    n.recoverUserTransactionList.push(r);
  else {
    if (t === Z.IN_PROGRESS) {
      let i = Number(
        r.securityAdminCount
      );
      r.newMinimumApprovalCount === "1" ? r.warningMessage = "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to 1. Hence any security admin can approve and complete a transaction with their own consent." : a === be.PROMOTE_ADMIN ? (i++, String(i) === r.newMinimumApprovalCount && (r.warningMessage = "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to the number of security admins. Hence all security admins must approve the transaction for its completion.")) : a === be.DEMOTE_SECURITY_ADMIN && (i--, i === 1 ? r.warningMessage = "There would remain only 1 security admin on completion of this transaction" : String(i) === r.newMinimumApprovalCount && (r.warningMessage = "Upon initiation of this transaction, value of minimum number of approvals required for all future transactions was set to the number of security admins. Hence all security admins must approve the transaction for its completion."));
    }
    n.securityAdminTransactionList.push(r);
  }
}, zn = () => ({
  lockBoxTransferRequests: [],
  acquiredLockboxes: [],
  securityAdminTransactionList: [],
  recoverUserTransactionList: [],
  lockBoxTransferTransactionList: [],
  editMinimumApprovalCountTransactionList: [],
  addParticipantInGroupTransactionList: [],
  pendingTransaction: 0
}), yi = async (a) => {
  const t = se();
  if (!t) throw new Error("Internal not found");
  if (!t.asRawKey(
    await t.getFromStorage(a, P.ORG_KEY)
  ))
    return zn();
  const s = await Fd(a), { orgName: n, orgMemberId: i, lmsTransactionKey: o } = s, c = await Ud(
    a,
    n,
    o
  ), l = zn();
  for (const u of c) {
    const {
      label: m,
      status: g,
      approvalTransactionStatusResponse: w
    } = await Yd(u, {
      ...s,
      pendingTransaction: l.pendingTransaction
    });
    Hd(m, g, w, i, l);
  }
  return l;
};
function Ua(a, t) {
  const r = Ce(), [s, n] = E(
    () => Ys(r.id, a) || t
  );
  return he(() => {
    Hs(r.id, a, s);
  }, [a, s]), [s, n];
}
function Qd() {
  const a = Ce(), [t, r] = E(!0), [s, n] = E(!1), [i, o] = E(!1), [c, l] = E(""), [u, m] = E(""), [g, w] = Ua(
    "transactionsTab",
    "all"
  ), [y, p] = E([]), [A, f] = E([]), [h, x] = E([]), [M, S] = E([]), [K, R] = E([]), [
    j,
    L
  ] = E([]), [
    I,
    G
  ] = E([]), [W, z] = fo(), { renderLoader: U } = Ve(), X = Tt(() => i ? M.filter(
    (D) => D.initiator === c
  ) : [], [i, M, c]), J = Tt(() => i ? K.filter(
    (D) => D.initiator === c
  ) : [], [i, K, c]), q = Tt(() => {
    const D = u.trim().toLowerCase();
    return D ? M.filter(
      (d) => (d.targetUserEmailAddress || "").trim().toLowerCase() === D
    ) : [];
  }, [M, u]), ne = Tt(() => s ? h.length > 0 || M.length > 0 || K.length > 0 || j.length > 0 || I.length > 0 : i ? X.length > 0 || J.length > 0 : !1, [
    s,
    i,
    h,
    M,
    K,
    j,
    I,
    X,
    J
  ]), ee = Tt(() => y.length > 0 || A.length > 0 || q.length > 0, [y, A, q]);
  he(() => {
    ie();
  }, []);
  const ie = async () => {
    try {
      r(!0);
      const D = se(), d = a.id, v = D && d ? await D.getFromStorage(d, P.MEMBER_STATUS) : null, b = D && d ? await D.getFromStorage(d, P.ORG_MEMBER_ID) : "", C = D && d ? await D.getFromStorage(d, P.EMAIL_ADDRESS) : "", Q = bt(v).memberStatus || null;
      l(b || ""), m(typeof C == "string" ? C : ""), n(Q === Ke.SECURITY_ADMIN), o(Q === Ke.ADMIN), w((F) => Q === Ke.SECURITY_ADMIN || Q === Ke.ADMIN ? F : "your");
      const O = await yi(d);
      console.log("Approval transactions loaded"), console.log("Lockbox transfer requests:", O.lockBoxTransferRequests), console.log("Acquired lockboxes:", O.acquiredLockboxes), console.log("Security admin transactions:", O.securityAdminTransactionList), console.log("User account recovery transactions:", O.recoverUserTransactionList), console.log(
        "Lockbox transfer transactions:",
        O.lockBoxTransferTransactionList
      ), console.log(
        "Edit minimum approval count transactions:",
        O.editMinimumApprovalCountTransactionList
      ), console.log(
        "Add participant in group transactions:",
        O.addParticipantInGroupTransactionList
      ), z(() => {
        p(O.lockBoxTransferRequests), f(O.acquiredLockboxes), x(O.securityAdminTransactionList), S(O.recoverUserTransactionList), R(O.lockBoxTransferTransactionList), L(
          O.editMinimumApprovalCountTransactionList
        ), G(
          O.addParticipantInGroupTransactionList
        );
      });
    } catch (D) {
      console.error("Error loading transactions:", D), At(D, a.id);
    } finally {
      r(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Transactions",
        subtitle: s || i ? "View organization and personal transaction activity" : "View transactions activity"
      }
    ),
    (t || W) && U(t || W, "Loading transactions..."),
    /* @__PURE__ */ e.jsxs("div", { className: "transactions-container", children: [
      (s || i) && /* @__PURE__ */ e.jsx("div", { className: "tabs", children: /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: `tab-button ${g === "all" ? "active" : ""}`,
            onClick: () => w("all"),
            "data-testid": "transactions-tab-all",
            "data-tab-active": g === "all",
            children: "All Transactions"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: `tab-button ${g === "your" ? "active" : ""}`,
            onClick: () => w("your"),
            "data-testid": "transactions-tab-your",
            "data-tab-active": g === "your",
            children: "Your Transactions"
          }
        )
      ] }) }),
      g === "all" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        s && h.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Id,
          {
            transactions: h,
            isLoading: t,
            onTransactionsUpdated: ie
          }
        ) }),
        s && M.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Ir,
          {
            transactions: M,
            isLoading: t,
            onTransactionsUpdated: ie
          }
        ) }),
        s && K.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Qn,
          {
            transactions: K,
            isLoading: t,
            onTransactionsUpdated: ie
          }
        ) }),
        s && j.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Dd,
          {
            transactions: j,
            isLoading: t
          }
        ) }),
        s && I.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Bd,
          {
            transactions: I,
            isLoading: t,
            onTransactionsUpdated: ie
          }
        ) }),
        i && X.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Ir,
          {
            transactions: X,
            isLoading: t,
            onTransactionsUpdated: ie
          }
        ) }),
        i && J.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Qn,
          {
            transactions: J,
            isLoading: t,
            onTransactionsUpdated: ie,
            readOnly: !0
          }
        ) }),
        !t && !W && !ne && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx("div", { className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "empty-icon" }),
          /* @__PURE__ */ e.jsx("h3", { children: "No transactions" }),
          /* @__PURE__ */ e.jsx("p", { children: "There are no organization-level transactions to display at this time." })
        ] }) }) })
      ] }),
      g === "your" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        y.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          pi,
          {
            transactions: y,
            onTransactionsUpdated: ie,
            loading: t
          }
        ) }),
        A.length > 0 && /* @__PURE__ */ e.jsx(
          gi,
          {
            transactions: A,
            loading: t,
            summaryMode: !0
          }
        ),
        q.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx(
          Ir,
          {
            transactions: q,
            isLoading: t,
            statusOnly: !0
          }
        ) }),
        !t && !W && !ee && /* @__PURE__ */ e.jsx("div", { className: "transaction-section", children: /* @__PURE__ */ e.jsx("div", { className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "empty-icon" }),
          /* @__PURE__ */ e.jsx("h3", { children: "No transactions" }),
          /* @__PURE__ */ e.jsx("p", { children: "There are no personal lockbox transactions to display at this time." })
        ] }) }) })
      ] })
    ] })
  ] });
}
const hi = (a, t) => {
  const r = t === "true", s = a;
  return s === "Approved" ? { displayText: "Approved", statusClass: "status-approved" } : s === "AutoApproved" ? { displayText: "AutoApproved", statusClass: "status-auto-approved" } : s === "Rejected" && !r ? { displayText: "Deactivated", statusClass: "status-rejected" } : { displayText: "Pending", statusClass: "status-pending" };
}, Vd = () => typeof window < "u" && window.matchMedia("(max-width: 768px)").matches;
async function zd(a, t, r) {
  const s = await t.getFromStorage(
    r,
    P.ORG_NAME
  );
  await Oe.getAdminPrivateKey(r);
  const n = await Re(r), i = await t.context.getOrgAppApprovalContext(
    s,
    a.appId
  );
  let o = a.appId;
  if (a.appApprovalStatus === "AutoApproved") {
    if (!a.signedAppId)
      throw new Error(
        "Auto-approved application is missing a signed app ID"
      );
    if (!await t.verifyOrgAppApprovalSignature(
      r,
      a.signedAppId,
      a.appId,
      s
    ))
      throw new Error(
        "Ghost signature verification failed for org application approval"
      );
    o = a.signedAppId;
  }
  const c = await t.signData(
    a.appId,
    n,
    i,
    await ye(r)
  );
  if (!c)
    throw new Error("Failed to sign application ID");
  const l = await t.appendSignatureAndMetadata(
    o,
    c,
    t.signingPublicKeyTags.ADMIN_PUBLIC_KEY_TAG,
    i
  );
  if (!l)
    throw new Error("Failed to sign application ID");
  return l;
}
function Wd({
  applications: a,
  loading: t,
  onStatusUpdateSuccess: r,
  onNotification: s
}) {
  const n = Ce(), { renderLoader: i } = Ve(), [o, c] = E(null), [l, u] = E(null), [m, g] = E(
    null
  ), [w, y] = E(null), [p, A] = E(/* @__PURE__ */ new Set());
  he(() => {
    (async () => {
      const L = n.id, I = se();
      if (I && L)
        try {
          const G = await I.getFromStorage(
            L,
            P.APP_ID
          );
          u(G);
        } catch (G) {
          console.error("Error loading application ID:", G);
        }
    })();
  }, []), he(() => {
    if (!m) return;
    const j = (L) => {
      const I = L.target;
      I instanceof Element && (I.closest(".more-actions") || I.closest(".action-menu")) || (g(null), y(null));
    };
    return document.addEventListener("mousedown", j), document.addEventListener("touchstart", j, {
      passive: !0
    }), () => {
      document.removeEventListener("mousedown", j), document.removeEventListener("touchstart", j);
    };
  }, [m]);
  const f = () => {
    g(null), y(null);
  }, h = async (j) => {
    try {
      c(j.appId);
      const L = se();
      if (!L)
        throw new Error("Internal not found");
      const I = n.id;
      if (!I)
        throw new Error("Session ID not found");
      const G = await zd(
        j,
        L,
        I
      );
      await ft.approveOrgApplication(
        I,
        j.appId,
        G
      ), r == null || r(j.appId, "Approved");
    } catch (L) {
      console.error("Error approving application:", L), s == null || s(
        "Failed to approve application. Please try again.",
        "error"
      );
    } finally {
      c(null);
    }
  }, x = async (j) => {
    try {
      c(j), await ft.rejectOrgApplication(n.id, j), r == null || r(j, "Rejected");
    } catch (L) {
      console.error("Error rejecting application:", L), s == null || s(
        "Failed to reject application. Please try again.",
        "error"
      );
    } finally {
      c(null);
    }
  }, M = (j, L) => {
    if (j.stopPropagation(), j.preventDefault(), m === L) {
      f();
      return;
    }
    if (Vd()) {
      g(L), y(null);
      return;
    }
    const G = j.currentTarget.getBoundingClientRect();
    g(L), y({
      top: G.bottom + 4,
      left: Math.max(12, G.left - 220)
    });
  }, S = (j) => {
    A((L) => {
      const I = new Set(L);
      return I.has(j) ? I.delete(j) : I.add(j), I;
    });
  }, K = (j, L) => {
    if (m !== j.appId)
      return null;
    const I = j.appApprovalStatus === "Approved", G = j.appApprovalStatus === "Pending", W = j.appApprovalStatus === "AutoApproved", z = j.appId === l, U = o === j.appId, X = I || U, J = G || W || !I || z || U;
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: `action-menu ${L === "mobile" ? "action-menu-mobile" : "action-menu-desktop"}`,
        style: L === "desktop" && w ? {
          position: "fixed",
          top: w.top,
          left: w.left
        } : void 0,
        role: "menu",
        onMouseDown: (q) => q.stopPropagation(),
        onClick: (q) => q.stopPropagation(),
        children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "action-menu-item",
              role: "menuitem",
              onClick: () => {
                X || (f(), h(j));
              },
              disabled: X,
              children: [
                U && /* @__PURE__ */ e.jsx("div", { className: "btn-spinner", "aria-hidden": "true" }),
                G || W ? "Approve Application" : "Activate Application"
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "action-menu-item",
              role: "menuitem",
              onClick: () => {
                J || (f(), x(j.appId));
              },
              disabled: J,
              children: [
                U && /* @__PURE__ */ e.jsx("div", { className: "btn-spinner", "aria-hidden": "true" }),
                "Deactivate Application"
              ]
            }
          )
        ]
      }
    );
  }, R = Array.isArray(a) ? a : [];
  return /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx("div", { className: "table-container applications-table-container", children: t ? i(t) : /* @__PURE__ */ e.jsxs("table", { className: "custom-table applications-list-table mobile-card-list-table", children: [
    /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
      /* @__PURE__ */ e.jsx("th", { children: "Application Name" }),
      /* @__PURE__ */ e.jsx("th", { children: "Application Id" }),
      /* @__PURE__ */ e.jsx("th", { children: "Application Approval" }),
      /* @__PURE__ */ e.jsx("th", { children: "Users" }),
      /* @__PURE__ */ e.jsx("th", { style: { width: "5%" } })
    ] }) }),
    /* @__PURE__ */ e.jsx("tbody", { children: R.length > 0 ? R.map((j, L) => {
      const { displayText: I, statusClass: G } = hi(
        j.appApprovalStatus,
        j.isFirstApplication
      ), W = j.appId || `app-${L}`, z = p.has(j.appId), U = m === j.appId;
      return /* @__PURE__ */ e.jsxs(Rt, { children: [
        /* @__PURE__ */ e.jsxs("tr", { className: "application-row-desktop", children: [
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("div", { className: "app-cell", children: /* @__PURE__ */ e.jsx("span", { className: "app-name", children: j.appName }) }) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "app-id", children: j.appId }) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: `status-badge ${G}`, children: I }) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "user-count", children: j.noOfUsers }) }),
          /* @__PURE__ */ e.jsx("td", { style: { width: "5%" }, children: /* @__PURE__ */ e.jsx("div", { className: "action-buttons", children: /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "action-menu-wrapper",
              onMouseDown: (X) => X.stopPropagation(),
              children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "more-actions",
                    onClick: (X) => M(X, j.appId),
                    title: "More actions",
                    "aria-expanded": U,
                    "aria-haspopup": "menu",
                    children: /* @__PURE__ */ e.jsx("span", { className: "more-actions-icon", children: "⋮" })
                  }
                ),
                K(j, "desktop")
              ]
            }
          ) }) })
        ] }),
        /* @__PURE__ */ e.jsx(
          "tr",
          {
            className: `application-row-mobile member-mobile-card ${z ? "expanded" : ""}`,
            children: /* @__PURE__ */ e.jsxs("td", { colSpan: 5, className: "member-card-shell", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                /* @__PURE__ */ e.jsx("div", { className: "member-card-leading application-card-leading", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "member-expand-btn",
                    onClick: () => S(j.appId),
                    "aria-expanded": z,
                    "aria-label": z ? "Collapse application details" : "Expand application details",
                    children: /* @__PURE__ */ e.jsx(
                      "svg",
                      {
                        className: "member-expand-chevron",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ e.jsx(
                          "path",
                          {
                            d: "M8 10l4 4 4-4",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        )
                      }
                    )
                  }
                ) }),
                /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                  /* @__PURE__ */ e.jsx("div", { className: "member-card-email", children: j.appName || "—" }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-meta", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `status-badge ${G}`,
                        children: I
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { className: "application-card-status", children: j.noOfUsers != null ? `${j.noOfUsers} users` : "—" })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "action-menu-wrapper member-card-menu-wrapper",
                    onMouseDown: (X) => X.stopPropagation(),
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `more-actions member-card-menu ${U ? "is-open" : ""}`,
                          onClick: (X) => M(X, j.appId),
                          title: "More actions",
                          "aria-expanded": U,
                          "aria-haspopup": "menu",
                          children: /* @__PURE__ */ e.jsx("span", { className: "more-actions-icon", children: "⋮" })
                        }
                      ),
                      K(j, "mobile")
                    ]
                  }
                )
              ] }),
              z && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "member-detail-icon",
                      "aria-hidden": "true",
                      children: "#"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Application ID" }),
                    /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: j.appId || "—" })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "member-detail-icon",
                      "aria-hidden": "true",
                      children: "👥"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Users" }),
                    /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: j.noOfUsers ?? "—" })
                  ] })
                ] })
              ] })
            ] })
          }
        )
      ] }, W);
    }) : /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { colSpan: 5, className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "empty-icon", "aria-hidden": "true" }),
      /* @__PURE__ */ e.jsx("h3", { children: "No applications found" }),
      /* @__PURE__ */ e.jsx("p", { children: "No applications are currently registered in the system." })
    ] }) }) }) })
  ] }) }) });
}
class fi {
  /**
   * Fetch member statistics
   */
  static async fetchMemberStatistics(t) {
    try {
      return (await ue(t).get(
        ce() + "lms/admin/memberStatistics"
      )).data || [];
    } catch (r) {
      throw r;
    }
  }
}
function qd({
  applications: a,
  loading: t,
  onLinkSuccess: r,
  onNotification: s
}) {
  const n = Ce(), { renderLoader: i } = Ve(), [o, c] = E(null), [l, u] = E(/* @__PURE__ */ new Set()), m = (y) => {
    u((p) => {
      const A = new Set(p);
      return A.has(y) ? A.delete(y) : A.add(y), A;
    });
  }, g = async (y, p, A, f, h) => {
    c(y);
    try {
      const x = se();
      if (!x)
        throw new Error("Internal not found");
      const M = n.id;
      if (!M)
        throw new Error("Session ID not found");
      if (!await x.retrieveAndverifyLastSignature(
        M,
        p,
        { tag: x.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
      ))
        throw new Error("MemberAppId signature verification failed");
      p = p.split(Pe)[0];
      const S = await x.getFromStorage(
        M,
        P.USER_ID
      ), K = await x.getFromStorage(
        M,
        P.MULTI_FACTOR_AUTH
      );
      if (f === Zr && (!S || S === ""))
        throw new Error(
          "Member should be linked to an email account if an member app that was created without passcode needs to be linked to it."
        );
      if (f === Zr && !(K === st.SINGLE_FA_WITH_SECURITY_QUESTIONS || K === st.SINGLE_FA_WITH_SECURITY_QUESTIONS_AND_PASSPHRASE))
        throw new Error(
          'Multifactor authentication needs to be either "Single Factor Authentication with Security Questions" or "Single Factor Authentication with Security Questions and Passphrase" to link an application that was created without using passcode.'
        );
      const R = await x.getFromStorage(
        M,
        P.MEMBER_PRIVATE_KEY
      ), j = await St(M), L = await x.getFromStorage(
        M,
        P.MEMBER_KEY
      ), I = await ft.getMemberApps(M), G = await x.getFromStorage(
        M,
        P.MEMBER_APP_ID
      );
      let W;
      for (const $ of I.memberApps)
        if (G === $.memberAppId.split("#")[0]) {
          W = $.appId;
          break;
        }
      const z = await x.getFromStorage(
        M,
        P.ORG_NAME
      );
      if (!await x.verifyOrgAppApprovalSignature(
        M,
        h,
        y,
        z
      ))
        throw new Error(
          "Org application approval signature verification failed"
        );
      const U = await x.getFromStorage(
        M,
        P.ORG_MEMBER_ID
      ), X = x.asRawKey(L);
      if (!X)
        throw new Error("Member key not found or invalid");
      const J = z + U + W, q = await x.generateHMacHash(
        X,
        "lms" + J
      ), ne = await x.getFromStorage(
        M,
        P.MEMBER_ID
      ), ee = await fi.fetchMemberStatistics(M);
      let ie = "";
      for (const $ of ee)
        $.appId === W && $.orgMemberId === U && (ie = $.lmsEncryptedStatisticsKey);
      const D = await x.aeadDecryptWithAssociatedData(
        ie,
        "lms" + J,
        q
      ), d = z + U + y, v = await x.generateHMacHash(
        X,
        "lms" + d
      ), b = await x.aeadEncryptWithAssociatedData(
        D,
        "lms" + d,
        v
      ), C = await x.getFromStorage(
        M,
        P.ADMIN_PUBLIC_KEY
      ), _ = await x.encryptAsymmetric(
        D,
        C,
        d,
        await we(M)
      );
      if (!_)
        throw new Error("Failed to encrypt statistics key");
      const Q = _.encryptedText, O = _.keyEncryptionKey, F = await x.aeadEncryptWithAssociatedData(
        "0",
        d,
        D
      ), Y = await x.aeadEncryptWithAssociatedData(
        "0",
        d,
        D
      );
      if (f === Zr)
        await ft.linkApplication(
          M,
          y,
          p,
          G,
          null,
          // encryptedMemberPrivateKey
          null,
          // memberPrivateKeyInnerDEK
          null,
          // memberPrivateKeyOuterDEK
          Q,
          O,
          b,
          "",
          // signatureOnMemberAppPublicKey
          F,
          Y
        );
      else {
        const $ = A.split(Pe)[0];
        let te = null, ae = null, pe = null, ve = null;
        if (!(K === st.SINGLE_FA_WITH_SECURITY_QUESTIONS || K === st.SINGLE_FA_WITH_SECURITY_QUESTIONS_AND_PASSPHRASE)) {
          const T = await x.getFromStorage(
            M,
            P.USER_PUBLIC_KEY
          );
          if (K === st.TWO_FACTOR_AUTHENTICATION_WITH_PASSPHRASE || K === st.TWO_FACTOR_AUTHENTICATION_WITHOUT_PASSPHRASE) {
            const fe = await x.encryptAsymmetric(
              R,
              $,
              U,
              await we(M)
            );
            te = fe.encryptedText, ae = fe.keyEncryptionKey;
            const de = await x.encryptAsymmetric(
              te,
              T,
              S,
              await we(M)
            );
            te = de.encryptedText, pe = de.keyEncryptionKey;
          } else {
            const fe = await x.encryptAsymmetric(
              R,
              $,
              U,
              await we(M)
            );
            te = fe.encryptedText, ae = fe.keyEncryptionKey;
          }
          if (ae) {
            const fe = Xe.getContextForMemberPrivateKeyInnerKek(
              z,
              U,
              y
            ), de = await x.signData(
              ae,
              j,
              fe,
              await ye(M)
            );
            ae = await x.appendSignatureAndMetadata(
              ae,
              de,
              x.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
              fe
            );
          }
          if (pe) {
            const fe = await x.getFromStorage(
              M,
              P.EMAIL_ADDRESS
            ), de = Xe.getContextForMemberPrivateKeyOuterKek(fe), Ne = await qs(M), je = Xe.getUserSigningVerificationKeyTag(
              Ne,
              {
                userSigningPublicKeyTag: x.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG
              }
            ), Le = await x.signData(
              pe,
              Ne,
              de,
              await ye(M)
            );
            pe = await x.appendSignatureAndMetadata(
              pe,
              Le,
              je,
              de
            );
          }
          if (!await x.retrieveAndverifyLastSignature(
            M,
            A,
            { tag: x.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
          ))
            throw new Error(
              "Signature verification failed for memberAppPublicKey"
            );
          ve = A.substring(
            A.indexOf(Pe) + 1
          );
          const N = ve.split(Pe), V = N[N.length - 1].split("$")[0], le = Xe.getContextForMemberAppPublicKeyLayer2(
            z,
            U,
            y,
            V
          ), oe = await x.signData(
            $,
            j,
            le,
            await ye(M)
          );
          ve = await x.appendSignatureAndMetadata(
            A,
            oe,
            x.signingPublicKeyTags.MEMBER_SIGNING_PUBLIC_KEY_TAG,
            le
          );
        }
        await ft.linkApplication(
          M,
          y,
          p,
          G,
          te,
          ae,
          pe,
          Q,
          O,
          b,
          ve,
          F,
          Y
        );
      }
      r && r(y);
    } catch (x) {
      console.error("Error linking application:", x), s == null || s("Failed to link application. Please try again.", "error");
    } finally {
      c(null);
    }
  }, w = (y, p) => /* @__PURE__ */ e.jsxs("div", { className: `app-link-cell${p ? " application-mobile-link-row" : ""}`, children: [
    /* @__PURE__ */ e.jsx("span", { className: "middle application-card-status", children: y.appStatus }),
    y.appStatus === "Unlinked" && y.memberAppType === "withPasscode" && /* @__PURE__ */ e.jsx(e.Fragment, { children: y.appApprovalStatus === "Approved" || y.appApprovalStatus === "AutoApproved" ? /* @__PURE__ */ e.jsx(
      Se,
      {
        type: "button",
        className: `submitButton linkButton${p ? " application-link-button-full" : ""}`,
        onClick: () => g(
          y.appId,
          y.memberAppId,
          y.memberAppPublicKey,
          y.memberAppType,
          y.signedAppId
        ),
        loading: o === y.appId,
        loadingText: "Linking...",
        children: "Link"
      }
    ) : /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: `submitButton linkButton disabledAppLinkingButton${p ? " application-link-button-full" : ""}`,
        disabled: !0,
        children: "Link"
      }
    ) })
  ] });
  return /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx("div", { className: "table-container applications-table-container", children: t ? i(t, "Loading applications...") : /* @__PURE__ */ e.jsxs("table", { className: "custom-table applications-list-table mobile-card-list-table", children: [
    /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
      /* @__PURE__ */ e.jsx("th", { children: "Application Name" }),
      /* @__PURE__ */ e.jsx("th", { children: "Application Id" }),
      /* @__PURE__ */ e.jsx("th", { children: "Application Approval" }),
      /* @__PURE__ */ e.jsx("th", { children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center"
          },
          children: [
            /* @__PURE__ */ e.jsx("div", { children: "Application Status" }),
            /* @__PURE__ */ e.jsx(
              Ue,
              {
                content: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "Linked: " }),
                  "An application, if linked, is ready for use by the member.",
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("strong", { children: "Unlinked: " }),
                  "An unlinked application has its member-app key pair, but it hasn't been linked to the member yet.",
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("br", {}),
                  /* @__PURE__ */ e.jsx("strong", { children: "MemberAppNotExist: " }),
                  "This means that the member-app key pair for this application doesn't exist. The SDK needs to create an application key pair which can then be linked to the member via Admin Panel."
                ] })
              }
            )
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ e.jsx("tbody", { children: a.length > 0 ? a.map((y, p) => {
      const { displayText: A, statusClass: f } = hi(
        y.appApprovalStatus,
        y.isFirstApplication
      ), h = y.appId || `member-app-${p}`, x = l.has(y.appId);
      return /* @__PURE__ */ e.jsxs(Rt, { children: [
        /* @__PURE__ */ e.jsxs("tr", { className: "application-row-desktop", children: [
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("div", { className: "app-cell", children: /* @__PURE__ */ e.jsx("span", { className: "app-name", children: y.appName }) }) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "app-id", children: y.appId }) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: `status-badge ${f}`, children: A }) }),
          /* @__PURE__ */ e.jsx("td", { id: `link-${y.appId}`, children: w(y, !1) })
        ] }),
        /* @__PURE__ */ e.jsx(
          "tr",
          {
            className: `application-row-mobile member-mobile-card ${x ? "expanded" : ""}`,
            children: /* @__PURE__ */ e.jsxs("td", { colSpan: 4, className: "member-card-shell", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                /* @__PURE__ */ e.jsx("div", { className: "member-card-leading application-card-leading", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "member-expand-btn",
                    onClick: () => m(y.appId),
                    "aria-expanded": x,
                    "aria-label": x ? "Collapse application details" : "Expand application details",
                    children: /* @__PURE__ */ e.jsx(
                      "svg",
                      {
                        className: "member-expand-chevron",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ e.jsx(
                          "path",
                          {
                            d: "M8 10l4 4 4-4",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        )
                      }
                    )
                  }
                ) }),
                /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                  /* @__PURE__ */ e.jsx("div", { className: "member-card-email", children: y.appName || "—" }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { className: `status-badge ${f}`, children: A }),
                    /* @__PURE__ */ e.jsx("span", { className: "application-card-status", children: y.appStatus || "—" })
                  ] })
                ] })
              ] }),
              x && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "member-detail-icon",
                      "aria-hidden": "true",
                      children: "#"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Application ID" }),
                    /* @__PURE__ */ e.jsx("div", { className: "member-detail-value application-id-value", children: y.appId || "—" })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { id: `link-mobile-${y.appId}`, children: w(y, !0) })
              ] })
            ] })
          }
        )
      ] }, h);
    }) : /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { colSpan: 4, className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
      /* @__PURE__ */ e.jsx("div", { className: "empty-icon", children: "📱" }),
      /* @__PURE__ */ e.jsx("h3", { children: "No applications found" }),
      /* @__PURE__ */ e.jsx("p", { children: "You don't have any applications linked to your account yet." })
    ] }) }) }) })
  ] }) }) });
}
function Xd() {
  const a = Ce(), [t, r] = E({
    applicationResponse: [],
    orgApplicationResponse: []
  }), [s, n] = E(!1), [i, o] = E(!1), [c, l] = Ua(
    "applicationsTab",
    "all"
  ), { snackbarOpen: u, snackbarMessage: m, setSnackbarOpen: g } = Fr(!0), {
    snackbarOpen: w,
    snackbarMessage: y,
    snackbarType: p,
    setSnackbarOpen: A,
    showSnackbar: f
  } = vt();
  he(() => {
    x(), h();
  }, []);
  const h = async () => {
    var z;
    const R = a.id, j = se(), L = await (j == null ? void 0 : j.getFromStorage(
      R,
      P.MEMBER_STATUS
    )), I = bt(L), G = (z = I == null ? void 0 : I.memberStatus) == null ? void 0 : z.toLowerCase(), W = G === "admin" || G === "securityadmin";
    o(W), W || l("your");
  }, x = async () => {
    var j, L;
    const R = a.id;
    try {
      n(!0);
      const I = await ft.fetchApplicationList(R);
      console.log("[BayunAdmin] applicationList", {
        memberApps: ((j = I.applicationResponse) == null ? void 0 : j.length) ?? 0,
        orgApps: ((L = I.orgApplicationResponse) == null ? void 0 : L.length) ?? 0
      }), r(I);
    } catch (I) {
      console.error("Error fetching applications:", I), f(
        At(I, R) ? "Your session has ended. Please sign in again." : "Could not load applications. Please try again.",
        "error"
      );
    } finally {
      n(!1);
    }
  }, M = (t.applicationResponse ?? []).filter(
    (R) => R.isOtherMember === "false"
  ), S = (R, j) => {
    r((L) => ({
      ...L,
      orgApplicationResponse: (L.orgApplicationResponse ?? []).map(
        (I) => I.appId === R ? { ...I, appApprovalStatus: j } : I
      )
    }));
  }, K = (R) => {
    r((j) => ({
      ...j,
      applicationResponse: (j.applicationResponse ?? []).map(
        (L) => L.appId === R ? { ...L, appStatus: "Linked" } : L
      )
    }));
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "applications-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Applications",
        subtitle: "Manage and organize applications"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "all-groups-container", children: [
      /* @__PURE__ */ e.jsx("div", { className: "tabs", children: /* @__PURE__ */ e.jsxs("div", { children: [
        i && /* @__PURE__ */ e.jsx(
          "button",
          {
            className: `tab-button ${c === "all" ? "active" : ""}`,
            onClick: () => l("all"),
            children: "All Org Applications"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: `tab-button ${c === "your" ? "active" : ""}`,
            onClick: () => l("your"),
            children: "Your Applications"
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "tab-content", children: [
        i && c === "all" && /* @__PURE__ */ e.jsx(
          Wd,
          {
            applications: t.orgApplicationResponse ?? [],
            loading: s,
            onStatusUpdateSuccess: S,
            onNotification: f
          }
        ),
        c === "your" && /* @__PURE__ */ e.jsx(
          qd,
          {
            applications: M,
            loading: s,
            onLinkSuccess: K,
            onNotification: f
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: u,
        message: m || "You have pending approvals",
        onClose: () => g(!1),
        type: "info"
      }
    ),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: w,
        message: y,
        onClose: () => A(!1),
        type: p
      }
    )
  ] });
}
function ca(a) {
  return String(a ?? "").trim().toLowerCase().replace(/[\s_-]/g, "");
}
function bi(a) {
  const t = ca(a);
  return t === ca(ge.SECURITY_ADMIN) || t === ca(ge.ADMIN) || t === "securityadmin" || t === "admin";
}
function Jd(a, t) {
  return String(a ?? "") + String(t ?? "");
}
function Ai(a) {
  return a ? a.split(Pe)[0] : "";
}
async function Zd(a, t, r, s, n, i, o) {
  if (o) {
    const c = await t.getFromStorage(
      a,
      P.MEMBER_PRIVATE_KEY
    ), l = Ai(s.groupKey_kek), u = await t.decryptAsymmetric(
      s.groupKey,
      c,
      l,
      i,
      await we(a)
    ), m = t.asRawKey(u);
    if (!m)
      return "";
    const g = await t.generateHMacHash(
      m,
      "lms" + n
    );
    return await t.aeadDecryptWithAssociatedData(
      s.lmsEncryptedGroupInfoKey,
      "lms" + n,
      g
    );
  } else if (r)
    return s.adminEncryptedGroupInfoKey_kek = s.adminEncryptedGroupInfoKey_kek.split("#")[0], await t.decryptAsymmetric(
      s.adminEncryptedGroupInfoKey,
      r,
      s.adminEncryptedGroupInfoKey_kek,
      n,
      await we(a)
    );
  return "";
}
async function _d(a, t, r, s) {
  const n = Ai(t.type);
  t.name && (t.name = await a.aeadDecryptWithAssociatedData(
    t.name,
    r,
    s
  )), t.type = await a.aeadDecryptWithAssociatedData(
    n,
    r,
    s
  );
}
async function $d(a, t, r = !1) {
  if (!Array.isArray(t) || t.length === 0)
    return t;
  const s = se();
  if (!s || !a)
    return t;
  const n = await s.getFromStorage(
    a,
    P.ORG_MEMBER_ID
  );
  let i;
  const o = await s.getFromStorage(
    a,
    P.MEMBER_STATUS
  );
  bi(o) && (i = await Oe.getAdminPrivateKey(a));
  const c = [];
  for (const l of t) {
    const u = Jd(
      l.creatorOrgName,
      l.creatorOrgMemberId
    );
    let m = "";
    try {
      m = await Zd(
        a,
        s,
        i ?? null,
        l,
        u,
        n,
        r
      );
    } catch (g) {
      console.error("Failed to derive group info key", {
        groupId: l.id,
        error: g
      });
      continue;
    }
    if (!m) {
      console.error("Failed to derive group info key for group:", l.id);
      continue;
    }
    try {
      await _d(s, l, u, m), c.push(l);
    } catch (g) {
      console.error("Failed to decrypt group data", {
        groupId: l.id,
        error: g
      });
    }
  }
  return c;
}
const Wn = () => typeof window < "u" && window.matchMedia("(max-width: 768px)").matches, eu = (a, t) => {
  const r = new Set(a.map((n) => n.id)), s = [...a];
  for (const n of t)
    r.has(n.id) || (s.push(n), r.add(n.id));
  return s;
}, tu = (a) => a ? a.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").trim() : "—", qn = (a) => {
  if (!a) return "—";
  const t = new Date(a);
  return Number.isNaN(t.getTime()) ? a : t.toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
};
function wi({
  variant: a,
  refreshKey: t = 0,
  onNotification: r
}) {
  const s = Ce(), { renderLoader: n } = Ve(), [i, o] = E([]), [c, l] = E(0), [u, m] = E(!1), [g, w] = E(!1), [y, p] = E(0), [A, f] = E(0), [h, x] = E(
    /* @__PURE__ */ new Set()
  ), M = ke(!1), S = ke(null), K = A > 0 && y < Math.max(0, A - 1), R = async (U = !1) => {
    const X = s.id, J = se();
    if (!(!X || !J))
      try {
        U ? w(!0) : m(!0);
        const q = a === "org" ? await Gt.fetchOrgAllGroups(X, { pageNumber: y }) : await Gt.fetchMemberAllGroups(X, { pageNumber: y }), ne = Array.isArray(q.groupMemberResponses) ? q.groupMemberResponses : [];
        if (!await J.getFromStorage(
          X,
          P.ORG_MEMBER_ID
        ))
          throw new Error("Org member ID not found");
        const D = await $d(
          X,
          ne,
          a === "member"
        ) || [];
        o(U ? (d) => eu(d, D) : D), f(q.totalPages || 0), l(q.totalNoOfGroups ?? D.length);
      } catch (q) {
        console.error(
          a === "org" ? "Failed to load org groups" : "Failed to load member groups",
          q
        ), At(q, X), U || o([]);
        const ne = q instanceof Error && q.message ? q.message : "Unable to load groups";
        !/signature verification failed/i.test(ne) && !/member verification failed/i.test(ne) && (r == null || r(ne, "error"));
      } finally {
        U ? w(!1) : m(!1);
      }
  };
  he(() => {
    p(0), o([]), x(/* @__PURE__ */ new Set()), M.current = !1;
  }, [a]), he(() => {
    p(0), x(/* @__PURE__ */ new Set()), M.current = !1;
  }, [t]), he(() => {
    const U = M.current;
    M.current = !1, R(U);
  }, [y, a, t]);
  const j = Rr(() => {
    Wn() && (u || g || !K || (M.current = !0, p((U) => U + 1)));
  }, [u, g, K]);
  he(() => {
    if (!Wn() || u) return;
    const U = S.current;
    if (!U) return;
    const X = new IntersectionObserver(
      (J) => {
        var q;
        (q = J[0]) != null && q.isIntersecting && j();
      },
      { root: null, rootMargin: "160px", threshold: 0 }
    );
    return X.observe(U), () => X.disconnect();
  }, [j, u, i.length]);
  const L = (U) => {
    x((X) => {
      const J = new Set(X);
      return J.has(U) ? J.delete(U) : J.add(U), J;
    });
  }, I = () => i.length === 0 ? null : /* @__PURE__ */ e.jsxs("div", { className: "members-load-more groups-load-more", ref: S, children: [
    g && /* @__PURE__ */ e.jsxs("div", { className: "members-load-more-content", children: [
      /* @__PURE__ */ e.jsx("span", { className: "members-load-spinner", "aria-hidden": "true" }),
      /* @__PURE__ */ e.jsx("span", { className: "members-load-text", children: "Loading more groups..." })
    ] }),
    !g && K && /* @__PURE__ */ e.jsx("p", { className: "members-load-hint", children: "Pull up to load more" })
  ] }), G = () => /* @__PURE__ */ e.jsxs("div", { className: "pagination pagination-desktop", children: [
    /* @__PURE__ */ e.jsx(
      "button",
      {
        className: "btn-pagination",
        disabled: y <= 0,
        onClick: () => p((U) => Math.max(0, U - 1)),
        children: "Prev"
      }
    ),
    /* @__PURE__ */ e.jsxs("span", { className: "page-info", children: [
      "Page ",
      A === 0 ? 0 : y + 1,
      " of ",
      A
    ] }),
    /* @__PURE__ */ e.jsx(
      "button",
      {
        className: "btn-pagination",
        disabled: A === 0 || y >= A - 1,
        onClick: () => p((U) => U + 1),
        children: "Next"
      }
    )
  ] }), W = a === "org" ? "No org groups found" : "No personal groups found", z = a === "org" ? "There are no groups available in your org." : "You are not a participant of any groups yet.";
  return /* @__PURE__ */ e.jsx("div", { className: "table-container groups-table-container", children: u ? n(u, "Loading groups...") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs("table", { className: "custom-table groups-list-table mobile-card-list-table", children: [
      /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
        /* @__PURE__ */ e.jsx("th", { children: "Group ID" }),
        /* @__PURE__ */ e.jsx("th", { children: "Group Name" }),
        /* @__PURE__ */ e.jsx("th", { children: "Group Type" }),
        /* @__PURE__ */ e.jsx("th", { children: "Date Created" }),
        /* @__PURE__ */ e.jsx("th", { children: "Participants" })
      ] }) }),
      /* @__PURE__ */ e.jsx("tbody", { children: i.length > 0 ? i.map((U, X) => {
        const J = U.id || `group-${X}`, q = h.has(U.id), ne = tu(U.type), ee = U.totalParticipants != null ? `${U.totalParticipants} Participants` : "—";
        return /* @__PURE__ */ e.jsxs(Rt, { children: [
          /* @__PURE__ */ e.jsxs("tr", { className: "member-row-desktop group-row-desktop", children: [
            /* @__PURE__ */ e.jsx("td", { children: U.id }),
            /* @__PURE__ */ e.jsx("td", { children: U.name }),
            /* @__PURE__ */ e.jsx("td", { children: U.type }),
            /* @__PURE__ */ e.jsx("td", { children: qn(U.date) }),
            /* @__PURE__ */ e.jsx("td", { children: U.totalParticipants ?? "-" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "tr",
            {
              className: `member-row-mobile group-row-mobile member-mobile-card ${q ? "expanded" : ""}`,
              children: /* @__PURE__ */ e.jsxs("td", { colSpan: 5, className: "member-card-shell", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                  /* @__PURE__ */ e.jsx("div", { className: "member-card-leading group-card-leading", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "member-expand-btn",
                      onClick: () => L(U.id),
                      "aria-expanded": q,
                      "aria-label": q ? "Collapse group details" : "Expand group details",
                      children: /* @__PURE__ */ e.jsx(
                        "svg",
                        {
                          className: "member-expand-chevron",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ e.jsx(
                            "path",
                            {
                              d: "M8 10l4 4 4-4",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          )
                        }
                      )
                    }
                  ) }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-email group-card-name", children: U.name || "—" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-card-meta", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "role-badge role-badge-default group-type-badge", children: ne }),
                      /* @__PURE__ */ e.jsx("span", { className: "member-card-mfa group-card-participants", children: ee })
                    ] })
                  ] })
                ] }),
                q && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "member-detail-icon",
                        "aria-hidden": "true",
                        children: "#"
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Group ID" }),
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: U.id || "—" })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "member-detail-icon",
                        "aria-hidden": "true",
                        children: "◫"
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Group Type" }),
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: ne })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "member-detail-icon",
                        "aria-hidden": "true",
                        children: "◷"
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Date Created" }),
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: qn(U.date) })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "member-detail-icon",
                        "aria-hidden": "true",
                        children: "👥"
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Participants" }),
                      /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: U.totalParticipants ?? "—" })
                    ] })
                  ] })
                ] })
              ] })
            }
          )
        ] }, J);
      }) : /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { colSpan: 5, className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
        /* @__PURE__ */ e.jsx("div", { className: "empty-icon", children: a === "org" ? "👥" : "👤" }),
        /* @__PURE__ */ e.jsx("h3", { children: W }),
        /* @__PURE__ */ e.jsx("p", { children: z })
      ] }) }) }) })
    ] }),
    I(),
    G()
  ] }) });
}
function ru({
  refreshKey: a,
  onNotification: t
}) {
  return /* @__PURE__ */ e.jsx(
    wi,
    {
      variant: "org",
      refreshKey: a,
      onNotification: t
    }
  );
}
function au({
  refreshKey: a,
  onNotification: t
}) {
  return /* @__PURE__ */ e.jsx(
    wi,
    {
      variant: "member",
      refreshKey: a,
      onNotification: t
    }
  );
}
function Ur(a) {
  he(() => {
    if (!a || typeof document > "u")
      return;
    const t = document.documentElement, r = document.body, s = window.scrollY, n = t.style.overflow, i = r.style.overflow, o = r.style.position, c = r.style.top, l = r.style.width;
    return t.classList.add("bayun-modal-open"), t.style.overflow = "hidden", r.style.overflow = "hidden", r.style.position = "fixed", r.style.top = `-${s}px`, r.style.width = "100%", () => {
      t.classList.remove("bayun-modal-open"), t.style.overflow = n, r.style.overflow = i, r.style.position = o, r.style.top = c, r.style.width = l, window.scrollTo(0, s);
    };
  }, [a]);
}
function nu({
  handleCloseClickCallback: a,
  onNotification: t,
  onSuccess: r
}) {
  const s = Ce(), [n, i] = E(""), [o, c] = E(""), [l, u] = E([]), [m, g] = E(
    []
  ), [w, y] = E(!1), [p, A] = E(""), [f, h] = E(!1), [x, M] = E([]), [S, K] = E([]), [R, j] = E(!1), [L, I] = E(""), [G, W] = E(!1), [z, U] = E(
    null
  ), [X, J] = E(null), [q, ne] = E(!1), [ee, ie] = E(""), D = ke(null), d = ke(null);
  Ur(!0), he(() => {
    (async () => {
      y(!0), A("");
      try {
        const N = s.id, V = se();
        if (!N || !V)
          throw new Error("Session ID or Internal API not found");
        const le = await Gt.getOrgAllGroupInfo(N);
        if (!le || le.length === 0) {
          u([]);
          return;
        }
        const oe = await Oe.getAdminPrivateKey(N), fe = [];
        for (const de of le)
          try {
            const Ne = de.creatorOrgName + de.creatorOrgMemberId, je = de.adminEncryptedGroupInfoKey_kek.split("#")[0], Le = await V.decryptAsymmetric(
              de.adminEncryptedGroupInfoKey,
              oe,
              je,
              Ne,
              await we(N)
            );
            if (!Le) {
              console.error(
                "Failed to decrypt groupInfoKey for group:",
                de.id
              );
              continue;
            }
            const Ye = await V.aeadDecryptWithAssociatedData(
              de.name,
              Ne,
              Le
            );
            if (!Ye) {
              console.error(
                "Failed to decrypt group name for group:",
                de.id
              );
              continue;
            }
            const He = `${de.id} (${Ye})`;
            fe.push({
              id: de.id,
              name: He,
              originalData: de
            });
          } catch (Ne) {
            console.error(`Error processing group ${de.id}:`, Ne);
          }
        u(fe);
      } catch (N) {
        console.error("Error fetching groups:", N), A(
          N instanceof Error ? N.message : "Failed to load group data. Please try again."
        );
      } finally {
        y(!1);
      }
    })();
  }, []), he(() => {
    (async () => {
      j(!0), I("");
      try {
        const N = await Ae.getAllMembers(s.id);
        M(N);
      } catch (N) {
        console.error("Error fetching members:", N), I(
          N instanceof Error ? N.message : "Failed to load member data. Please try again."
        );
      } finally {
        j(!1);
      }
    })();
  }, []), he(() => {
    const T = (N) => {
      D.current && !D.current.contains(N.target) && (h(!1), g([])), d.current && !d.current.contains(N.target) && (W(!1), K([]));
    };
    return document.addEventListener("mousedown", T), document.addEventListener("click", T), () => {
      document.removeEventListener("mousedown", T), document.removeEventListener("click", T);
    };
  }, []);
  const v = (T, N) => T.toLowerCase() === N.trim().toLowerCase(), b = (T) => {
    if (i(T), (!T.trim() || !z || !v(z.name, T)) && U(null), !T.trim())
      g(l.slice(0, 5));
    else {
      const N = l.filter(
        (V) => V.name.toLowerCase().includes(T.toLowerCase()) || V.id.toLowerCase().includes(T.toLowerCase())
      );
      g(N);
    }
  }, C = (T, N) => T.toLowerCase() === N.trim().toLowerCase(), _ = (T) => {
    const N = T.trim();
    if (N.length < 1)
      return [];
    const V = N.toLowerCase();
    return x.filter(
      (le) => le.orgMemberId.toLowerCase().includes(V)
    );
  }, Q = (T) => {
    const N = T.trim();
    if (N)
      return x.find(
        (V) => C(V.orgMemberId, N)
      );
  }, O = (T) => {
    K([]), W(!1);
    const N = Q(T);
    return N ? (J(N), c(N.orgMemberId), N) : (J(null), null);
  }, F = (T) => {
    c(T), (!T.trim() || !X || !C(X.orgMemberId, T)) && J(null), T.trim() ? K(_(T)) : K(x.slice(0, 5));
  }, Y = (T) => {
    if (T.key === "Escape") {
      T.preventDefault(), K([]), W(!1);
      return;
    }
    T.key === "Enter" && (T.preventDefault(), O(o) || t == null || t(
      o.trim() ? `Member "${o.trim()}" not found` : "Please enter a member ID",
      "error"
    ));
  }, $ = async () => {
    if (!z)
      return;
    const T = Q(o) ?? null;
    if (!T) {
      t == null || t(
        `Member "${o.trim()}" not found`,
        "error"
      );
      return;
    }
    try {
      ne(!0), ie("");
      const N = s.id, V = se();
      if (!N || !V)
        throw new Error("Session ID or Internal API not found");
      const le = await Ft.initiateAddGroupParticipant(
        N,
        V,
        z.id,
        T.id
      );
      a(!1), r == null || r(), t == null || t(
        le ? `Successfully added ${T.orgMemberId} to group ${z.name}` : `Adding ${T.orgMemberId} to group ${z.name} has been initiated.`,
        "success"
      );
    } catch (N) {
      console.error("Error adding participant to group:", N);
      const V = N instanceof Error && N.message.trim() ? N.message.trim() : "Failed to add participant to group. Please try again.";
      ie(V), t == null || t(V, "error");
    } finally {
      ne(!1);
    }
  }, te = () => /* @__PURE__ */ e.jsxs("div", { className: "key-value-row", children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: "Group" }),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "addparticipant-dropdown-wrapper",
        style: { flex: "1 1 60%" },
        ref: D,
        children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: n,
              placeholder: "Search Group by Name or ID",
              onChange: (T) => {
                b(T.target.value), h(!0);
              },
              onFocus: () => {
                h(!0), !n.trim() && l.length > 0 && g(l.slice(0, 5));
              },
              disabled: w
            }
          ),
          w && /* @__PURE__ */ e.jsx("div", { className: "dropdown-loading-message", children: "Loading groups..." }),
          p && /* @__PURE__ */ e.jsx("div", { className: "dropdown-error-message", children: p }),
          f && !w && !p && /* @__PURE__ */ e.jsx(e.Fragment, { children: m.length > 0 ? /* @__PURE__ */ e.jsx("ul", { className: "dropdown-list", children: m.map((T) => /* @__PURE__ */ e.jsx(
            "li",
            {
              onClick: () => {
                U(T), i(T.name), g([]), h(!1);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "dropdown-item-name", children: T.name })
            },
            T.id
          )) }) : n.trim() && l.length > 0 ? /* @__PURE__ */ e.jsxs("div", { className: "dropdown-empty-message", children: [
            'No groups found matching "',
            n,
            '"'
          ] }) : null })
        ]
      }
    )
  ] }), ae = () => /* @__PURE__ */ e.jsxs("div", { className: "key-value-row", children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: "Member" }),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "addparticipant-dropdown-wrapper",
        style: { flex: "1 1 60%" },
        ref: d,
        children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: o,
              placeholder: "Search Member by ID",
              onChange: (T) => {
                F(T.target.value), W(!0);
              },
              onFocus: () => {
                W(!0), !o.trim() && x.length > 0 && K(x.slice(0, 5));
              },
              onKeyDown: Y,
              disabled: R
            }
          ),
          R && /* @__PURE__ */ e.jsx("div", { className: "dropdown-loading-message", children: "Loading members..." }),
          L && /* @__PURE__ */ e.jsx("div", { className: "dropdown-error-message", children: L }),
          G && !R && !L && /* @__PURE__ */ e.jsx(e.Fragment, { children: S.length > 0 ? /* @__PURE__ */ e.jsx("ul", { className: "dropdown-list", children: S.map((T) => /* @__PURE__ */ e.jsx(
            "li",
            {
              onClick: () => {
                J(T), c(T.orgMemberId), K([]), W(!1);
              },
              children: /* @__PURE__ */ e.jsxs("div", { className: "member-option", children: [
                /* @__PURE__ */ e.jsx("div", { className: "member-name", children: T.orgMemberId }),
                /* @__PURE__ */ e.jsxs("div", { className: "member-details", children: [
                  "ID: ",
                  T.id
                ] })
              ] })
            },
            T.id
          )) }) : o.trim() && x.length > 0 ? /* @__PURE__ */ e.jsxs("div", { className: "dropdown-empty-message", children: [
            'No members found matching "',
            o,
            '"'
          ] }) : null })
        ]
      }
    )
  ] }), pe = !!z && !!o.trim() && !w && !R && !p && !L, ve = pe ? void 0 : w ? "Loading groups..." : R ? "Loading members..." : p || L || (z ? "Please enter a member ID" : "Please select a group from the dropdown");
  return /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "add-participant-popup-content add-participant-modal", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "popup-header", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h2", { children: "Add Participant to Group" }),
        /* @__PURE__ */ e.jsx("p", { className: "popup-subtitle", children: "Search and select a group and member to initiate the add participant transaction." })
      ] }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          className: "btn close",
          onClick: () => a(!1),
          "aria-label": "Close",
          children: "×"
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "popup-form passphrase-form", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "form-section add-participant-form-section", children: [
        te(),
        ae(),
        ee && /* @__PURE__ */ e.jsxs("div", { className: "approval-count-error", role: "alert", children: [
          /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "approval-count-error-icon",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e.jsx("span", { children: ee })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "popup-actions", children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "btn secondary",
            onClick: () => a(!1),
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ e.jsx("span", { title: ve, style: { display: "inline-block" }, children: /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn primary",
            onClick: $,
            disabled: !pe,
            loading: q,
            loadingText: "Adding...",
            children: "Add Participant"
          }
        ) })
      ] })
    ] })
  ] }) });
}
function su() {
  const a = Ce(), [t, r] = Ua(
    "groupsTab",
    "all"
  ), [s, n] = E(!1), [i, o] = E(0), [c, l] = E(null), {
    snackbarOpen: u,
    snackbarMessage: m,
    snackbarType: g,
    setSnackbarOpen: w,
    showSnackbar: y
  } = vt(), { snackbarOpen: p, snackbarMessage: A, setSnackbarOpen: f } = Fr(!0);
  he(() => ((async () => {
    var L;
    const M = a.id, S = se(), K = await (S == null ? void 0 : S.getFromStorage(
      M,
      P.MEMBER_STATUS
    )), R = bt(K), j = (L = R == null ? void 0 : R.memberStatus) == null ? void 0 : L.toLowerCase();
    l(j || null), j !== "admin" && j !== "securityadmin" && r("your");
  })(), Fa(a.id, {
    onNotification: (M, S) => {
      y(M, S ?? "error");
    }
  }), () => Ga(a.id)), []);
  const h = c === "admin" || c === "securityadmin";
  return /* @__PURE__ */ e.jsxs("div", { className: "groups-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Groups",
        subtitle: "Manage and organize member groups"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "all-groups-container groups-page-container", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "tabs", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          h && /* @__PURE__ */ e.jsxs(
            "button",
            {
              className: `tab-button ${t === "all" ? "active" : ""}`,
              onClick: () => r("all"),
              children: [
                "All Groups",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    wide: !0,
                    placement: "bottom",
                    content: "All groups created and owned by any member of your own organization are listed here."
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              className: `tab-button ${t === "your" ? "active" : ""}`,
              onClick: () => r("your"),
              children: [
                "Your Groups",
                /* @__PURE__ */ e.jsx(
                  Ue,
                  {
                    wide: !0,
                    placement: "bottom",
                    content: "All groups you are yourself a participant of are listed here, irrespective of who the owner of each group is. Note that in some cases, the group could also be owned by a different organization."
                  }
                )
              ]
            }
          )
        ] }),
        h && /* @__PURE__ */ e.jsx("div", { className: "button-wrapper", children: /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "btn add-participant",
            onClick: () => {
              n(!0);
            },
            children: "Add Participant"
          }
        ) })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "tab-content", children: [
        h && t === "all" && /* @__PURE__ */ e.jsx(
          ru,
          {
            refreshKey: i,
            onNotification: y
          }
        ),
        t === "your" && /* @__PURE__ */ e.jsx(
          au,
          {
            refreshKey: i,
            onNotification: y
          }
        )
      ] }),
      s && /* @__PURE__ */ e.jsx(
        nu,
        {
          handleCloseClickCallback: n,
          onNotification: y,
          onSuccess: () => o((x) => x + 1)
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: p,
        message: A || "You have pending approvals",
        onClose: () => f(!1),
        type: "info"
      }
    ),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: u,
        message: m,
        onClose: () => w(!1),
        type: g
      }
    )
  ] });
}
function iu(a, t, r) {
  return String(a ?? "") + String(t ?? "") + String(r ?? "");
}
async function ou(a, t, r, s, n, i) {
  if (r)
    return await t.decryptAsymmetric(
      n.adminEncryptedStatisticsKey,
      r,
      n.adminEncryptedStatisticsKey_kek,
      i,
      await we(a)
    );
  if (s) {
    const o = t.asRawKey(s);
    if (!o)
      return "";
    const c = await t.generateHMacHash(
      o,
      "lms" + i
    );
    return await t.aeadDecryptWithAssociatedData(
      n.lmsEncryptedStatisticsKey,
      "lms" + i,
      c
    );
  }
  return "";
}
async function cu(a, t, r, s) {
  t.encryptionCount && (t.encryptionCount = await a.aeadDecryptWithAssociatedData(
    t.encryptionCount,
    r,
    s
  )), t.decryptionCount && (t.decryptionCount = await a.aeadDecryptWithAssociatedData(
    t.decryptionCount,
    r,
    s
  )), t.lastOperationTime && (t.lastOperationTime = await a.aeadDecryptWithAssociatedData(
    t.lastOperationTime,
    r,
    s
  ));
}
async function lu(a, t, r, s, n, i, o) {
  return r ? await t.decryptAsymmetric(
    n.adminEncryptedDeviceKey,
    r,
    n.adminEncryptedDeviceKey_kek,
    i,
    await we(a)
  ) : s && o && n.memberEncryptedDeviceKey && n.memberEncryptedDeviceKey_kek ? await t.decryptAsymmetric(
    n.memberEncryptedDeviceKey,
    s,
    n.memberEncryptedDeviceKey_kek,
    i,
    await we(a)
  ) : "";
}
async function du(a, t, r, s) {
  t.uniqueDeviceId && (t.uniqueDeviceId = await a.aeadDecryptWithAssociatedData(
    t.uniqueDeviceId,
    r,
    s
  )), t.operatingSystem && (t.operatingSystem = await a.aeadDecryptWithAssociatedData(
    t.operatingSystem,
    r,
    s
  )), t.version && (t.version = await a.aeadDecryptWithAssociatedData(
    t.version,
    r,
    s
  )), t.model && (t.model = await a.aeadDecryptWithAssociatedData(
    t.model,
    r,
    s
  )), t.brand && (t.brand = await a.aeadDecryptWithAssociatedData(
    t.brand,
    r,
    s
  ), t.manufacturer = await a.aeadDecryptWithAssociatedData(
    t.manufacturer,
    r,
    s
  )), t.versionIncremental && (t.versionIncremental = await a.aeadDecryptWithAssociatedData(
    t.versionIncremental,
    r,
    s
  )), t.versionSdkNumber && (t.versionSdkNumber = await a.aeadDecryptWithAssociatedData(
    t.versionSdkNumber,
    r,
    s
  )), t.macAddress && (t.macAddress = await a.aeadDecryptWithAssociatedData(
    t.macAddress,
    r,
    s
  )), t.host && (t.host = await a.aeadDecryptWithAssociatedData(
    t.host,
    r,
    s
  )), t.display && (t.display = await a.aeadDecryptWithAssociatedData(
    t.display,
    r,
    s
  )), t.board && (t.board = await a.aeadDecryptWithAssociatedData(
    t.board,
    r,
    s
  )), t.bootloader && (t.bootloader = await a.aeadDecryptWithAssociatedData(
    t.bootloader,
    r,
    s
  )), t.fingerprint && (t.fingerprint = await a.aeadDecryptWithAssociatedData(
    t.fingerprint,
    r,
    s
  )), t.hardware && (t.hardware = await a.aeadDecryptWithAssociatedData(
    t.hardware,
    r,
    s
  ));
}
async function uu(a, t) {
  if (!Array.isArray(t) || t.length === 0)
    return t;
  const r = se();
  if (!r || !a)
    return t;
  const s = await r.getFromStorage(
    a,
    P.ORG_NAME
  ), n = await r.getFromStorage(
    a,
    P.MEMBER_KEY
  ), i = await r.getFromStorage(
    a,
    P.MEMBER_PRIVATE_KEY
  ), o = await r.getFromStorage(
    a,
    P.ORG_MEMBER_ID
  ), c = await r.getFromStorage(
    a,
    P.STATISTICS_KEY
  ), l = await r.getFromStorage(
    a,
    P.MEMBER_STATUS
  ), u = bi(l) ? await Oe.getAdminPrivateKey(a).catch(() => null) : null;
  for (const m of t) {
    const g = iu(
      s,
      m.orgMemberId,
      m.appId
    ), w = m.orgMemberId === o;
    let y = w ? c : null;
    if (!y)
      try {
        console.info("deriving statistics key for", m.orgMemberId), y = await ou(
          a,
          r,
          u,
          n,
          m,
          g
        );
      } catch (p) {
        console.error("Failed to derive statistics key", { error: p });
        continue;
      }
    if (y) {
      try {
        console.info("decrypting item counters"), await cu(r, m, g, y);
      } catch (p) {
        console.error("Failed to decrypt analytics data", { error: p });
        continue;
      }
      for (const p of m.deviceInfoResponses) {
        let A = "";
        try {
          A = await lu(
            a,
            r,
            u,
            i,
            p,
            g,
            w
          );
        } catch (f) {
          console.warn("Failed to derive device key for analytics row", {
            orgMemberId: m.orgMemberId,
            error: f
          });
          continue;
        }
        if (A)
          try {
            await du(
              r,
              p,
              g,
              A
            );
          } catch (f) {
            console.error("Failed to decrypt analytics device row", { error: f });
            continue;
          }
      }
    }
  }
  return t;
}
const mu = (a, t) => `${a.orgMemberId}-${a.appName}-${t}`;
function pu() {
  const a = Ce(), { renderLoader: t } = Ve(), [r, s] = E(""), [n, i] = E([]), [o, c] = E([]), [l, u] = E(!0), [m, g] = E(null), [w, y] = E(
    /* @__PURE__ */ new Set()
  );
  he(() => {
    (async () => {
      try {
        u(!0), g(null);
        const K = a.id, R = await fi.fetchMemberStatistics(K), j = await uu(K, R);
        i(j), c(j);
      } catch (K) {
        console.error("Failed to fetch member statistics:", K), g("Failed to load analytics data. Please try again.");
      } finally {
        u(!1);
      }
    })();
  }, []);
  const p = (S) => {
    const K = S.toLowerCase(), R = n.filter(
      (j) => j.orgMemberId.toLowerCase().includes(K) || j.appName.toLowerCase().includes(K)
    );
    c(R), y(/* @__PURE__ */ new Set());
  }, A = (S) => {
    y((K) => {
      const R = new Set(K);
      return R.has(S) ? R.delete(S) : R.add(S), R;
    });
  }, f = (S) => {
    if (!S || S.length === 0)
      return "No device info";
    const K = S[0] || {}, R = (K.operatingSystem || "").trim(), j = (K.version || "").trim(), L = (K.model || "").trim(), I = [R, j].filter(Boolean).join(" ");
    return I && L ? `${I} - ${L}` : I || L || "No device info";
  }, h = (S) => {
    if (!S || S.length === 0)
      return "No device information available";
    const K = S[0] || {};
    return `${K.operatingSystem} ${K.version} - ${K.model}`;
  }, x = (S) => {
    if (!S || S.trim() === "")
      return "No recent operations";
    const K = Number(S);
    if (!isNaN(K) && K > 0) {
      const R = new Date(K);
      if (!isNaN(R.getTime()))
        return R.toLocaleString(void 0, {
          year: "2-digit",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: !0
        });
    }
    return S;
  }, M = o.length;
  return /* @__PURE__ */ e.jsxs("div", { className: "analytics-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Analytics",
        subtitle: "View encryption and decryption analytics",
        actions: /* @__PURE__ */ e.jsx("div", { className: "search-member analytics-search", children: /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "search",
            placeholder: "Search by member ID or app name",
            value: r,
            onChange: (S) => {
              s(S.target.value), p(S.target.value);
            },
            autoComplete: "off"
          }
        ) })
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "table-container analytics-table-container", children: l ? t(l, "Loading analytics...") : m ? /* @__PURE__ */ e.jsx("div", { className: "error-container", children: /* @__PURE__ */ e.jsx("div", { className: "error-message", children: m }) }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      M > 0 && /* @__PURE__ */ e.jsxs("span", { className: "members-count-label analytics-count-label", children: [
        M,
        " Record",
        M === 1 ? "" : "s"
      ] }),
      /* @__PURE__ */ e.jsxs("table", { className: "custom-table analytics-list-table mobile-card-list-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: "Member ID" }),
          /* @__PURE__ */ e.jsx("th", { children: "Application Name" }),
          /* @__PURE__ */ e.jsx("th", { children: "Encryption Count" }),
          /* @__PURE__ */ e.jsx("th", { children: "Decryption Count" }),
          /* @__PURE__ */ e.jsx("th", { children: "Last Operation" }),
          /* @__PURE__ */ e.jsx("th", { children: "Device Information" })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: o.length > 0 ? o.map((S, K) => {
          const R = mu(S, K), j = w.has(R), L = x(S.lastOperationTime), I = f(S.deviceInfoResponses);
          return /* @__PURE__ */ e.jsxs(Rt, { children: [
            /* @__PURE__ */ e.jsxs("tr", { className: "analytics-row-desktop", children: [
              /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "member-id", children: S.orgMemberId }) }),
              /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "app-name", children: S.appName }) }),
              /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "count-badge encryption-count", children: S.encryptionCount }) }),
              /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "count-badge decryption-count", children: S.decryptionCount }) }),
              /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: "operation-time", children: L }) }),
              /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: "device-info",
                  title: h(S.deviceInfoResponses),
                  children: I
                }
              ) })
            ] }),
            /* @__PURE__ */ e.jsx(
              "tr",
              {
                className: `analytics-row-mobile member-row-mobile member-mobile-card ${j ? "expanded" : ""}`,
                children: /* @__PURE__ */ e.jsxs("td", { colSpan: 6, className: "member-card-shell", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "member-card-top", children: [
                    /* @__PURE__ */ e.jsx("div", { className: "member-card-leading analytics-card-leading", children: /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "member-expand-btn",
                        onClick: () => A(R),
                        "aria-expanded": j,
                        "aria-label": j ? "Collapse analytics details" : "Expand analytics details",
                        children: /* @__PURE__ */ e.jsx(
                          "svg",
                          {
                            className: "member-expand-chevron",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            "aria-hidden": "true",
                            children: /* @__PURE__ */ e.jsx(
                              "path",
                              {
                                d: "M8 10l4 4 4-4",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                              }
                            )
                          }
                        )
                      }
                    ) }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-card-main", children: [
                      /* @__PURE__ */ e.jsx("div", { className: "member-card-email analytics-card-member", children: S.orgMemberId || "—" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-card-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "analytics-card-app", children: S.appName || "—" }),
                        /* @__PURE__ */ e.jsxs("span", { className: "count-badge encryption-count", children: [
                          "Enc ",
                          S.encryptionCount
                        ] }),
                        /* @__PURE__ */ e.jsxs("span", { className: "count-badge decryption-count", children: [
                          "Dec ",
                          S.decryptionCount
                        ] })
                      ] })
                    ] })
                  ] }),
                  j && /* @__PURE__ */ e.jsxs("div", { className: "member-mobile-details", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "member-detail-icon",
                          "aria-hidden": "true",
                          children: "📱"
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Application Name" }),
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: S.appName || "—" })
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "member-detail-icon",
                          "aria-hidden": "true",
                          children: "🔒"
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Encryption Count" }),
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: S.encryptionCount })
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "member-detail-icon",
                          "aria-hidden": "true",
                          children: "🔓"
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Decryption Count" }),
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: S.decryptionCount })
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "member-detail-icon",
                          "aria-hidden": "true",
                          children: "◷"
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Last Operation" }),
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-value", children: L })
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "member-detail-item", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "member-detail-icon",
                          "aria-hidden": "true",
                          children: "💻"
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("div", { className: "member-detail-content", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-label", children: "Device Information" }),
                        /* @__PURE__ */ e.jsx("div", { className: "member-detail-value analytics-device-value", children: I })
                      ] })
                    ] })
                  ] })
                ] })
              }
            )
          ] }, R);
        }) : /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { colSpan: 6, className: "empty-state", children: /* @__PURE__ */ e.jsxs("div", { className: "empty-content", children: [
          /* @__PURE__ */ e.jsx("div", { className: "empty-icon", children: "📊" }),
          /* @__PURE__ */ e.jsx("h3", { children: "No analytics data found" }),
          /* @__PURE__ */ e.jsx("p", { children: "No analytics data available for the current search criteria." })
        ] }) }) }) })
      ] })
    ] }) })
  ] });
}
function gu() {
  const a = Ce(), [t, r] = E([]), [s, n] = E([]), [i, o] = E(!1), [c, l] = E([]);
  he(() => {
    u();
  }, []);
  const u = async () => {
    o(!0);
    try {
      const m = await yi(a.id);
      r(m.acquiredLockboxes), n(
        m.lockBoxTransferRequests
      ), l(
        m.recoverUserTransactionList
      ), console.log("categorizedTransactions", m);
    } catch (m) {
      console.error("Error loading acquired lockboxes:", m), r([]), n([]), l([]);
    } finally {
      o(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "lockbox-requests-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Lockbox Requests",
        subtitle: "View and manage incoming lockbox access requests"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "lockbox-requests-sections", children: [
      /* @__PURE__ */ e.jsx(
        pi,
        {
          loading: i,
          transactions: s,
          onTransactionsUpdated: () => {
            u();
          }
        }
      ),
      /* @__PURE__ */ e.jsx(
        gi,
        {
          transactions: t,
          loading: i
        }
      ),
      /* @__PURE__ */ e.jsx(
        Ir,
        {
          transactions: c,
          isLoading: i,
          onTransactionsUpdated: u
        }
      )
    ] })
  ] });
}
const Ta = (a) => {
  if (!a) return !1;
  const t = a.trim();
  return t !== "" && t !== "N/A" && t !== "null";
}, yu = (a, t, r) => a.filter(
  (s) => Ta(s.linkedUserId) && s.linkedUserId === t.linkedUserId && s.id !== t.id && s.id !== r.id && s.memberStatus !== ge.REGISTERED && !s.memberHaveAppsWithPasscode
);
function hu() {
  const a = Ce(), { renderLoader: t } = Ve(), [r, s] = E(""), [n, i] = E(""), [o, c] = E([]), [l, u] = E([]), [m, g] = E(null), [w, y] = E(null), [p, A] = E(!1), [f, h] = E(""), [x, M] = E(""), [S, K] = E(!1), [R, j] = E([]), [L, I] = E(!1), [G, W] = E(""), z = ke(null), U = ke(null), X = async () => {
    I(!0), W("");
    try {
      const F = await Ae.getAllMembers(a.id);
      j(F);
    } catch (F) {
      console.error("Error fetching members:", F), W(
        F instanceof Error ? F.message : "Failed to load member data. Please try again."
      );
    } finally {
      I(!1);
    }
  };
  he(() => {
    X();
  }, []);
  const J = (F, Y) => F.toLowerCase() === Y.trim().toLowerCase(), q = (F) => {
    const Y = F.trim();
    if (Y.length < 1)
      return [];
    const $ = Y.toLowerCase();
    return R.filter(
      (te) => te.orgMemberId.toLowerCase().includes($)
    );
  }, ne = (F) => {
    const Y = F.trim();
    if (Y)
      return R.find(($) => J($.orgMemberId, Y));
  }, ee = (F, Y, $, te) => {
    te([]);
    const ae = ne(F);
    return ae ? (Y(ae), $(ae.orgMemberId), ae) : (Y(null), null);
  }, ie = (F) => {
    if (F.key === "Escape") {
      F.preventDefault(), c([]);
      return;
    }
    if (F.key === "Enter") {
      F.preventDefault();
      const Y = ee(
        r,
        g,
        s,
        c
      );
      h(Y ? "" : r.trim() ? `Member "${r.trim()}" not found` : "Please select Current Owner");
    }
  }, D = (F) => {
    if (F.key === "Escape") {
      F.preventDefault(), u([]);
      return;
    }
    if (F.key === "Enter") {
      F.preventDefault();
      const Y = ee(
        n,
        y,
        i,
        u
      );
      h(Y ? "" : n.trim() ? `Member "${n.trim()}" not found` : "Please select New Owner");
    }
  };
  he(() => {
    const F = (Y) => {
      z.current && !z.current.contains(Y.target) && c([]), U.current && !U.current.contains(Y.target) && u([]);
    };
    return document.addEventListener("mousedown", F), document.addEventListener("click", F), () => {
      document.removeEventListener("mousedown", F), document.removeEventListener("click", F);
    };
  }, []);
  const d = (F, Y, $, te, ae) => {
    Y(F), h(""), M(""), (!F.trim() || !te || !J(te.orgMemberId, F)) && ae(null), $(q(F));
  }, v = async () => {
    var pe;
    const F = m && J(m.orgMemberId, r) ? m : ne(r) ?? null, Y = w && J(w.orgMemberId, n) ? w : ne(n) ?? null;
    F && (g(F), r !== F.orgMemberId && s(F.orgMemberId)), Y && (y(Y), n !== Y.orgMemberId && i(Y.orgMemberId)), c([]), u([]);
    const $ = !!F && F.id !== "" && F.id !== "null", te = !!Y && Y.id !== "" && Y.id !== "null";
    if (!$ && !te) {
      r.trim() || n.trim() ? h("Entered member(s) not found. Please enter a valid member ID.") : h("Please select Current and New Owners");
      return;
    }
    if (!$) {
      h(
        r.trim() ? `Member "${r.trim()}" not found` : "Please select Current Owner"
      );
      return;
    }
    if (!te) {
      h(
        n.trim() ? `Member "${n.trim()}" not found` : "Please select New Owner"
      );
      return;
    }
    if (!F || !Y)
      return;
    if (F.id === Y.id) {
      h("Source and Target cannot be same");
      return;
    }
    if ((!Y.linkedUserId || Y.linkedUserId === "null" || Y.linkedUserId.trim() === "") && F.memberHaveAppsWithoutPasscode) {
      h("New Owner does not have a user linked");
      return;
    }
    if (F.memberStatus === ge.REGISTERED) {
      h("Current Owner is in Registered state");
      return;
    }
    if (Y.memberStatus === ge.REGISTERED) {
      h("New Owner is in Registered state");
      return;
    }
    if (!Ta(Y.linkedUserId) && F.memberHaveAppsWithoutPasscode) {
      h("New Owner does not have a user linked");
      return;
    }
    const ae = se();
    if (ae && (ae.requestSource, (pe = ae.SOURCE) == null || pe.BASE_KIT), Ta(Y.linkedUserId) && Y.memberHaveAppsWithPasscode) {
      const ve = yu(
        R,
        Y,
        F
      );
      if (ve.length > 0) {
        const T = ve.map((N) => N.orgMemberId).join(", ");
        h(
          `Choose another member of the same user that does not have a passcode: ${T}.`
        );
        return;
      }
      h(""), M(""), K(!0);
      return;
    }
    await b(F, Y);
  }, b = async (F, Y) => {
    if (Y.memberStatus === ge.AUTO_APPROVED) {
      h("New Owner must be approved.");
      return;
    }
    A(!0), h(""), M("");
    try {
      const $ = {
        primaryOwnerId: F.id,
        newOwnerId: Y.id
      };
      await Ae.initiateLockBoxTransfer(a.id, $), M(
        `Transaction to transfer lockbox initiated from ${F.orgMemberId} to ${Y.orgMemberId}.`
      ), s(""), i(""), g(null), y(null);
    } catch ($) {
      const te = $ instanceof Error ? $.message : "Failed to transfer lockbox ownership. Please try again.";
      h(te);
    } finally {
      A(!1);
    }
  }, C = async () => {
    K(!1), !(!m || !w) && await b(m, w);
  }, _ = () => {
    K(!1);
  }, Q = () => /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs("div", { className: "key-value-row", children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: "Current Owner" }),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "transfer-lockbox-dropdown-wrapper",
        style: { flex: "1 1 50%" },
        ref: z,
        children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: r,
              placeholder: "Search by member ID (min 1 characters)",
              onChange: (F) => d(
                F.target.value,
                s,
                c,
                m,
                g
              ),
              onFocus: () => {
                c(q(r));
              },
              onKeyDown: ie
            }
          ),
          o.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "dropdown-list", children: o.map((F) => /* @__PURE__ */ e.jsx(
            "li",
            {
              onClick: () => {
                g(F), s(F.orgMemberId), c([]);
              },
              children: /* @__PURE__ */ e.jsx("div", { className: "member-option", children: /* @__PURE__ */ e.jsx("div", { className: "member-name", children: F.orgMemberId }) })
            },
            F.id
          )) })
        ]
      }
    )
  ] }) }), O = () => /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs("div", { className: "key-value-row", children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: "New Owner" }),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "transfer-lockbox-dropdown-wrapper",
        style: { flex: "1 1 50%" },
        ref: U,
        children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: n,
              placeholder: "Search by member ID (min 1 characters)",
              onChange: (F) => d(
                F.target.value,
                i,
                u,
                w,
                y
              ),
              onFocus: () => {
                u(q(n));
              },
              onKeyDown: D
            }
          ),
          l.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "dropdown-list", children: l.map((F) => /* @__PURE__ */ e.jsx(
            "li",
            {
              onClick: () => {
                y(F), i(F.orgMemberId), u([]);
              },
              children: /* @__PURE__ */ e.jsx("div", { className: "member-option", children: /* @__PURE__ */ e.jsx("div", { className: "member-name", children: F.orgMemberId }) })
            },
            F.id
          )) })
        ]
      }
    )
  ] }) });
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    S && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "security-admin-transactions-modal-overlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "dev-portal-warning-title",
        children: /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-content", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              id: "dev-portal-warning-title",
              className: "security-admin-transactions-modal-title",
              children: "Accept through Developer Portal"
            }
          ),
          /* @__PURE__ */ e.jsx("div", { className: "security-admin-transactions-modal-message", children: "The selected new owner has a passcode, and this user has no other member without a passcode. The new owner might* need to accept this transfer through the Bayun Developer Portal. Continue?" }),
          /* @__PURE__ */ e.jsxs("div", { className: "security-admin-transactions-modal-buttons", children: [
            /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "security-admin-transactions-modal-button-yes",
                onClick: C,
                loading: p,
                loadingText: "Continuing...",
                children: "Continue"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "security-admin-transactions-modal-button-no",
                onClick: _,
                disabled: p,
                children: "Deny"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Transfer Lockbox Ownership",
        subtitle: "Transfer ownership of lockbox from one member to another"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "transfer-container", children: [
      f && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
        /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
        f
      ] }),
      x && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-success", children: [
        /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "✓" }),
        x
      ] }),
      G && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
        /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
        G
      ] }),
      t(L, "Loading member data..."),
      Q(),
      O(),
      /* @__PURE__ */ e.jsx("div", { className: "button-wrapper", children: /* @__PURE__ */ e.jsx(
        Se,
        {
          className: "btn transfer",
          onClick: v,
          loading: p,
          loadingText: "Initiating transaction...",
          children: "Transfer Ownership"
        }
      ) })
    ] })
  ] });
}
function Xn(a) {
  return a.trim().toLowerCase();
}
function fu(a) {
  return a ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) : !1;
}
function bu() {
  const a = Ce(), { renderLoader: t } = Ve(), [r, s] = E(""), [n, i] = E([]), [o, c] = E([]), [l, u] = E(null), [m, g] = E(!1), [w, y] = E(""), [p, A] = E(!1), [f, h] = E(!1), [x, M] = E(!1), [S, K] = E(""), [R, j] = E("info"), [L, I] = E(!1), [G, W] = E(null), z = ke(null), U = se(), X = async () => {
    g(!0), y("");
    try {
      const b = await Ae.getAllUsers(a.id);
      i(b);
    } catch (b) {
      console.error("Error fetching users:", b), y(
        b instanceof Error ? b.message : "Failed to load user emails. Please try again."
      );
    } finally {
      g(!1);
    }
  };
  he(() => {
    X();
  }, []), he(() => {
    const b = (C) => {
      z.current && !z.current.contains(C.target) && c([]);
    };
    return document.addEventListener("mousedown", b), document.addEventListener("click", b), () => {
      document.removeEventListener("mousedown", b), document.removeEventListener("click", b);
    };
  }, []);
  const J = (b, C) => b.toLowerCase() === C.trim().toLowerCase(), q = (b) => {
    const C = b.trim();
    if (C.length < 1)
      return [];
    const _ = C.toLowerCase();
    return n.filter((Q) => Q.toLowerCase().includes(_));
  }, ne = (b) => {
    const C = b.trim();
    if (C)
      return n.find((_) => J(_, C));
  }, ee = (b, C) => {
    j(C), K(b), M(!0);
  }, ie = (b) => {
    s(b), M(!1), K(""), (!b.trim() || !l || !J(l, b)) && u(null), c(q(b));
  }, D = (b) => {
    c([]);
    const C = ne(b);
    return C ? (u(C), s(C), C) : (u(null), null);
  }, d = (b) => {
    if (b.key === "Escape") {
      b.preventDefault(), c([]);
      return;
    }
    b.key === "Enter" && (b.preventDefault(), D(r) || ee(
      r.trim() ? `User "${r.trim()}" not found` : "Please enter a user email",
      "error"
    ));
  }, v = async () => {
    var O;
    const b = a.id, C = ne(r), _ = C ?? r;
    C && r !== C && (u(C), s(C)), c([]);
    const Q = Xn(_);
    if (!fu(Q)) {
      ee("Please enter a valid email address.", "error");
      return;
    }
    A(!0), h(!0), M(!1);
    try {
      const F = await U.getFromStorage(
        b,
        P.EMAIL_ADDRESS
      );
      if (F && Xn(F) === Q) {
        ee(
          "You cannot initiate account recovery for your own account.",
          "error"
        );
        return;
      }
      const Y = await ze.checkUserRecoveryEligibility(b, Q);
      if (!Y.eligible) {
        const te = ((O = Y.reasonForNonEligibility) == null ? void 0 : O.trim()) || "This account is not eligible for recovery at this time.";
        ee(te, "error");
        return;
      }
      if (h(!1), !await U.retrieveAndverifyLastSignature(
        b,
        Y.backdoorPublicKey,
        { tag: U.signingPublicKeyTags.BAYUN_SERVER_PUBLIC_KEY_TAG }
      ))
        throw new Error("Backdoor public key signature verification failed");
      const { temporaryPassphrase: $ } = await Ae.initiateUserAccountRecovery(b, {
        targetUserEmail: Q,
        backdoorPublicKey: Y.backdoorPublicKey
      });
      ee(
        `User account recovery initiated for ${Q}.`,
        "success"
      ), W($), I(!0), s(""), u(null), c([]);
    } catch (F) {
      const Y = F instanceof Error ? F.message : "Failed to initiate user account recovery. Please try again.";
      ee(Y, "error");
    } finally {
      A(!1), h(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "User Account Recovery",
        subtitle: "Enter the user's email to initiate assisted recovery"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "transfer-container", children: [
      w && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
        /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
        w
      ] }),
      t(m, "Loading user emails..."),
      /* @__PURE__ */ e.jsxs("div", { className: "key-value-row", children: [
        /* @__PURE__ */ e.jsx("div", { className: "label", children: "User Email" }),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "transfer-lockbox-dropdown-wrapper",
            style: { flex: "1 1 50%" },
            ref: z,
            children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "email",
                  autoComplete: "off",
                  value: r,
                  placeholder: "Search by email (min 1 characters)",
                  onChange: (b) => ie(b.target.value),
                  "data-testid": "recover-user-email",
                  onFocus: () => {
                    c(q(r));
                  },
                  onKeyDown: d
                }
              ),
              o.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "dropdown-list", children: o.map((b) => /* @__PURE__ */ e.jsx(
                "li",
                {
                  onClick: () => {
                    u(b), s(b), c([]);
                  },
                  children: /* @__PURE__ */ e.jsx("div", { className: "member-option", children: /* @__PURE__ */ e.jsx("div", { className: "member-name", children: b }) })
                },
                b
              )) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "button-wrapper", children: /* @__PURE__ */ e.jsx(
        Se,
        {
          className: "btn transfer",
          type: "button",
          onClick: v,
          loading: p,
          loadingText: f ? "Checking..." : "Initiating...",
          "data-testid": "recover-user-initiate",
          children: "Initiate recovery"
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsx(
      mi,
      {
        isOpen: L && !!G,
        passphrase: G || "",
        closeButtonLabel: "Understand",
        copySuccessText: "Copy",
        copyErrorText: "Copy",
        onCopySuccess: () => ee("Passphrase copied to clipboard.", "success"),
        onCopyError: () => ee(
          "Could not copy automatically. Please copy manually.",
          "error"
        ),
        onClose: () => {
          I(!1), W(null);
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: x,
        message: S,
        onClose: () => M(!1),
        type: R
      }
    )
  ] });
}
function Jn({
  label: a,
  name: t,
  value: r,
  onChange: s,
  error: n,
  placeholder: i,
  tooltip: o
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "key-value-row admin-settings-field", children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center" }, children: [
      /* @__PURE__ */ e.jsx("div", { children: a }),
      o && /* @__PURE__ */ e.jsx(Ue, { content: o })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "settings-text-input", children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "text",
          value: r,
          placeholder: i,
          onChange: (c) => s(t, c.target.value)
        }
      ),
      n && /* @__PURE__ */ e.jsx("div", { className: "error-message", children: n })
    ] })
  ] });
}
function It({
  label: a,
  name: t,
  value: r,
  options: s,
  onChange: n,
  error: i,
  tooltip: o
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "key-value-row admin-settings-field", children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center" }, children: [
      /* @__PURE__ */ e.jsx("div", { children: a }),
      o && /* @__PURE__ */ e.jsx(Ue, { content: o })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "settings-dropdown-wrapper", children: [
      /* @__PURE__ */ e.jsx(
        "select",
        {
          className: "custom-select",
          value: r,
          onChange: (c) => n(t, c.target.value),
          children: s.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.value, children: c.label }, c.value))
        }
      ),
      i && /* @__PURE__ */ e.jsx("div", { className: "error-message", children: i })
    ] })
  ] });
}
const Zn = {
  lockboxExpiryMinutes: "",
  statsSyncTime: "",
  memberApproval: "",
  appApproval: "",
  encryptionStatus: "",
  defaultEncryptionPolicy: "",
  encryptionMode: "",
  defaultKeyGenerationPolicy: "",
  defaultKeyValidationPolicy: ""
}, _n = (a, t) => Object.keys(a).some(
  (r) => a[r] !== t[r]
);
function Au() {
  const a = Ce(), { renderLoader: t } = Ve(), [r, s] = E(Zn), [n, i] = E(Zn), [o, c] = E(""), [l, u] = E(""), [m, g] = E(""), [w, y] = E(""), [p, A] = E(""), [f, h] = E({}), [x, M] = E(!0), [S, K] = E(!1), [R, j] = E(!1), [L, I] = E(!1), [G, W] = E(null), {
    snackbarOpen: z,
    snackbarMessage: U,
    snackbarType: X,
    setSnackbarOpen: J,
    showSnackbar: q
  } = vt(), ne = (T) => T === !0 || T === "true" ? "true" : T === !1 || T === "false" ? "false" : T != null ? String(T) : "";
  he(() => {
    const T = async () => {
      const N = a.id;
      try {
        M(!0);
        const V = se(), le = await (V == null ? void 0 : V.getFromStorage(
          N,
          P.ORG_NAME
        ));
        if (!le) {
          console.error("Org name not found"), M(!1);
          return;
        }
        const oe = await Be(V, N), fe = await V.generateHMacHash(
          oe,
          "lms" + le
        ), de = await V.getFromStorage(
          N,
          P.MEMBER_STATUS
        );
        I(de === ge.SECURITY_ADMIN);
        const Ne = await Ea.fetchOrgSettings(N, fe), je = await Xs(
          N,
          Ne
        );
        W(je);
        const Le = je.minimumApprovalCount || "";
        c(Le), u(Le);
        const Ye = {
          lockboxExpiryMinutes: je.lockboxExpiry || "",
          statsSyncTime: je.statsSyncTime || "",
          memberApproval: kr(
            je.memberApproval
          ),
          appApproval: kr(je.appApproval),
          encryptionStatus: ne(
            je.encryptionStatus
          ),
          defaultEncryptionPolicy: je.encryptionPolicy || "",
          encryptionMode: je.encryptionMode || "",
          defaultKeyGenerationPolicy: je.keyGenerationPolicy || "",
          defaultKeyValidationPolicy: je.keyValidationPolicy || ""
        };
        s(Ye), i(Ye);
      } catch (V) {
        console.error("Failed to fetch org settings:", V), q(
          At(V, N) ? "Your session has ended. Please sign in again." : "Could not load org settings. Please try again.",
          "error"
        );
      } finally {
        M(!1);
      }
    };
    return Fa(a.id, {
      onNotification: (N, V) => {
        q(N, V ?? "error");
      }
    }), T(), () => Ga(a.id);
  }, []);
  const ee = _n(r, n);
  he(() => {
    if (!ee) return;
    const T = (N) => {
      N.preventDefault(), N.returnValue = "";
    };
    return window.addEventListener("beforeunload", T), () => window.removeEventListener("beforeunload", T);
  }, [ee]);
  const ie = (T, N) => {
    s((V) => ({ ...V, [T]: N }));
  }, D = () => {
    const T = {};
    return ["lockboxExpiryMinutes", "statsSyncTime"].forEach((V) => {
      const le = parseInt(r[V], 10);
      (isNaN(le) || le < 0 || le > 1e3) && (T[V] = "Value must be between 0 and 1000");
    }), h(T), Object.keys(T).length === 0;
  }, d = (T) => {
    g(""), y(""), A("");
    const N = /^[0-9]*$/, V = G != null && G.securityAdminCount ? parseInt(G.securityAdminCount, 10) : 0;
    if (T !== "") {
      if (isNaN(Number(T)) || !N.test(T))
        return g("Please enter a numeric value"), !1;
      if (Number(T) < 1)
        return g(
          "Please enter a value greater than or equal to 1"
        ), !1;
      if (V > 0 && Number(T) > V)
        return g(
          `Please enter a value less than or equal to the number of Security Admins (i.e. ${V})`
        ), !1;
      if (Number(T) === 1 && V !== 1 && V > 0)
        return y(
          "Any Security Admin will be able to complete a transaction without consent from anyone else"
        ), !0;
      if (Number(T) === V && V !== 1 && V > 0)
        return y(
          "All the Security Admins will be required to approve any future transaction"
        ), !0;
    }
    return !(T === "" || Number(T) < 1 || V > 0 && Number(T) > V);
  }, v = () => d(o), b = (T) => {
    c(T), d(T);
  }, C = () => {
    if (!o || o === "")
      return !1;
    const T = Number(o), N = G != null && G.securityAdminCount ? parseInt(G.securityAdminCount, 10) : 0;
    return !(isNaN(T) || T < 1 || N > 0 && T > N || o === l);
  }, _ = async () => {
    if (v())
      try {
        j(!0);
        const T = a.id, N = ce(), V = se();
        if (!V || !T || !N) {
          console.error(
            "Missing required data for saving minimum approval count"
          );
          return;
        }
        const le = await V.getFromStorage(
          T,
          P.ORG_NAME
        );
        if (!le)
          throw new Error("Org name not found");
        const oe = await Be(V, T), fe = await V.generateAesKey(), de = await _e(
          T,
          le,
          V
        ), Ne = await V.getFromStorage(
          T,
          P.MEMBER_PRIVATE_KEY
        );
        if (!Ne)
          throw new Error("Member private key not found");
        const je = await rt(
          T,
          N,
          Ne,
          null,
          fe,
          V
        ), Le = await Oe.getAdminPrivateKey(T), Ye = await Re(T), He = await V.generateHMacHash(
          oe,
          "lms" + le
        ), jt = await V.aeadEncryptWithAssociatedData(
          Z.IN_PROGRESS,
          "lms" + le,
          He
        ), Nt = await V.aeadEncryptWithAssociatedData(
          be.EDIT_MINIMUM_APPROVAL_COUNT,
          "lms" + le,
          He
        ), Qe = await Ae.getMinimumApprovalCount(T), Fe = await V.aeadDecryptWithAssociatedData(
          Qe.minimumApprovalCount,
          le,
          oe
        );
        if (!Fe)
          throw new Error("Failed to decrypt current minimum approval count");
        const Te = await V.getFromStorage(
          T,
          P.ADMIN_PUBLIC_KEY
        );
        if (!Te)
          throw new Error("Admin public key not found");
        const ct = await V.encryptAsymmetric(
          Fe,
          Te,
          le,
          await we(T)
        ), Bt = await V.encryptAsymmetric(
          o,
          Te,
          le,
          await we(T)
        ), Ze = await wt(
          T,
          fe,
          de,
          Le,
          Ne,
          le,
          V
        ), Qt = await V.getFromStorage(
          T,
          P.MEMBER_APP_ID
        ), { transactionId: Et } = await Ae.initiateTransaction(T), Vt = await V.getFromStorage(
          T,
          P.ORG_MEMBER_ID
        );
        let mt = await V.signData(
          Et,
          Ye,
          V.context.getTransactionIdContext(Et, Z.IN_PROGRESS, be.EDIT_MINIMUM_APPROVAL_COUNT, le, Vt),
          await ye(T)
        );
        mt = await V.appendSignatureAndMetadata(
          Et,
          mt,
          V.signingPublicKeyTags.ADMIN_SIGNING_PUBLIC_KEY_TAG,
          V.context.getTransactionIdContext(Et, Z.IN_PROGRESS, be.EDIT_MINIMUM_APPROVAL_COUNT, le, Vt)
        );
        const ur = {
          transactionEncryptionKeyRequestList: Ze,
          backdoorPrivateKeyPart: je.backdoorPrivateKeyPart || "",
          backdoorSigningPrivateKeyPart: je.backdoorSigningPrivateKeyPart || "",
          authPasscodeHash: "",
          minimumApprovalCount: ct.encryptedText,
          minimumApprovalCount_kek: ct.keyEncryptionKey,
          newMinimumApprovalCount: Bt.encryptedText,
          newMinimumApprovalCount_kek: Bt.keyEncryptionKey,
          lmsTransactionKey: He,
          transactionStatus: jt,
          transactionLabel: Nt,
          transactionId: Et,
          signedTransactionId: mt
        }, Lt = await Ae.initiateEditMinimumApprovalCount(
          T,
          ur
        );
        await td(
          T,
          Lt,
          Ne,
          le,
          Le,
          N,
          V,
          mt
        ), u(o), q(
          "Transaction to change minimum approval count is initiated.",
          "success"
        );
      } catch (T) {
        console.error("Failed to save minimum approval count:", T), q(
          "Failed to save minimum approval count. Please try again.",
          "error"
        );
      } finally {
        j(!1);
      }
  }, Q = async () => {
    if (D() && _n(r, n))
      try {
        K(!0);
        const T = a.id, N = se();
        if (!N || !T) {
          console.error("Missing required data for saving settings");
          return;
        }
        const V = await N.getFromStorage(
          T,
          P.ORG_NAME
        );
        if (!V)
          throw new Error("Org name not found");
        const le = await Be(N, T), oe = {
          appApproval: r.appApproval,
          encryptionMode: r.encryptionMode,
          encryptionPolicy: r.defaultEncryptionPolicy,
          encryptionStatus: r.encryptionStatus,
          keyGenerationPolicy: r.defaultKeyGenerationPolicy,
          keyValidationPolicy: r.defaultKeyValidationPolicy,
          lockboxExpiry: r.lockboxExpiryMinutes,
          minimumApprovalCount: o,
          statsSyncTime: r.statsSyncTime,
          memberApproval: r.memberApproval
        }, fe = (He) => N.aeadEncryptWithAssociatedData(He, V, le), de = {};
        r.memberApproval !== n.memberApproval && (de.memberApproval = oe.memberApproval), r.appApproval !== n.appApproval && (de.appApproval = oe.appApproval), r.lockboxExpiryMinutes !== n.lockboxExpiryMinutes && (de.lockboxExpiry = await fe(oe.lockboxExpiry)), r.statsSyncTime !== n.statsSyncTime && (de.statsSyncTime = await fe(oe.statsSyncTime)), r.encryptionStatus !== n.encryptionStatus && (de.encryptionStatus = await fe(
          oe.encryptionStatus
        )), r.defaultEncryptionPolicy !== n.defaultEncryptionPolicy && (de.encryptionPolicy = await fe(
          oe.encryptionPolicy
        )), r.encryptionMode !== n.encryptionMode && (de.encryptionMode = await fe(
          oe.encryptionMode
        )), r.defaultKeyGenerationPolicy !== n.defaultKeyGenerationPolicy && (de.keyGenerationPolicy = await fe(
          oe.keyGenerationPolicy
        )), r.defaultKeyValidationPolicy !== n.defaultKeyValidationPolicy && (de.keyValidationPolicy = oe.keyValidationPolicy);
        const Ne = await Js(
          N,
          T,
          V,
          G == null ? void 0 : G.orgSettingsLastUpdatedAt
        ), je = _s(
          Ne,
          Object.keys(de)
        );
        await Oe.getAdminPrivateKey(T);
        const Le = await Re(T), { signedSettings: Ye } = await N.signOrgSettingsFromLastUpdatedAt(
          je,
          Le,
          T,
          V,
          {
            keyValidationPolicy: oe.keyValidationPolicy,
            memberApproval: oe.memberApproval,
            appApproval: oe.appApproval
          }
        );
        if (await Ea.updateOrgSettings(T, {
          orgName: V,
          signedSettings: Ye,
          settingLastUpdatedAt: Zs(
            N,
            je
          ),
          ...de
        }), await N.saveInStorage(
          T,
          N.getSettingLastUpdatedAtStorageKey(V),
          je
        ), "encryptionMode" in de && await N.saveInStorage(
          T,
          P.DEFAULT_ENCRYPTION_MODE,
          oe.encryptionMode
        ), "encryptionPolicy" in de && await N.saveInStorage(
          T,
          P.DEFAULT_ENCRYPTION_POLICY,
          oe.encryptionPolicy
        ), "keyGenerationPolicy" in de && await N.saveInStorage(
          T,
          P.DEFAULT_KEY_GENERATION_POLICY,
          oe.keyGenerationPolicy
        ), "encryptionStatus" in de && await N.saveInStorage(
          T,
          P.IS_ENCRYPTION_ENABLED,
          oe.encryptionStatus
        ), "keyValidationPolicy" in de && await N.saveInStorage(
          T,
          P.KEY_VALIDATION_POLICY,
          oe.keyValidationPolicy
        ), "statsSyncTime" in de) {
          await N.saveInStorage(
            T,
            P.STATS_SYNC_TIME_DURATION,
            oe.statsSyncTime
          );
          const He = Number(oe.statsSyncTime);
          Number.isFinite(He) && await N.saveInStorage(
            T,
            P.STATS_SYNC_EXPIRY_TIME,
            Date.now() + He * 60 * 1e3
          );
        }
        W(
          (He) => He && {
            ...He,
            ...oe,
            signedSettings: Ye,
            orgSettingsLastUpdatedAt: je
          }
        ), i({ ...r }), Ls(), q("Settings saved successfully!", "success");
      } catch (T) {
        console.error("Failed to save org settings:", T), q("Failed to save settings. Please try again.", "error");
      } finally {
        K(!1);
      }
  };
  if (x)
    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(
        ot,
        {
          heading: "Org Settings",
          subtitle: "Configure org-wide settings and policies"
        }
      ),
      /* @__PURE__ */ e.jsx("div", { className: "settings-container", children: t(x, "Loading org settings...") })
    ] });
  const O = () => kn(), F = () => kn(), Y = () => G != null && G.encryptionStatusValues && G.encryptionStatusValues.length > 0 ? G.encryptionStatusValues.map((T) => {
    const N = ne(T);
    let V = N;
    return N === "true" ? V = "Enabled" : N === "false" && (V = "Disabled"), {
      label: V,
      value: N
    };
  }) : [], $ = () => G != null && G.encryptionPolicyValues && G.encryptionPolicyValues.length > 0 ? G.encryptionPolicyValues.map((T) => ({
    label: T,
    value: T
  })) : [], te = () => G != null && G.encryptionModeValues && G.encryptionModeValues.length > 0 ? G.encryptionModeValues.map((T) => ({
    label: T,
    value: T
  })) : [], ae = () => G != null && G.keyGenerationPolicyValues && G.keyGenerationPolicyValues.length > 0 ? G.keyGenerationPolicyValues.map((T) => ({
    label: T,
    value: T
  })) : [], pe = () => G != null && G.keyValidationPolicyValues && G.keyValidationPolicyValues.length > 0 ? G.keyValidationPolicyValues.map((T) => ({
    label: T,
    value: T
  })) : [], ve = () => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("hr", { style: { margin: "0px 0px 3px 0px", border: "1px solid #e0e0e0" } }),
    /* @__PURE__ */ e.jsx("br", {})
  ] });
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Org Settings",
        subtitle: "Configure org-wide settings and policies"
      }
    ),
    L && /* @__PURE__ */ e.jsx("div", { className: "minimum-approval-container", children: /* @__PURE__ */ e.jsxs("div", { className: "minimum-approval-form", children: [
      /* @__PURE__ */ e.jsx("div", { className: "minimum-approval-label-wrapper", children: /* @__PURE__ */ e.jsxs("div", { className: "label", children: [
        "Minimum Approval Count",
        /* @__PURE__ */ e.jsx(
          Ue,
          {
            content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "The minimum number of Security Admins whose approval is required to complete a transaction. You can change the value for all future transactions" })
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "minimum-approval-input-wrapper", children: [
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "text",
            value: o,
            placeholder: "",
            onChange: (T) => b(T.target.value),
            onKeyUp: (T) => b(T.currentTarget.value),
            className: "minimum-approval-input"
          }
        ),
        G != null && G.onGoingSecurityAdminTransaction && G.onGoingSecurityAdminTransaction.trim() !== "" ? /* @__PURE__ */ e.jsx(
          Ue,
          {
            content: /* @__PURE__ */ e.jsx(e.Fragment, { children: "You cannot edit the minimum approval count for the transactions if another approval transaction is in progress" }),
            children: /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "btn save minimum-approval-save-btn",
                onClick: _,
                disabled: !0,
                loading: R,
                loadingText: "Saving...",
                children: "Save"
              }
            )
          }
        ) : /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn save minimum-approval-save-btn",
            onClick: _,
            disabled: !C(),
            loading: R,
            loadingText: "Saving...",
            children: "Save"
          }
        ),
        m && /* @__PURE__ */ e.jsx("div", { className: "error-message minimum-approval-error-message", children: m }),
        w && /* @__PURE__ */ e.jsxs("div", { className: "warning-message minimum-approval-warning-message", children: [
          /* @__PURE__ */ e.jsx("span", { style: { marginRight: "5px" }, children: "⚠" }),
          w
        ] }),
        p && /* @__PURE__ */ e.jsx("div", { className: "success-message minimum-approval-success-message", children: p })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "settings-container", children: [
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "Member Approval",
          name: "memberApproval",
          value: r.memberApproval,
          onChange: ie,
          options: O(),
          tooltip: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Explicit-Approve:" }),
            " Every newly registered member requires explicit approval by an admin before becoming active.",
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("strong", { children: "Auto-Approve:" }),
            " A new member is automatically approved while registering for a Bayun-enabled application, thus becoming immediately active"
          ] })
        }
      ),
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "App Approval",
          name: "appApproval",
          value: r.appApproval,
          onChange: ie,
          options: F(),
          tooltip: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Explicit-Approve:" }),
            " Every newly created application requires explicit approval by an admin before becoming active.",
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("strong", { children: "Auto-Approve:" }),
            " A new application is automatically approved when created, thus becoming immediately active"
          ] })
        }
      ),
      ve(),
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "Default Key Validation Policy",
          name: "defaultKeyValidationPolicy",
          value: r.defaultKeyValidationPolicy,
          onChange: ie,
          options: pe(),
          tooltip: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "AutoApproval:" }),
            " User data can be shared with any other member that has been on-boarded via automatic approval, even if the member is not yet approved by an organization's admin.",
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("strong", { children: "OrgAdminApproval:" }),
            " User data can only be shared with other members that have been explicitly approved by an organization's admin during on-boarding. So a new member's public key will not be trusted before the member is approved by the organization's admin."
          ] })
        }
      ),
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "Default Encryption Policy",
          name: "defaultEncryptionPolicy",
          value: r.defaultEncryptionPolicy,
          onChange: ie,
          options: $(),
          tooltip: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            'Encryption policy determines the encryption key that is used for encrypting user data. For example, data encrypted with encryption policy of "Org" is accessible to all members of that org, while data encrypted with encryption policy of "Member" is accessible only to that particular user.',
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("br", {}),
            "This default encryption policy is used for encrypting all application data that does not have an explicit policy attached to it (as provided by the application developer)."
          ] })
        }
      ),
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "Default Key Generation Policy",
          name: "defaultKeyGenerationPolicy",
          value: r.defaultKeyGenerationPolicy,
          onChange: ie,
          options: ae(),
          tooltip: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Static:" }),
            " Encryption of every data object is done with same key, that is derived from the Base Key. The Base Key is determined by the Policy tied to the object being locked (e.g. OrgKey, MemberKey, GroupKey).",
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("strong", { children: "Envelope:" }),
            " Every data object is encrypted with its own unique key that is randomly generated. The random key itself is kept encrypted with a key derived from the Base Key.",
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("br", {}),
            /* @__PURE__ */ e.jsx("strong", { children: "Chain:" }),
            " Every data object is encrypted with its own unique key, that is derived from the Base Key using a multi-dimensional chaining mechanism."
          ] })
        }
      ),
      ve(),
      /* @__PURE__ */ e.jsx(
        Jn,
        {
          label: "Lockbox Expiry (In Minutes)",
          name: "lockboxExpiryMinutes",
          value: r.lockboxExpiryMinutes,
          onChange: ie,
          error: f.lockboxExpiryMinutes,
          placeholder: "",
          tooltip: /* @__PURE__ */ e.jsx(e.Fragment, { children: "Maximum time period for which a lockbox containing encryption keys is leased to an application to allow temporary dis-connected operation." })
        }
      ),
      /* @__PURE__ */ e.jsx(
        Jn,
        {
          label: "Stats Sync Time (In Minutes)",
          name: "statsSyncTime",
          value: r.statsSyncTime,
          onChange: ie,
          error: f.statsSyncTime,
          placeholder: "",
          tooltip: /* @__PURE__ */ e.jsx(e.Fragment, { children: "How often statistics are collected from the applications for visibility." })
        }
      ),
      ve(),
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "Encryption Status",
          name: "encryptionStatus",
          value: r.encryptionStatus,
          onChange: ie,
          options: Y(),
          tooltip: /* @__PURE__ */ e.jsx(e.Fragment, { children: "Application data is encrypted only when Encryption Status is On. While Encryption Status is Off, no encryption is done by the application, irrespective of encryption policy specified (by the application developer, or default policy provided by the admin)." })
        }
      ),
      /* @__PURE__ */ e.jsx(
        It,
        {
          label: "Encryption Mode",
          name: "encryptionMode",
          value: r.encryptionMode,
          onChange: ie,
          options: te(),
          tooltip: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "AES-256-GCM:" }),
            " This mode provides Authenticated-Encryption with Associated-Data."
          ] })
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `button-wrapper${ee ? " has-unsaved-changes" : ""}`,
          children: [
            ee && /* @__PURE__ */ e.jsxs("span", { className: "unsaved-changes-indicator", role: "status", children: [
              /* @__PURE__ */ e.jsx("span", { className: "unsaved-changes-dot", "aria-hidden": "true" }),
              "You have unsaved changes. Click Save to apply them."
            ] }),
            /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "btn save",
                onClick: Q,
                disabled: !ee,
                loading: S,
                loadingText: "Saving...",
                children: "Save"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(
      tt,
      {
        open: z,
        message: U,
        onClose: () => J(!1),
        type: X
      }
    )
  ] });
}
class dt {
  /**
   * Fetch two-factor authentication data
   */
  static async fetchTwoFAData(t) {
    const r = ce();
    if (!r)
      throw new Error("Missing baseURL cookie (Admin session not initialized)");
    try {
      const n = (await ue(t).get(
        r + "lms/admin/twofa/twoFAData"
      )).data;
      return {
        ...n,
        securityQuestions: n.securityQuestions ?? [],
        answerAuthSalt: n.answerAuthSalt ?? [],
        userAuthSalt: n.userAuthSalt ?? "",
        email: n.email ?? "",
        isPassphraseActive: n.isPassphraseActive ?? "false"
      };
    } catch (s) {
      throw s;
    }
  }
  /**
   * Validate security questions answers
   */
  static async validateSecurityQuestions(t, r) {
    try {
      return await ue(t).post(
        ce() + "lms/admin/twofa/validateSecurityQuestions",
        r
      );
    } catch (s) {
      throw s;
    }
  }
  /**
   * Set security questions
   */
  static async setSecurityQuestions(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/twofa/setSecurityQuestions",
        r
      )).data;
    } catch (s) {
      throw s;
    }
  }
  /**
   * Validate passphrase
   */
  static async validatePassphrase(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/twofa/validatePassphrase",
        r
      )).data;
    } catch (s) {
      throw s;
    }
  }
  /**
   * Set (create/update) passphrase
   */
  static async setPassphrase(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/twofa/setPassphrase",
        r
      )).data;
    } catch (s) {
      throw s;
    }
  }
  /**
   * Delete passphrase
   */
  static async deletePassphrase(t, r) {
    try {
      return (await ue(t).post(
        ce() + "lms/admin/deletePassphrase",
        r
      )).data;
    } catch (s) {
      throw s;
    }
  }
  /**
   * Fetch encrypted user recovery key and KEK metadata.
   */
  static async fetchUserRecoveryKeyData(t) {
    try {
      return (await ue(
        t
      ).get(
        ce() + "lms/admin/userRecoveryKeyData"
      )).data;
    } catch (r) {
      throw r;
    }
  }
  /**
   * Revoke user recovery key.
   */
  static async revokeRecoveryKey(t) {
    try {
      await ue(t).post(ce() + "lms/revokeRecoveryKey");
    } catch (r) {
      throw r;
    }
  }
}
function wu(a, t) {
  var r, s, n, i, o, c;
  if (Me.isAxiosError(a)) {
    const l = (r = a.response) == null ? void 0 : r.data;
    if (typeof l == "string" && l.trim())
      return l.trim();
    if (l && typeof l == "object") {
      if ((s = l.errorMessage) != null && s.trim())
        return l.errorMessage.trim();
      if ((n = l.message) != null && n.trim())
        return l.message.trim();
      if ((i = l.errorType) != null && i.trim())
        return l.errorType.trim();
    }
    const u = (o = a.response) == null ? void 0 : o.status;
    if (u === 403 || u === 401)
      return t;
    if (u)
      return `Request failed (${u})`;
    if ((c = a.message) != null && c.trim())
      return a.message.trim();
  }
  return a instanceof Error && a.message.trim() ? a.message.trim() : t;
}
function vu(a) {
  return a.trim().toLowerCase();
}
async function vi({
  internal: a,
  sessionId: t,
  answers: r,
  minAnswersRequired: s = 3,
  insufficientAnswersMessage: n = "Please answer at least 3 security questions.",
  invalidAnswersMessage: i = "Invalid security question answers. Please try again."
}) {
  const o = r.filter((p) => p.answer.trim()).map((p) => ({
    ...p,
    answer: vu(p.answer)
  }));
  if (o.length < s)
    throw new Error(n);
  let c = null;
  typeof a.getUserValidationSecretFromStorage == "function" && (c = await a.getUserValidationSecretFromStorage(
    t,
    o
  ));
  let l;
  const u = {};
  if (c)
    u.userValidationSecret = c;
  else if (typeof a.getAuthAnswerHashes == "function")
    l = await a.getAuthAnswerHashes(t, o), u.answerHashes = l;
  else
    throw new Error(i);
  let m;
  try {
    m = await dt.validateSecurityQuestions(t, u);
  } catch (p) {
    throw new Error(wu(p, i));
  }
  const g = await a.getFromStorage(
    t,
    P.USER_PRIVATE_KEY
  );
  if ((g ?? "").trim())
    return typeof a.persistValidateSecurityQuestionsResponse == "function" && await a.persistValidateSecurityQuestionsResponse(
      t,
      m
    ), {
      userValidationSecret: c ?? void 0,
      answerHashes: l,
      providedAnswers: o
    };
  const w = await a.decryptAndGetUserPrivateKey(
    t,
    o,
    m
  ), y = (p) => (p ?? "").replace(/\r/g, "").trim();
  if (y(w) !== y(g))
    throw new Error(i);
  return {
    userValidationSecret: c ?? void 0,
    answerHashes: l,
    providedAnswers: o
  };
}
function er({
  value: a,
  onChange: t,
  className: r = "answer-input",
  visibilityLabel: s = "answer",
  disabled: n = !1,
  ...i
}) {
  const [o, c] = E(!1);
  return /* @__PURE__ */ e.jsxs("div", { className: "secret-answer-input-wrap", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        ...i,
        type: o ? "text" : "password",
        className: r,
        value: a,
        onChange: (l) => t(l.target.value),
        disabled: n,
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "off",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        className: `secret-answer-visibility-toggle${o ? " is-visible" : ""}`,
        onClick: () => c((l) => !l),
        onMouseDown: (l) => l.preventDefault(),
        "aria-label": o ? `Hide ${s}` : `Show ${s}`,
        "aria-pressed": o,
        disabled: n,
        children: [
          /* @__PURE__ */ e.jsx("span", { className: "icon-eye-closed", "aria-hidden": "true", children: /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", children: [
            /* @__PURE__ */ e.jsx("path", { d: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" }),
            /* @__PURE__ */ e.jsx("circle", { cx: "12", cy: "12", r: "3" })
          ] }) }),
          /* @__PURE__ */ e.jsx("span", { className: "icon-eye-open", "aria-hidden": "true", children: /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 24 24", children: [
            /* @__PURE__ */ e.jsx("path", { d: "M3 3l18 18" }),
            /* @__PURE__ */ e.jsx("path", { d: "M10.6 10.7a3 3 0 0 0 4.2 4.2" }),
            /* @__PURE__ */ e.jsx("path", { d: "M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16.2 16.2 0 0 1-4.2 4.7" }),
            /* @__PURE__ */ e.jsx("path", { d: "M6.4 6.4C3.8 8.2 2 12 2 12s3.5 6 10 6c1.7 0 3.2-.4 4.5-1" })
          ] }) })
        ]
      }
    )
  ] });
}
function Ei({
  securityQuestions: a,
  answers: t,
  onAnswerChange: r,
  disabled: s = !1,
  title: n = "Validate Security Questions",
  description: i = "Answer at least 3 security questions"
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "form-section", children: [
    n ? /* @__PURE__ */ e.jsx("h3", { children: n }) : null,
    /* @__PURE__ */ e.jsx("p", { className: "form-description", children: i }),
    /* @__PURE__ */ e.jsx("div", { className: "question-group", children: a.map((o, c) => {
      var l;
      return /* @__PURE__ */ e.jsxs("div", { className: "security-question-item", children: [
        /* @__PURE__ */ e.jsxs("label", { className: "question-text", htmlFor: `security-answer-${o.questionId}`, children: [
          "Question ",
          c + 1,
          ": ",
          o.questionText
        ] }),
        /* @__PURE__ */ e.jsx(
          er,
          {
            id: `security-answer-${o.questionId}`,
            placeholder: "Enter your answer",
            value: ((l = t.find((u) => u.questionId === o.questionId)) == null ? void 0 : l.answer) || "",
            onChange: (u) => r(o.questionId, u),
            disabled: s,
            visibilityLabel: `answer ${c + 1}`
          }
        )
      ] }, o.questionId);
    }) })
  ] });
}
function xi({
  isOpen: a,
  onClose: t,
  onDeleted: r,
  title: s,
  subtitle: n,
  loaderMessage: i,
  successMessage: o,
  inactiveMessage: c,
  confirmMessage: l,
  warningMessage: u,
  deleteAction: m,
  isActionEnabled: g = () => !0
}) {
  const w = Ce(), { renderLoader: y } = Ve(), [p, A] = E(!1), [f, h] = E(null), [x, M] = E(null), [S, K] = E(null), [R, j] = E(!1), [L, I] = E(!1), [G, W] = E(!1), [z, U] = E(3), [X, J] = E(null), [q, ne] = E([]), [ee, ie] = E(
    []
  ), D = ke(null);
  Ur(a), he(() => {
    a ? v() : d();
  }, [a]);
  const d = () => {
    A(!1), h(null), M(null), K(null), j(!1), I(!1), W(!1), ne([]), ie([]);
  }, v = async () => {
    var Q;
    A(!0), h(null), M(null), K(null);
    try {
      const O = se(), F = w.id, Y = await dt.fetchTwoFAData(F);
      U(Y.minimumCorrectQuestions), await (O == null ? void 0 : O.saveInStorage(
        F,
        P.USER_AUTH_SALT,
        Y.userAuthSalt
      )), await (O == null ? void 0 : O.saveInStorage(
        F,
        P.IS_PASSPHRASE_ACTIVE,
        Y.isPassphraseActive
      )), await (O == null ? void 0 : O.saveInStorage(
        F,
        P.ANSWER_AUTH_SALT,
        JSON.stringify(Y.answerAuthSalt)
      )), Y.minimumCorrectQuestions != null && await (O == null ? void 0 : O.saveInStorage(
        F,
        P.MINIMUM_CORRECT_QUESTIONS,
        String(Y.minimumCorrectQuestions)
      )), (Q = Y.validationSecretDataRequest) != null && Q.length && await (O == null ? void 0 : O.saveInStorage(
        F,
        P.VALIDATION_SECRET_DATA_REQUEST,
        JSON.stringify(Y.validationSecretDataRequest)
      ));
      const $ = g(Y);
      if (j($), !$) {
        M(c);
        return;
      }
      const te = Y.securityQuestions || [];
      ne(te), ie(
        te.map((ae) => ({
          questionId: ae.questionId,
          answer: ""
        }))
      ), te.length === 0 && M("No security questions available for verification.");
    } catch (O) {
      h("Failed to load security settings. Please try again."), console.error("DeleteProtectedActionPopup init error:", O);
    } finally {
      A(!1), D.current && D.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, b = async () => {
    var Q, O, F, Y, $, te;
    try {
      if (h(null), K(null), M(null), !R) {
        M(c);
        return;
      }
      const ae = se(), pe = w.id;
      if (!ae || !pe) {
        h("Session is unavailable. Please sign in again.");
        return;
      }
      W(!0);
      const { userValidationSecret: ve } = await vi({
        internal: ae,
        sessionId: pe,
        answers: ee,
        minAnswersRequired: z,
        insufficientAnswersMessage: `Please answer at least ${z} security questions.`,
        invalidAnswersMessage: "Invalid security question answers. Please try again."
      });
      J(ve || ""), I(!0), K("Security questions validated. Please confirm deletion below.");
    } catch (ae) {
      console.error("Error validating security questions:", ae);
      const pe = ((O = (Q = ae == null ? void 0 : ae.response) == null ? void 0 : Q.data) == null ? void 0 : O.errorMessage) || ((Y = (F = ae == null ? void 0 : ae.response) == null ? void 0 : F.data) == null ? void 0 : Y.message), T = ((te = ($ = ae == null ? void 0 : ae.response) == null ? void 0 : $.data) == null ? void 0 : te.errorType) === "ACCESS_DENIED" && pe ? pe : pe || (ae instanceof Error ? ae.message : "Failed to validate security questions. Please try again.");
      h(T);
    } finally {
      W(!1), D.current && D.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, C = (Q, O) => {
    ie(
      (F) => F.map(
        (Y) => Y.questionId === Q ? { ...Y, answer: O } : Y
      )
    );
  }, _ = async () => {
    try {
      if (h(null), K(null), !L) {
        h("Please validate your security questions before deleting.");
        return;
      }
      A(!0), await m(X), K(o), ie((Q) => Q.map((O) => ({ ...O, answer: "" }))), r && r();
    } catch (Q) {
      console.error("Error deleting protected action:", Q), h(
        Q instanceof Error ? Q.message : "Failed to complete delete action. Please try again."
      );
    } finally {
      A(!1), D.current && D.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return a ? /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", children: /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "add-participant-popup-content security-settings-modal",
      ref: D,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "popup-header", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h2", { children: s }),
            /* @__PURE__ */ e.jsx("p", { className: "popup-subtitle", children: n })
          ] }),
          /* @__PURE__ */ e.jsx("button", { className: "btn close", onClick: t, children: "×" })
        ] }),
        u && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
          /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
          u
        ] }),
        y(p, i),
        f && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
          /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
          f
        ] }),
        S && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-success", children: [
          /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "✓" }),
          S
        ] }),
        x && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-info", children: [
          /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "ℹ" }),
          x
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "passphrase-form", children: [
          R && /* @__PURE__ */ e.jsx(
            Ei,
            {
              securityQuestions: q,
              answers: ee,
              onAnswerChange: C,
              disabled: p || G || L,
              title: "Security Questions Verification",
              description: `Answer at least ${z} security questions`
            }
          ),
          L && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-info", children: [
            /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "ℹ" }),
            l
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "popup-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                className: "btn secondary",
                onClick: t,
                disabled: p || G,
                children: "Close"
              }
            ),
            R && !L && /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "btn primary",
                onClick: b,
                disabled: q.length === 0,
                loading: G,
                loadingText: "Validating...",
                children: "Validate"
              }
            ),
            R && L && /* @__PURE__ */ e.jsx(
              Se,
              {
                className: "btn danger",
                onClick: _,
                loading: p,
                loadingText: "Deleting...",
                children: "Confirm Delete"
              }
            )
          ] })
        ] })
      ]
    }
  ) }) : null;
}
function Eu({
  isOpen: a,
  onClose: t,
  onDeleted: r
}) {
  const s = Ce(), n = async (i) => {
    await dt.deletePassphrase(s.id, {
      origin: window.location.origin,
      userValidationSecret: i
    });
  };
  return /* @__PURE__ */ e.jsx(
    xi,
    {
      isOpen: a,
      onClose: t,
      onDeleted: r,
      title: "Delete Passphrase",
      subtitle: "Validate with security questions before deleting your passphrase.",
      loaderMessage: "Checking passphrase status...",
      successMessage: "Passphrase deleted successfully.",
      inactiveMessage: "No active passphrase found to delete.",
      confirmMessage: "Are you sure you want to delete your passphrase? This action cannot be undone.",
      deleteAction: n,
      isActionEnabled: (i) => i.isPassphraseActive === "true"
    }
  );
}
function xu({
  isOpen: a,
  onClose: t
}) {
  const r = Ce(), { renderLoader: s } = Ve();
  Ur(a);
  const [n, i] = E(null), [o, c] = E(!1), [l, u] = E(null), [m, g] = E([]), [w, y] = E(!1), [p, A] = E(!1), [f, h] = E(!1), [x, M] = E(null), [S, K] = E(
    []
  ), [R, j] = E(5), [L, I] = E(3), G = se(), W = r.id, z = ke(null), U = (Q) => Math.min(10, Math.max(3, Q)), X = (Q) => Math.ceil(Q / 2), J = (Q, O) => Math.min(O, Math.max(X(O), Q)), q = () => J(
    Number((n == null ? void 0 : n.minimumCorrectQuestions) ?? 3),
    U((n == null ? void 0 : n.securityQuestions.length) || 5)
  );
  he(() => {
    a && ne();
  }, [a]);
  const ne = async () => {
    var Q;
    c(!0), u(null);
    try {
      const O = await dt.fetchTwoFAData(W);
      await G.saveInStorage(
        W,
        P.USER_AUTH_SALT,
        O.userAuthSalt
      ), await G.saveInStorage(
        W,
        P.IS_PASSPHRASE_ACTIVE,
        O.isPassphraseActive
      ), await G.saveInStorage(
        W,
        P.EMAIL_ADDRESS,
        O.email
      ), await G.saveInStorage(
        W,
        P.ANSWER_AUTH_SALT,
        JSON.stringify(O.answerAuthSalt)
      ), await G.saveInStorage(
        W,
        P.SECURITY_QUESTIONS,
        JSON.stringify(O.securityQuestions)
      ), O.minimumCorrectQuestions != null && await G.saveInStorage(
        W,
        P.MINIMUM_CORRECT_QUESTIONS,
        String(O.minimumCorrectQuestions)
      ), (Q = O.validationSecretDataRequest) != null && Q.length && await G.saveInStorage(
        W,
        P.VALIDATION_SECRET_DATA_REQUEST,
        JSON.stringify(O.validationSecretDataRequest)
      ), i(O);
      const F = O.securityQuestions.map((ae) => ({
        questionId: ae.questionId,
        answer: ""
      }));
      g(F);
      const Y = U(
        O.securityQuestions.length || 5
      ), $ = J(
        Number(O.minimumCorrectQuestions ?? 3),
        Y
      ), te = Array.from(
        { length: Y },
        (ae, pe) => {
          var ve;
          return {
            question: ((ve = O.securityQuestions[pe]) == null ? void 0 : ve.questionText) ?? "",
            answer: ""
          };
        }
      );
      j(Y), I($), K(te);
    } catch (O) {
      u("Failed to fetch security questions data"), console.error("Error fetching twoFA data:", O);
    } finally {
      c(!1);
    }
  }, ee = (Q, O) => {
    g(
      (F) => F.map(
        (Y) => Y.questionId === Q ? { ...Y, answer: O } : Y
      )
    );
  }, ie = async () => {
    A(!0), M(null);
    try {
      await vi({
        internal: G,
        sessionId: W,
        answers: m,
        minAnswersRequired: q(),
        insufficientAnswersMessage: `Please answer at least ${q()} security questions.`,
        invalidAnswersMessage: "Invalid security questions. Please try again."
      }), y(!0), M(null), z.current && z.current.scrollTo({ top: 0, behavior: "smooth" });
    } catch (Q) {
      console.error("Error validating security questions:", Q), M(
        Q instanceof Error ? Q.message : "Failed to validate security questions. Please check your answers and try again."
      );
    } finally {
      A(!1);
    }
  }, D = (Q, O) => {
    K(
      (F) => F.map(
        (Y, $) => $ === Q ? { ...Y, question: O } : Y
      )
    );
  }, d = (Q, O) => {
    K(
      (F) => F.map(
        (Y, $) => $ === Q ? { ...Y, answer: O } : Y
      )
    );
  }, v = (Q) => {
    const O = U(Q), F = J(
      L,
      O
    );
    j(O), I(F), K(
      (Y) => Array.from({ length: O }, ($, te) => {
        var ae, pe;
        return {
          question: ((ae = Y[te]) == null ? void 0 : ae.question) ?? "",
          answer: ((pe = Y[te]) == null ? void 0 : pe.answer) ?? ""
        };
      })
    );
  }, b = (Q) => {
    I(
      J(Q, R)
    );
  }, C = async () => {
    try {
      h(!0), u(null);
      const Q = await G.getFromStorage(
        W,
        P.EMAIL_ADDRESS
      ), O = () => {
        console.error("Failed to prepare set security questions request"), u("Failed to prepare security questions request");
      }, F = U(R), Y = J(
        L,
        F
      ), $ = S.slice(
        0,
        F
      ), te = $.some(
        (Ne) => !Ne.question.trim()
      ), ae = $.some(
        (Ne) => !Ne.answer.trim()
      );
      if (te || ae) {
        u(
          "All questions and answers are mandatory before saving settings"
        );
        return;
      }
      const pe = await G.prepareSetSecurityQuestionsRequest(
        W,
        Q,
        $,
        Y,
        O
      );
      if (!pe)
        return;
      const {
        securityQuestionsDataRequest: ve,
        validationSecretDataRequest: T,
        userValidationSecret: N,
        signedUserPublicKeyWithMetadata: V,
        // The signing identity travels with the questions: the server requires all three, and
        // without them a later sign-in has no way to recover the user signing private key.
        // Omitting them here failed the request with "must not be empty".
        signedUserSigningPublicKeyWithMetadata: le,
        encryptedUserSigningPrivateKey: oe,
        encryptedUserSigningPrivateKeyKek: fe
      } = pe;
      await dt.setSecurityQuestions(W, {
        securityQuestionsDataRequest: ve,
        validationSecretDataRequest: T,
        userValidationSecret: N,
        userPublicKey: V,
        userSigningPublicKey: le,
        encryptedUserSigningPrivateKey: oe,
        encryptedUserSigningPrivateKeyKek: fe,
        totalQuestions: $.length,
        minimumCorrectQuestions: Y
      }) && _();
    } catch (Q) {
      console.error("Error setting security questions:", Q), u(
        Q instanceof Error ? Q.message : "Failed to set security questions. Please try again."
      );
    } finally {
      h(!1);
    }
  }, _ = () => {
    i(null), g([]), K([]), u(null), y(!1), A(!1), h(!1), M(null), j(5), I(3), t();
  };
  return a ? /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "add-participant-popup-content security-settings-modal", ref: z, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "popup-header", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h2", { children: w ? "Edit Security Questions" : "Validate Security Questions" }),
        /* @__PURE__ */ e.jsx("p", { className: "popup-subtitle", children: "Verify existing answers, then update questions and answers." })
      ] }),
      /* @__PURE__ */ e.jsx("button", { className: "btn close", onClick: _, children: "×" })
    ] }),
    s(o, "Loading security questions..."),
    l && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
      /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
      l
    ] }),
    x && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
      /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
      x
    ] }),
    w && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-success", children: [
      /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "✓" }),
      "Security questions validated successfully! You can now edit your questions and answers."
    ] }),
    n && !o && /* @__PURE__ */ e.jsxs("div", { className: "security-questions-form", children: [
      w ? /* @__PURE__ */ e.jsxs("div", { className: "form-section", children: [
        /* @__PURE__ */ e.jsx("h3", { children: "Security Questions" }),
        /* @__PURE__ */ e.jsx("p", { className: "form-description", children: "Configure your security question requirements, then provide all questions and answers." }),
        /* @__PURE__ */ e.jsxs("div", { className: "threshold-controls-row", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "question-group total-questions-control", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "question-label", children: [
              "Total questions: ",
              R
            ] }),
            /* @__PURE__ */ e.jsx(
              "select",
              {
                className: "answer-input",
                value: R,
                onChange: (Q) => v(Number(Q.target.value)),
                children: [3, 4, 5, 6, 7, 8, 9, 10].map((Q) => /* @__PURE__ */ e.jsx("option", { value: Q, children: Q }, Q))
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "question-group minimum-correct-control", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "question-label", children: [
              "Minimum correct answers: ",
              L
            ] }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: X(R),
                max: R,
                value: L,
                onChange: (Q) => b(Number(Q.target.value))
              }
            )
          ] })
        ] }),
        S.slice(0, R).map((Q, O) => /* @__PURE__ */ e.jsxs("div", { className: "question-group", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "question-label", children: [
            "Question ",
            O + 1,
            ":"
          ] }),
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "answer-input",
              placeholder: `Edit question ${O + 1}`,
              value: Q.question,
              onChange: (F) => D(O, F.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx(
            er,
            {
              placeholder: "Enter your answer",
              value: Q.answer,
              onChange: (F) => d(O, F),
              visibilityLabel: `answer ${O + 1}`
            }
          )
        ] }, `setup-question-${O}`))
      ] }) : /* @__PURE__ */ e.jsx(
        Ei,
        {
          securityQuestions: n.securityQuestions,
          answers: m,
          onAnswerChange: ee,
          disabled: p,
          title: "",
          description: `Please answer at least ${Number(
            q()
          )} of the following security questions:`
        }
      ),
      /* @__PURE__ */ e.jsxs("div", { className: "popup-actions", children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn secondary", onClick: _, disabled: p || f, children: "Cancel" }),
        w ? /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn success",
            onClick: C,
            loading: f,
            loadingText: "Saving...",
            children: "Set Security Questions"
          }
        ) : /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn primary",
            onClick: ie,
            loading: p,
            loadingText: "Validating...",
            children: "Validate"
          }
        )
      ] })
    ] })
  ] }) }) : null;
}
function Mu({
  isOpen: a,
  onClose: t
}) {
  const r = Ce(), { renderLoader: s } = Ve();
  Ur(a);
  const [n, i] = E(null), [o, c] = E(!1), [l, u] = E(null), [m, g] = E(""), [w, y] = E(""), [p, A] = E(""), [f, h] = E(!1), [x, M] = E(!1), [S, K] = E(!1), [R, j] = E(null), L = se(), I = r.id, G = ke(null);
  he(() => {
    a && W();
  }, [a]);
  const W = async () => {
    c(!0), u(null);
    try {
      const J = await dt.fetchTwoFAData(I);
      await L.saveInStorage(
        I,
        P.USER_AUTH_SALT,
        J.userAuthSalt
      ), await L.saveInStorage(
        I,
        P.IS_PASSPHRASE_ACTIVE,
        J.isPassphraseActive
      ), await L.saveInStorage(
        I,
        P.EMAIL_ADDRESS,
        J.email
      ), i(J);
    } catch (J) {
      u("Failed to fetch passphrase data"), console.error("Error fetching twoFA data:", J);
    } finally {
      c(!1);
    }
  }, z = async () => {
    var J, q, ne, ee, ie, D;
    if (n) {
      if (n.isPassphraseActive !== "true") {
        h(!0), G.current && G.current.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (!m.trim()) {
        j("Please enter your current passphrase to validate.");
        return;
      }
      M(!0), j(null);
      try {
        const d = n.userAuthSalt;
        if (!d) {
          j("Missing userAuthSalt required for validation.");
          return;
        }
        const v = await L.derivePbkdf2Encoded(
          m,
          d
        );
        if (!v) {
          j("Failed to generate passphrase hash.");
          return;
        }
        await dt.validatePassphrase(I, { authPassphraseHash: v }), h(!0), G.current && G.current.scrollTo({ top: 0, behavior: "smooth" });
      } catch (d) {
        console.error("Error validating passphrase:", d);
        const v = ((q = (J = d == null ? void 0 : d.response) == null ? void 0 : J.data) == null ? void 0 : q.errorMessage) || ((ee = (ne = d == null ? void 0 : d.response) == null ? void 0 : ne.data) == null ? void 0 : ee.message), C = ((D = (ie = d == null ? void 0 : d.response) == null ? void 0 : ie.data) == null ? void 0 : D.errorType) === "ACCESS_DENIED" && v ? v : v || (d instanceof Error ? d.message : "Failed to validate passphrase. Please try again.");
        j(C);
      } finally {
        M(!1);
      }
    }
  }, U = async () => {
    try {
      if (K(!0), u(null), !n) {
        u("Passphrase data not loaded");
        return;
      }
      if (!w.trim()) {
        u("New passphrase cannot be empty");
        return;
      }
      if (w !== p) {
        u("New passphrase and confirm passphrase do not match");
        return;
      }
      if (n.isPassphraseActive === "true" && !f) {
        u("Please validate your current passphrase first");
        return;
      }
      const {
        authPassphraseHash: J,
        encryptedUserPrivateKey: q,
        userAuthSalt: ne,
        userKeySalt: ee
      } = await L.prepareSetNewPassphraseRequest(
        I,
        w
      );
      await dt.setPassphrase(I, {
        authPassphraseHash: J,
        encryptedUserPrivateKey: q,
        userAuthSalt: ne,
        userKeySalt: ee
      }), X();
    } catch (J) {
      console.error("Error saving new passphrase:", J), u(
        J instanceof Error ? J.message : "Failed to save new passphrase. Please try again."
      );
    } finally {
      K(!1);
    }
  }, X = () => {
    i(null), g(""), y(""), u(null), h(!1), M(!1), K(!1), j(null), t();
  };
  return a ? /* @__PURE__ */ e.jsx("div", { className: "add-participant-popup-overlay", children: /* @__PURE__ */ e.jsxs("div", { className: "add-participant-popup-content security-settings-modal", ref: G, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "popup-header", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h2", { children: (n == null ? void 0 : n.isPassphraseActive) === "true" ? f ? "Edit Passphrase" : "Validate Passphrase" : "Set Passphrase" }),
        /* @__PURE__ */ e.jsx("p", { className: "popup-subtitle", children: (n == null ? void 0 : n.isPassphraseActive) === "true" ? "Validate your current passphrase to continue." : "Create a new passphrase for additional account security." })
      ] }),
      /* @__PURE__ */ e.jsx("button", { className: "btn close", onClick: X, children: "×" })
    ] }),
    s(o, "Loading passphrase data..."),
    l && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
      /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
      l
    ] }),
    R && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-error", children: [
      /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "⚠" }),
      R
    ] }),
    f && /* @__PURE__ */ e.jsxs("div", { className: "alert alert-success", children: [
      /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "✓" }),
      (n == null ? void 0 : n.isPassphraseActive) === "true" ? "Passphrase validated successfully! You can now set a new passphrase." : "You can now set your passphrase."
    ] }),
    n && !o && /* @__PURE__ */ e.jsxs("div", { className: "passphrase-form", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "form-section", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "passphrase-info", children: [
          /* @__PURE__ */ e.jsxs("p", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Attempts:" }),
            " ",
            n.passphraseAttempts
          ] }),
          /* @__PURE__ */ e.jsxs("p", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: "Email:" }),
            " ",
            n.email
          ] })
        ] }),
        f ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "question-group", children: [
            /* @__PURE__ */ e.jsx("label", { className: "question-label", children: n.isPassphraseActive === "true" ? "Edit your passphrase" : "Set your passphrase" }),
            /* @__PURE__ */ e.jsx(
              er,
              {
                placeholder: "Enter new passphrase",
                value: w,
                onChange: y,
                visibilityLabel: "new passphrase"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "question-group", children: [
            /* @__PURE__ */ e.jsx("label", { className: "question-label", children: "Confirm new passphrase" }),
            /* @__PURE__ */ e.jsx(
              er,
              {
                placeholder: "Re-enter new passphrase",
                value: p,
                onChange: A,
                visibilityLabel: "confirm passphrase"
              }
            )
          ] })
        ] }) : n.isPassphraseActive === "true" ? /* @__PURE__ */ e.jsxs("div", { className: "question-group", children: [
          /* @__PURE__ */ e.jsx("label", { className: "question-label", children: "Enter your existing passphrase to validate" }),
          /* @__PURE__ */ e.jsx(
            er,
            {
              placeholder: "Enter your existing passphrase",
              value: m,
              onChange: g,
              visibilityLabel: "passphrase"
            }
          )
        ] }) : /* @__PURE__ */ e.jsxs("div", { className: "alert alert-info", children: [
          /* @__PURE__ */ e.jsx("span", { className: "alert-icon", children: "ℹ" }),
          "No passphrase is currently set. You can set a new passphrase below."
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "popup-actions", children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn secondary", onClick: X, disabled: x || S, children: "Cancel" }),
        f ? /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn success",
            onClick: U,
            loading: S,
            loadingText: n.isPassphraseActive === "true" ? "Saving..." : "Setting...",
            children: n.isPassphraseActive === "true" ? "Save" : "Set"
          }
        ) : n.isPassphraseActive === "true" ? /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn primary",
            onClick: z,
            loading: x,
            loadingText: "Validating...",
            children: "Validate"
          }
        ) : /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn success",
            onClick: z,
            loading: x,
            loadingText: "Continuing...",
            children: "Continue"
          }
        )
      ] })
    ] })
  ] }) }) : null;
}
function Pu({
  isOpen: a,
  onClose: t,
  onDeleted: r
}) {
  const s = Ce(), n = async () => {
    await dt.revokeRecoveryKey(s.id);
  };
  return /* @__PURE__ */ e.jsx(
    xi,
    {
      isOpen: a,
      onClose: t,
      onDeleted: r,
      title: "Delete Recovery Key",
      subtitle: "Validate with security questions before deleting your recovery key.",
      loaderMessage: "Checking recovery key status...",
      successMessage: "Recovery key deleted successfully.",
      inactiveMessage: "No active recovery key found to delete.",
      confirmMessage: "Are you sure you want to delete your recovery key? This action cannot be undone.",
      warningMessage: "WARNING: Deleting your recovery key removes an important account recovery option. If you forget your credentials and cannot answer your security questions, you may permanently lose access to your account.",
      deleteAction: n,
      isActionEnabled: (i) => !0
    }
  );
}
async function $n(a) {
  const t = se();
  if (!t || !a)
    return null;
  const { userRecoveryKey: r, userRecoveryKeyKek: s, recoveryKeyId: n } = await dt.fetchUserRecoveryKeyData(a);
  if (!r || !s || n == null)
    return null;
  const [i, o] = await Promise.all([
    t.getFromStorage(a, P.USER_PRIVATE_KEY),
    t.getFromStorage(a, P.USER_ID)
  ]);
  if (!i || !o || !await t.retrieveAndverifyLastSignature(
    a,
    s,
    { tag: t.signingPublicKeyTags.USER_SIGNING_PUBLIC_KEY_TAG }
  ))
    return null;
  const l = await t.decryptAsymmetric(
    r,
    i,
    s,
    o,
    await we(a)
  );
  return l ? {
    userId: o,
    recoveryKey: l,
    recoveryKeyId: n
  } : null;
}
function Su(a, t) {
  const r = new Blob([a], { type: "text/plain" }), s = URL.createObjectURL(r), n = document.createElement("a");
  n.href = s, n.download = t, document.body.appendChild(n), n.click(), document.body.removeChild(n), URL.revokeObjectURL(s);
}
function ju() {
  const a = Ce(), [t, r] = E(!1), [s, n] = E(!0), [i, o] = E(!1), [c, l] = E(!1), [u, m] = E(!1), [g, w] = E(!1);
  he(() => {
    (async () => {
      try {
        n(!0);
        const f = await $n(a.id);
        r(!!(f != null && f.recoveryKey));
      } catch (f) {
        console.error("Error verifying recovery key details:", f), r(!1);
      } finally {
        n(!1);
      }
    })();
  }, []), he(() => {
    (async () => {
      const f = a.id, h = se();
      if (!f || !h)
        return;
      const x = await h.getFromStorage(
        f,
        P.FIRST_TIME_LOG_IN
      );
      l(!!x);
    })();
  }, []);
  const y = async () => {
    const A = se();
    if (!A) {
      console.error("Bayun internal bridge is unavailable.");
      return;
    }
    try {
      m(!0);
      const f = await $n(a.id);
      if (!f) {
        console.error("Unable to download recovery key: verification failed."), r(!1);
        return;
      }
      const h = A.serializeUserRecoveryKeyFile(
        f.recoveryKey,
        f.recoveryKeyId
      );
      Su(
        h,
        "bayun-recovery-key.txt"
      );
    } catch (f) {
      console.error("Failed to download recovery key.", f);
    } finally {
      m(!1);
    }
  }, p = async () => {
    const A = se(), f = a.id;
    if (!A || !f) {
      console.error("Bayun internal bridge or session is unavailable.");
      return;
    }
    try {
      w(!0), await si(A, f), r(!0);
    } catch (h) {
      console.error("Failed to create recovery key.", h);
    } finally {
      w(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs("div", { className: "security-setting-card", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "security-setting-copy", children: [
        /* @__PURE__ */ e.jsx("h4", { children: "Recovery Key" }),
        /* @__PURE__ */ e.jsx("p", { children: "Manage your recovery key for account recovery if primary credentials are unavailable." })
      ] }),
      s ? /* @__PURE__ */ e.jsx("button", { className: "btn edit", disabled: !0, children: "Checking..." }) : t ? /* @__PURE__ */ e.jsxs("div", { className: "security-settings-recovery-actions", children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "btn delete",
            type: "button",
            onClick: () => o(!0),
            children: "Delete Key"
          }
        ),
        /* @__PURE__ */ e.jsx(
          Se,
          {
            className: "btn edit",
            type: "button",
            onClick: y,
            loading: u,
            loadingText: "Downloading...",
            children: "Download Key"
          }
        )
      ] }) : /* @__PURE__ */ e.jsx(
        Se,
        {
          className: "btn edit",
          type: "button",
          onClick: p,
          loading: g,
          loadingText: "Creating...",
          children: "Create New Key"
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(
      Pu,
      {
        isOpen: i,
        onClose: () => o(!1),
        onDeleted: () => {
          o(!1), r(!1);
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      ii,
      {
        isOpen: c,
        onClose: () => l(!1)
      }
    )
  ] });
}
function Nu() {
  const a = Ce(), { renderLoader: t } = Ve(), [r, s] = E(!1), [n, i] = E(!1), [o, c] = E(!1), [l, u] = E(null), [m, g] = E(!0), [w, y] = E(""), [p, A] = E(""), [f, h] = E(""), [x, M] = E(""), [S, K] = E(""), [R, j] = E(!1), [L, I] = E(!1), [G, W] = E(!1);
  he(() => {
    U();
  }, []), he(() => {
    if (R) {
      if (!ua(S, x)) {
        g(!1);
        return;
      }
      z();
    }
  }, [R, S, x]);
  const z = async () => {
    const Q = a.id;
    try {
      g(!0);
      const O = await dt.fetchTwoFAData(Q);
      u(O);
    } catch (O) {
      console.error("Error fetching twoFA data:", O), At(O, Q);
    } finally {
      g(!1);
    }
  }, U = async () => {
    const Q = a.id;
    try {
      const O = se();
      if (!O || !Q)
        return;
      const [
        F,
        Y,
        $,
        te,
        ae,
        pe,
        ve,
        T
      ] = await Promise.all([
        O.getFromStorage(Q, P.ORG_MEMBER_ID),
        O.getFromStorage(Q, P.ORG_NAME),
        O.getFromStorage(Q, P.MEMBER_STATUS),
        O.getFromStorage(Q, P.EMAIL_ADDRESS),
        O.getFromStorage(Q, "email"),
        O.getFromStorage(Q, P.USER_ID),
        O.getFromStorage(Q, P.IS_DEVELOPER),
        O.getFromStorage(Q, P.IS_PASSCODE_AUTH)
      ]), N = typeof te == "string" && te.trim() || typeof ae == "string" && ae.trim() || (typeof pe == "string" && pe.includes("@") ? pe.trim() : "") || "", V = ka($);
      y(
        typeof F == "string" ? F : ""
      ), A(
        typeof Y == "string" ? Y : ""
      ), h(V), M(N), K(typeof pe == "string" ? pe : ""), I(ve === "true"), W(
        T === !0 || T === "true" || T === "1"
      );
    } catch (O) {
      console.error("Error fetching logged-in user details:", O), At(O, Q);
    } finally {
      j(!0);
    }
  }, X = () => {
    s(!0);
  }, J = () => {
    i(!0);
  }, q = () => {
    i(!0);
  }, ne = async () => {
    c(!0);
  }, ee = () => {
    i(!1), z();
  }, ie = (l == null ? void 0 : l.isPassphraseActive) === "true", D = typeof (l == null ? void 0 : l.email) == "string" ? l.email.trim() : "", d = x || (D.includes("@") ? D : ""), v = L ? "N/A" : w || "—", b = L ? "N/A" : p || "—", C = L ? "Developer" : f || "-", _ = R && ua(S, d);
  return /* @__PURE__ */ e.jsxs("div", { className: "security-settings-page", children: [
    /* @__PURE__ */ e.jsx(
      ot,
      {
        heading: "Security Settings",
        subtitle: G ? "Account info and recovery for passcode login" : "Manage security questions and passphrase settings"
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "settings-container security-settings-container", children: [
      /* @__PURE__ */ e.jsx("div", { className: "security-settings-account-info", children: /* @__PURE__ */ e.jsxs("div", { className: "security-settings-account-row", children: [
        /* @__PURE__ */ e.jsx("div", { className: "security-settings-member-icon", "aria-hidden": "true", children: (w || d || p || "M").trim().charAt(0).toUpperCase() }),
        /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-primary", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-line", children: [
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-label", children: "Member ID" }),
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-value", children: v })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-line", children: [
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-label", children: "Org Name" }),
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-value", children: b })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-secondary", children: [
          d ? /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-line security-settings-member-line-right", children: [
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-label", children: "User Email" }),
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-value", children: d })
          ] }) : null,
          /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-line security-settings-member-line-right", children: [
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-label", children: "Member Status" }),
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-status", children: C })
          ] }),
          d ? null : /* @__PURE__ */ e.jsxs("div", { className: "security-settings-member-line security-settings-member-line-right", children: [
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-label", children: "User Email" }),
            /* @__PURE__ */ e.jsx("span", { className: "security-settings-account-value", children: "—" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "security-settings-actions", children: [
        R && !_ ? /* @__PURE__ */ e.jsx("div", { className: "security-setting-card", children: /* @__PURE__ */ e.jsxs("div", { className: "security-setting-copy", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "App Passcode" }),
          /* @__PURE__ */ e.jsx("p", { children: "You sign in with an app passcode." })
        ] }) }) : null,
        _ ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "security-setting-card", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "security-setting-copy", children: [
              /* @__PURE__ */ e.jsx("h4", { children: "Security Questions" }),
              /* @__PURE__ */ e.jsx("p", { children: "Review and update your challenge questions and answers." })
            ] }),
            /* @__PURE__ */ e.jsx("button", { className: "btn edit", onClick: X, children: "Edit" })
          ] }),
          m ? /* @__PURE__ */ e.jsx("div", { className: "security-settings-loading", children: t(m, "Loading Security Settings...") }) : ie ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "security-setting-card", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "security-setting-copy", children: [
                /* @__PURE__ */ e.jsx("h4", { children: "Passphrase" }),
                /* @__PURE__ */ e.jsx("p", { children: "Change your current passphrase after validating it." })
              ] }),
              /* @__PURE__ */ e.jsx("button", { className: "btn edit", onClick: J, children: "Edit" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "security-setting-card security-setting-card-danger", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "security-setting-copy", children: [
                /* @__PURE__ */ e.jsx("h4", { children: "Delete Passphrase" }),
                /* @__PURE__ */ e.jsx("p", { children: "Remove your active passphrase after security question verification." })
              ] }),
              /* @__PURE__ */ e.jsx("button", { className: "btn delete", onClick: ne, children: "Delete" })
            ] })
          ] }) : /* @__PURE__ */ e.jsxs("div", { className: "security-setting-card", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "security-setting-copy", children: [
              /* @__PURE__ */ e.jsx("h4", { children: "Set Passphrase" }),
              /* @__PURE__ */ e.jsx("p", { children: "Add a passphrase to strengthen account recovery and key protection." })
            ] }),
            /* @__PURE__ */ e.jsx("button", { className: "btn edit", onClick: q, children: "Set Passphrase" })
          ] }),
          /* @__PURE__ */ e.jsx(ju, {})
        ] }) : null
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(
      xu,
      {
        isOpen: r,
        onClose: () => s(!1)
      }
    ),
    /* @__PURE__ */ e.jsx(
      Mu,
      {
        isOpen: n,
        onClose: ee
      }
    ),
    /* @__PURE__ */ e.jsx(
      Eu,
      {
        isOpen: o,
        onClose: () => c(!1),
        onDeleted: () => {
          c(!1), z();
        }
      }
    )
  ] });
}
const Mi = [
  {
    key: Ie.MembersList,
    label: "Members",
    icon: /* @__PURE__ */ e.jsx(Oo, {}),
    component: Pd
  },
  {
    key: Ie.Notifications,
    label: "Notifications",
    icon: /* @__PURE__ */ e.jsx(Qo, {}),
    component: Sd
  },
  {
    key: Ie.Transactions,
    label: "Transactions",
    icon: /* @__PURE__ */ e.jsx(Bo, {}),
    component: Qd
  },
  {
    key: Ie.Applications,
    label: "Applications",
    icon: /* @__PURE__ */ e.jsx(Do, {}),
    component: Xd
  },
  {
    key: Ie.Groups,
    label: "Groups",
    icon: /* @__PURE__ */ e.jsx(Lo, {}),
    component: su
  },
  {
    key: Ie.Analytics,
    label: "Analytics",
    icon: /* @__PURE__ */ e.jsx(Go, {}),
    component: pu
  },
  {
    key: Ie.LockboxRequests,
    label: "Lockbox Requests",
    icon: /* @__PURE__ */ e.jsx(Fo, {}),
    component: gu
  },
  {
    key: Ie.TransferLockbox,
    label: "Transfer Lockbox",
    icon: /* @__PURE__ */ e.jsx(Uo, {}),
    component: hu
  },
  {
    key: Ie.RecoverUser,
    label: "User Account Recovery",
    icon: /* @__PURE__ */ e.jsx(Yo, {}),
    component: bu
  },
  {
    key: Ie.OrgSettings,
    label: "Org Settings",
    icon: /* @__PURE__ */ e.jsx(Vo, {}),
    component: Au
  },
  {
    key: Ie.SecuritySettings,
    label: "Security Settings",
    icon: /* @__PURE__ */ e.jsx(Ho, {}),
    component: Nu
  }
], Iu = [
  {
    title: "MANAGEMENT",
    keys: [Ie.MembersList, Ie.Groups, Ie.Applications]
  },
  {
    title: "SECURITY",
    keys: [
      Ie.SecuritySettings,
      Ie.RecoverUser,
      Ie.TransferLockbox
    ]
  },
  {
    title: "SYSTEM",
    keys: [
      Ie.Notifications,
      Ie.Transactions,
      Ie.Analytics,
      Ie.OrgSettings,
      Ie.LockboxRequests
    ]
  }
];
function Tu(a, t) {
  return a ? ms(Mi, a) : [];
}
const la = () => typeof window < "u" && window.matchMedia("(max-width: 768px)").matches, es = "bayun-admin-toggle-drawer", ts = "bayun-admin-close-drawer", ku = "bayun-admin-logout", rs = (a) => {
  if (typeof a != "string") return !1;
  const t = a.trim();
  return t.length > 0 && t !== "null" && t !== "undefined";
};
function Ku({
  useBayunNavigation: a = !0,
  useOwnSidebar: t,
  /** When true, host NavBar shows brand/member dropdown/hamburger; hide duplicate app bar. */
  hostOwnsMobileChrome: r = !1,
  defaultPage: s = Ie.MembersList
}) {
  const n = t ?? a, i = Ce(), { getLoader: o } = Ve(), [c, l] = E(
    () => typeof window < "u" && !la()
  ), [u, m] = E(s), [g, w] = E(""), [y, p] = E(null), [A, f] = E(
    "loading"
  ), [h, x] = E(""), [M, S] = E(null), [K, R] = E(null), [j, L] = E(
    null
  ), { snackbarOpen: I, snackbarMessage: G, setSnackbarOpen: W } = Fr(!0), z = Tt(
    () => Tu(y),
    [y, M]
  ), U = Tt(() => ka(y == null ? void 0 : y.memberStatus), [y == null ? void 0 : y.memberStatus]), X = z.find(
    (D) => D.key === u
  ), J = (X == null ? void 0 : X.component) || (A === "loading" ? () => o() : A === "failed" ? () => /* @__PURE__ */ e.jsx("div", { className: "error-state", children: /* @__PURE__ */ e.jsxs("div", { className: "error-content", children: [
    /* @__PURE__ */ e.jsx("h3", { children: "Session ended" }),
    /* @__PURE__ */ e.jsx("p", { children: "Your session has ended. Please sign in again." })
  ] }) }) : () => /* @__PURE__ */ e.jsx("div", { children: "No pages available" })), q = () => {
    l((D) => {
      const d = !D;
      return console.log(d ? "[BayunAdmin] drawer open" : "[BayunAdmin] drawer closed"), d;
    });
  }, ne = () => {
    l(!1), console.log("[BayunAdmin] drawer closed");
  }, ee = (D) => {
    m(D), la() && (l(!1), console.log("[BayunAdmin] drawer closed"));
  };
  he(() => {
    const D = async () => {
      try {
        const v = i.id, b = se(), C = await (b == null ? void 0 : b.getFromStorage(
          v,
          P.ORG_MEMBER_ID
        )), _ = await (b == null ? void 0 : b.getFromStorage(
          v,
          P.MEMBER_STATUS
        )), Q = await (b == null ? void 0 : b.getFromStorage(
          v,
          P.IS_TWO_FA_ENABLED
        )), O = await (b == null ? void 0 : b.getFromStorage(
          v,
          P.ORG_NAME
        )), F = await (b == null ? void 0 : b.getFromStorage(
          v,
          P.USER_ID
        )), [Y, $] = await Promise.all([
          b == null ? void 0 : b.getFromStorage(v, "orgLogoUrl"),
          b == null ? void 0 : b.getFromStorage(v, "userProfileImageUrl")
        ]), te = await (b == null ? void 0 : b.getFromStorage(
          v,
          P.KEY_VALIDATION_POLICY
        )), ae = bt(_), pe = ps({
          ...ae,
          isTwoFaEnabled: us(
            Q,
            ae.memberStatus
          ),
          keyValidationPolicy: te
        });
        p(pe), w(C), x(O), S(F), R(
          rs(Y) ? Y.trim() : null
        ), L(
          rs($) ? $.trim() : null
        ), f("ready");
      } catch (v) {
        console.error("[BayunAdmin] fetchLoggedInUser failed:", v), f("failed"), At(v, i.id);
      }
    }, d = async () => {
      try {
        await D();
      } catch (v) {
        console.error("Could not read the signed-in member", v), f("failed"), At(v, i.id);
      }
    };
    return d(), window.addEventListener(ha, d), () => {
      window.removeEventListener(
        ha,
        d
      );
    };
  }, []), he(() => {
    if (!n || !c || !la())
      return;
    const D = (d) => {
      d.key === "Escape" && ne();
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [c, n]), he(() => {
    if (!n || !r)
      return;
    const D = () => q(), d = () => ne();
    return window.addEventListener(es, D), window.addEventListener(ts, d), () => {
      window.removeEventListener(es, D), window.removeEventListener(ts, d);
    };
  }, [n, r]), he(() => {
    var d;
    if (!z.length)
      return;
    if (!z.some(
      (v) => v.key === u
    )) {
      const v = ((d = z.find((b) => b.key === s)) == null ? void 0 : d.key) || z[0].key;
      v !== u && m(v);
    }
  }, [z, u, s]);
  const ie = () => {
    if (!n) return null;
    const D = new Map(
      z.map(
        (v) => [
          v.key,
          v
        ]
      )
    ), d = (v) => /* @__PURE__ */ e.jsxs(
      "li",
      {
        role: "button",
        tabIndex: 0,
        title: v.label,
        "aria-current": u === v.key ? "page" : void 0,
        onClick: () => ee(v.key),
        onKeyDown: (b) => {
          (b.key === "Enter" || b.key === " ") && (b.preventDefault(), ee(v.key));
        },
        className: `nav-item ${u === v.key ? "nav-item-active" : ""}`,
        children: [
          /* @__PURE__ */ e.jsx("span", { className: "nav-icon", "aria-hidden": "true", children: v.icon }),
          /* @__PURE__ */ e.jsx("span", { className: "nav-label", children: v.label })
        ]
      },
      v.key
    );
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: `side-drawer ${c ? "open" : ""}`,
        id: "bayun-side-drawer",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "side-drawer-header", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "side-drawer-close",
                onClick: ne,
                "aria-label": "Close menu",
                children: /* @__PURE__ */ e.jsx("span", { className: "side-drawer-close-icon", "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "side-drawer-brand", children: [
              /* @__PURE__ */ e.jsx("div", { className: "org-logo org-logo-mobile", children: K ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  src: K,
                  alt: "",
                  className: "org-logo-image",
                  onError: () => R(null)
                }
              ) : /* @__PURE__ */ e.jsx(
                "img",
                {
                  src: _r,
                  alt: "Bayun",
                  className: "bayun-brand-logo bayun-brand-logo--drawer"
                }
              ) }),
              /* @__PURE__ */ e.jsxs("div", { className: "org-info", children: [
                /* @__PURE__ */ e.jsx("h3", { className: "side-drawer-app-title", children: "Bayun Admin" }),
                h ? /* @__PURE__ */ e.jsx("span", { className: "org-subtitle side-drawer-org-name", children: h }) : null
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "sidebar-content", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "org-header org-header-desktop", children: [
              /* @__PURE__ */ e.jsx("div", { className: "org-logo", children: /* @__PURE__ */ e.jsx("span", { children: "XC" }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "org-info", children: [
                /* @__PURE__ */ e.jsx("h3", { children: h }),
                /* @__PURE__ */ e.jsx("span", { className: "org-subtitle", children: "Admin Portal" })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("nav", { className: "sidebar-nav", "aria-label": "Admin navigation", children: [
              /* @__PURE__ */ e.jsx("div", { className: "nav-sections-mobile", children: Iu.map((v) => {
                const b = v.keys.map((C) => D.get(C)).filter(Boolean);
                return b.length === 0 ? null : /* @__PURE__ */ e.jsxs("div", { className: "nav-section", children: [
                  /* @__PURE__ */ e.jsx("div", { className: "nav-section-title", children: v.title }),
                  /* @__PURE__ */ e.jsx("ul", { className: "nav-list", children: b.map(d) })
                ] }, v.title);
              }) }),
              /* @__PURE__ */ e.jsx("ul", { className: "nav-list nav-list-desktop", children: z.map(d) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "user-footer", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "user-footer-identity", children: [
              /* @__PURE__ */ e.jsx("div", { className: "user-avatar", children: j ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  src: j,
                  alt: "",
                  className: "user-avatar-image",
                  onError: () => L(null)
                }
              ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx("span", { className: "user-initial user-avatar-fallback-letter", children: ((g == null ? void 0 : g[0]) || "U").toUpperCase() }),
                /* @__PURE__ */ e.jsx(
                  "img",
                  {
                    src: _r,
                    alt: "",
                    className: "user-avatar-image bayun-brand-logo bayun-brand-logo--avatar user-avatar-fallback-icon"
                  }
                )
              ] }) }),
              /* @__PURE__ */ e.jsxs("div", { className: "user-info", children: [
                /* @__PURE__ */ e.jsx("div", { className: "user-name", children: g }),
                /* @__PURE__ */ e.jsx("div", { className: "user-role", children: U })
              ] })
            ] }),
            r && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "side-drawer-logout",
                onClick: () => {
                  ne(), window.dispatchEvent(new CustomEvent(ku));
                },
                children: "Logout"
              }
            )
          ] })
        ]
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: [
        "layout",
        c && n ? "sidebar-open" : "",
        n && !r ? "has-mobile-app-bar" : "",
        r ? "host-owns-mobile-chrome" : ""
      ].filter(Boolean).join(" "),
      children: [
        n && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          !r && /* @__PURE__ */ e.jsxs("header", { className: "mobile-app-bar", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "mobile-app-bar-brand", children: [
              /* @__PURE__ */ e.jsx(
                "img",
                {
                  src: _r,
                  alt: "Bayun",
                  className: "bayun-brand-logo bayun-brand-logo--app-bar"
                }
              ),
              /* @__PURE__ */ e.jsx("span", { className: "mobile-app-bar-title", children: "Bayun Admin" })
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "mobile-menu-button",
                onClick: q,
                "aria-label": c ? "Close menu" : "Open menu",
                "aria-expanded": c,
                children: /* @__PURE__ */ e.jsxs("span", { className: "mobile-menu-icon", "aria-hidden": "true", children: [
                  /* @__PURE__ */ e.jsx("span", {}),
                  /* @__PURE__ */ e.jsx("span", {}),
                  /* @__PURE__ */ e.jsx("span", {})
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx(
            "div",
            {
              className: `sidebar-backdrop ${c ? "open" : ""}`,
              onClick: ne,
              onKeyDown: (D) => {
                (D.key === "Enter" || D.key === " ") && (D.preventDefault(), ne());
              },
              role: "button",
              tabIndex: c ? 0 : -1,
              "aria-label": "Close menu"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `floating-button ${c ? "floating-button-open" : ""}`,
              onClick: q,
              title: c ? "Close sidebar" : "Open sidebar",
              "aria-label": c ? "Close sidebar" : "Open sidebar",
              "aria-expanded": c,
              "aria-controls": "bayun-side-drawer",
              children: /* @__PURE__ */ e.jsxs("span", { className: "fab-content", children: [
                /* @__PURE__ */ e.jsx("span", { className: "fab-icon", "aria-hidden": "true", children: /* @__PURE__ */ e.jsxs(
                  "svg",
                  {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "18",
                    height: "18",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.75",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      /* @__PURE__ */ e.jsx("path", { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z" }),
                      /* @__PURE__ */ e.jsx("path", { d: "M15 4v16" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ e.jsx("span", { className: "fab-label", children: "Bayun" }),
                /* @__PURE__ */ e.jsx("span", { className: "fab-chevron", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
                  "svg",
                  {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: /* @__PURE__ */ e.jsx("path", { d: "M15 6l-6 6l6 6" })
                  }
                ) })
              ] })
            }
          )
        ] }),
        ie(),
        /* @__PURE__ */ e.jsx("div", { className: "main-content", children: /* @__PURE__ */ e.jsx(bo, { fallback: o(), children: /* @__PURE__ */ e.jsx(is, { children: /* @__PURE__ */ e.jsx(J, {}) }) }) }),
        /* @__PURE__ */ e.jsx(
          tt,
          {
            open: I,
            message: G || "You have pending approvals",
            onClose: () => W(!1),
            type: "info"
          }
        )
      ]
    }
  );
}
const Cu = Po(Ku);
function Ru() {
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "icon icon-tabler icons-tabler-outline icon-tabler-arrow-bar-left",
      children: [
        /* @__PURE__ */ e.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 12l10 0" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 12l4 4" }),
        /* @__PURE__ */ e.jsx("path", { d: "M4 12l4 -4" }),
        /* @__PURE__ */ e.jsx("path", { d: "M20 4l0 16" })
      ]
    }
  ) });
}
const Pi = /* @__PURE__ */ new Map();
Object.entries(Ie).forEach(([a, t]) => {
  Pi.set(t, a);
});
const Si = (a) => ({ session: t, ...r }) => it.createElement(jl, {
  session: t,
  children: it.createElement(a, r)
}), Du = Si(Cu), Ou = (a) => Si(
  (t) => it.createElement(is, {
    children: it.createElement(a, t)
  })
), Bu = (a) => ({
  id: Pi.get(a.key) || a.key,
  key: a.key,
  label: a.label,
  icon: a.icon,
  component: Ou(a.component)
}), Lu = {
  id: "BayunFullApp",
  key: "BayunFullApp",
  label: "Bayun Provided Drawer",
  icon: it.createElement(Ru),
  component: Du
}, Gu = async (a = {}) => {
  const r = {
    ...bt(
      a.memberStatus
    ),
    isTwoFaEnabled: a.isTwoFaEnabled
  }, s = (l = {}) => ps({
    memberStatus: r.memberStatus ?? (l == null ? void 0 : l.memberStatus),
    isTwoFaEnabled: r.isTwoFaEnabled ?? (l == null ? void 0 : l.isTwoFaEnabled),
    keyValidationPolicy: r.keyValidationPolicy ?? (l == null ? void 0 : l.keyValidationPolicy)
  });
  if (a.skipStorage)
    return s(r);
  const n = se == null ? void 0 : se();
  if (!n)
    return s(r);
  const i = a.session, o = i == null ? void 0 : i.id;
  if (!o)
    return s(r);
  const c = i.account;
  try {
    const l = a.memberStatus ?? (c == null ? void 0 : c.memberStatus) ?? await n.getFromStorage(
      o,
      P.MEMBER_STATUS
    ), u = a.isTwoFaEnabled !== void 0 ? a.isTwoFaEnabled : await n.getFromStorage(
      o,
      P.IS_TWO_FA_ENABLED
    ), m = (c == null ? void 0 : c.keyValidationPolicy) ?? await n.getFromStorage(
      o,
      P.KEY_VALIDATION_POLICY
    ), g = bt(l);
    return s({
      ...g,
      isTwoFaEnabled: us(
        u,
        g.memberStatus
      ),
      keyValidationPolicy: m
    });
  } catch (l) {
    return console.warn("Failed to read Bayun role flags from storage", l), s(r);
  }
}, Fu = async (a = {}) => {
  var s;
  if (a.skipStorage)
    return null;
  const t = se == null ? void 0 : se();
  if (!t)
    return null;
  const r = (s = a.session) == null ? void 0 : s.id;
  if (!r)
    return null;
  try {
    return await t.getFromStorage(
      r,
      P.USER_ID
    );
  } catch (n) {
    return console.warn("Failed to read userId from storage", n), null;
  }
};
async function Uu(a = {}) {
  const t = await Gu(a), r = t.memberStatus ? t.memberStatus.toLowerCase() : void 0;
  if (r === "cancelled" || r === "registered")
    return [];
  await Fu(a);
  const n = ms(Mi, t).map(Bu);
  return n.length > 0 ? [...n, Lu] : n;
}
async function cm(a = {}) {
  const t = await Uu(a), r = {};
  return t.forEach((s) => {
    r[s.id] = s.component;
  }), r;
}
export {
  Du as BayunFullApp,
  Mi as adminMenuConfig,
  cm as getAvailableBayunPageMap,
  Uu as getAvailableBayunPages,
  us as resolveIsTwoFaEnabledForRole
};
