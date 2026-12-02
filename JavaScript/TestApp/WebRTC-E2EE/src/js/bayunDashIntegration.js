// === Bayun Dashboard Integration ===
import React from "react";
import ReactDOM from "react-dom/client";
import "./bayunAdmin/bayun-admin-component.css";
import * as BayunComponents from "./bayunAdmin/bayun-admin.es.js";

/** Match AdminComponent SideDrawer + AdminPanel mobile breakpoint. */
const MOBILE_MQ = "(max-width: 768px)";

const wrapper =
  typeof document !== "undefined"
    ? document.getElementById("bayun-admin-wrapper")
    : null;
const root = wrapper ? ReactDOM.createRoot(wrapper) : null;
const navContainer =
  typeof document !== "undefined"
    ? document.getElementById("bayun-component-nav")
    : null;
const navRoot = navContainer ? ReactDOM.createRoot(navContainer) : null;

// The session the dashboard acts as: the page's own, supplied by the app.
let getSessionFunction = null;
let watchingAccounts = false;
let bayunPageDescriptors = [];
let bayunPageMap = {};
let activeComponentId = null;

function isMobileViewport() {
  return (
    typeof window !== "undefined" && window.matchMedia(MOBILE_MQ).matches
  );
}

function setMobileFullAppChrome(enabled) {
  const modal =
    typeof document !== "undefined"
      ? document.getElementById("fab-modal")
      : null;
  if (!modal) return;
  modal.classList.toggle("mobile-fullapp", !!enabled);
  const icon = modal.querySelector(".fab-modal-close-icon");
  const btn = modal.querySelector("#fab-modal-close");
  if (icon) {
    icon.textContent = enabled ? "←" : "×";
  }
  if (btn) {
    btn.setAttribute("aria-label", enabled ? "Done" : "Close");
  }
}

function resolvePageId(requestedId) {
  if (isMobileViewport()) {
    if (bayunPageMap.BayunFullApp) {
      return "BayunFullApp";
    }
  }
  if (requestedId && bayunPageMap[requestedId]) {
    return requestedId;
  }
  return bayunPageDescriptors[0]?.id || null;
}

async function loadBayunPages() {
  const session = getSessionFunction?.();
  if (!session) return;
  try {
    bayunPageDescriptors =
      (await BayunComponents.getAvailableBayunPages({ session })) || [];
    bayunPageMap = bayunPageDescriptors.reduce((acc, page) => {
      if (page?.id && page?.component) {
        acc[page.id] = page.component;
      }
      return acc;
    }, {});
    // Ensure FullApp is always mountable even if filtered from host list later
    if (
      !bayunPageMap.BayunFullApp &&
      typeof BayunComponents.BayunFullApp === "function"
    ) {
      bayunPageMap.BayunFullApp = BayunComponents.BayunFullApp;
    }
    renderNav();
  } catch (error) {
    console.error("Failed to load Bayun pages", error);
  }
}

/**
 * @param {() => (Object|null)} getSession the BayunSession the page acts as.
 * @param {Object} app the BayunApp, whose onAccountsChanged also fires when the member's status or
 *   key validation policy changes: an approval mid-session brings pages (Groups) the list lacked.
 */
export function initBayunComponent(getSession, app) {
  getSessionFunction = getSession;
  if (!watchingAccounts) {
    watchingAccounts = true;
    app.onAccountsChanged(() => loadBayunPages());
  }
  loadBayunPages();
  setupFabModal();
}

export function renderBayunComponent(componentName) {
  const session = getSessionFunction?.();
  if (!root || !session) return;

  const pageId = resolvePageId(componentName);
  if (!pageId || !bayunPageMap[pageId]) {
    root.render(null);
    activeComponentId = null;
    setMobileFullAppChrome(false);
    renderNav();
    return;
  }

  const fabContainer =
    typeof document !== "undefined"
      ? document.querySelector(".fab-container")
      : null;
  const Component = bayunPageMap[pageId];
  const isFullApp = pageId === "BayunFullApp";
  const mobile = isMobileViewport();

  // Only phone viewports use the FullApp host chrome + Done bar.
  // Desktop keeps the previous host sidebar + page list modal.
  setMobileFullAppChrome(mobile);

  const props =
    isFullApp && mobile
      ? { session, useOwnSidebar: true }
      : isFullApp
        ? { session, useOwnSidebar: false }
        : { session };

  const content = React.createElement(
    React.Suspense,
    { fallback: null },
    React.createElement(Component, props)
  );
  const modal =
    typeof document !== "undefined"
      ? document.getElementById("fab-modal")
      : null;
  if (modal) {
    modal.classList.add("show");
  }
  if (fabContainer) {
    fabContainer.classList.add("hidden");
  }
  activeComponentId = pageId;
  renderNav();
  root.render(content);
}

export function getBayunWrapper() {
  return wrapper;
}

function renderNav() {
  if (!navRoot) return;
  // Host nav is unused on mobile FullApp; keep empty to avoid double chrome.
  if (isMobileViewport()) {
    navRoot.render(null);
    return;
  }
  const items = (bayunPageDescriptors || [])
    .filter((page) => {
      const label = String(page.label || page.id || "").toLowerCase();
      return label !== "bayun provided drawer";
    })
    .map((page) =>
      React.createElement(
        "button",
        {
          key: page.id || page.key,
          type: "button",
          title: page.label,
          className: `fab-modal-nav-item ${activeComponentId === page.id ? "active" : ""
            }`,
          // Nav labels are user-facing copy and the icons carry no text, so a test that clicked
          // by label would break on any wording change. The page id is the component's own
          // stable identifier (MembersList, Transactions, OrgSettings, RecoverUser, ...).
          "data-testid": `bayun-nav-${page.id || page.key}`,
          onClick: () => renderBayunComponent(page.id),
        },
        React.createElement(
          "span",
          { className: "fab-modal-nav-item-icon", "aria-hidden": "true" },
          page.icon || null
        ),
        React.createElement(
          "span",
          { className: "fab-modal-nav-item-label" },
          page.label
        )
      )
    );
  navRoot.render(React.createElement(React.Fragment, null, items));
}

let fabModalInitialized = false;

function setupFabModal() {
  if (fabModalInitialized) return;
  fabModalInitialized = true;
  if (typeof document === "undefined") return;
  var fab = document.getElementById("fab");
  var modal = document.getElementById("fab-modal");
  var modalClose = document.getElementById("fab-modal-close");
  var fabContainerEl = document.querySelector(".fab-container");
  if (!fab || !modal) return;

  function closeFabModal() {
    modal.classList.remove("show");
    setMobileFullAppChrome(false);
    toggleFabVisibility();
  }

  fab.addEventListener("click", function () {
    modal.classList.add("show");
    if (fabContainerEl) {
      fabContainerEl.classList.add("hidden");
    }
    if (isMobileViewport()) {
      renderBayunComponent("BayunFullApp");
      return;
    }
    // Desktop: previous behavior — host nav + first admin page (not FullApp shell).
    const preferredDesktopId =
      activeComponentId && activeComponentId !== "BayunFullApp"
        ? activeComponentId
        : (
          bayunPageDescriptors.find(
            (page) => page.id && page.id !== "BayunFullApp"
          ) || bayunPageDescriptors[0]
        )?.id;
    if (preferredDesktopId) {
      renderBayunComponent(preferredDesktopId);
    }
  });
  modal.addEventListener("click", function (e) {
    // Only close if clicking on the backdrop (not on modal content)
    if (e.target === modal) {
      closeFabModal();
    }
  });
  var modalContent = modal.querySelector(".fab-modal-content");
  if (modalContent) {
    modalContent.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  }
  if (modalClose) {
    modalClose.addEventListener("click", function (e) {
      e.stopPropagation();
      closeFabModal();
    });
  }

  if (typeof window !== "undefined" && window.matchMedia) {
    window.matchMedia(MOBILE_MQ).addEventListener("change", function () {
      if (!modal.classList.contains("show")) return;
      renderBayunComponent(activeComponentId);
    });
  }

  function isVisible(el) {
    return !!el && !el.classList.contains("hidden");
  }
  function toggleFabVisibility() {
    var meeting = document.getElementById("meeting-room");
    var video = document.getElementById("video-chat-container");
    var show = isVisible(meeting) || isVisible(video);
    if (!fabContainerEl) return;
    if (show) fabContainerEl.classList.remove("hidden");
    else fabContainerEl.classList.add("hidden");
  }

  toggleFabVisibility();
  var meeting = document.getElementById("meeting-room");
  var video = document.getElementById("video-chat-container");
  [meeting, video].forEach(function (target) {
    if (!target) return;
    var obs = new MutationObserver(toggleFabVisibility);
    obs.observe(target, { attributes: true, attributeFilter: ["class"] });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      closeFabModal();
    }
  });
}
