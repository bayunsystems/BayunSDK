/**
 * Bayun Admin Integration Demo
 *
 * Uses the session API: Bayun.initialize → app.signIn → session.lockText / signOut.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import { BayunFullApp } from "./admincomponent/bayun-admin.es.js";

let bayunConfig;
try {
  ({ bayunConfig } = await import("./config.js"));
} catch {
  ({ bayunConfig } = await import("./config.example.js"));
}

/** One app per page. Hosts call product APIs on `app` / `session`, not BayunCore. */
const app = Bayun.initialize({
  appId: bayunConfig.appId,
  appSecret: bayunConfig.appSecret,
  baseURL: bayunConfig.baseURL,
  serverPublicKey: bayunConfig.serverPublicKey,
  accounts: "single",
  staySignedIn: "optional",
});

/** @type {ReturnType<typeof app.session> | null} */
let session = null;
let adminRoot = null;

const loginPanel = document.getElementById("login-panel");
const cryptoPanel = document.getElementById("crypto-panel");
const adminPanel = document.getElementById("admin-panel");
const loginForm = document.getElementById("login-form");
const loginStatus = document.getElementById("login-status");
const cryptoStatus = document.getElementById("crypto-status");
const logoutBtn = document.getElementById("logout-btn");
const lockBtn = document.getElementById("lock-btn");
const unlockBtn = document.getElementById("unlock-btn");

function setStatus(el, message, type = "") {
  el.textContent = message;
  el.className = `status${type ? ` ${type}` : ""}`;
}

function showAuthenticatedUi(isAuthenticated) {
  loginPanel.classList.toggle("hidden", isAuthenticated);
  cryptoPanel.classList.toggle("hidden", !isAuthenticated);
  adminPanel.classList.toggle("hidden", !isAuthenticated);
  logoutBtn.classList.toggle("hidden", !isAuthenticated);
}

async function renderAdminComponent() {
  const rootEl = document.getElementById("bayun-admin-wrapper");
  if (!rootEl) {
    return;
  }

  if (!adminRoot) {
    adminRoot = createRoot(rootEl);
  }

  adminRoot.render(
    React.createElement(BayunFullApp, {
      session,
      useBayunNavigation: true,
      defaultPage: "Analytics",
    }),
  );
}

async function enterAuthenticated(nextSession) {
  session = nextSession;
  session.on("ended", () => {
    session = null;
    showAuthenticatedUi(false);
    setStatus(loginStatus, "Session ended.", "error");
    if (adminRoot) {
      adminRoot.unmount();
      adminRoot = null;
    }
  });

  showAuthenticatedUi(true);
  const label = session.account?.orgMemberId || session.id;
  setStatus(loginStatus, `Logged in as ${label}.`, "success");
  await renderAdminComponent();
}

/**
 * Lock / unlock run on the session handle. Do not pass sessionId — the handle supplies it.
 */
async function lockDemoText() {
  const plainText = document.getElementById("plain-text").value;
  const lockedTextEl = document.getElementById("locked-text");
  const unlockedTextEl = document.getElementById("unlocked-text");

  if (!session) {
    setStatus(cryptoStatus, "Not signed in.", "error");
    return;
  }

  try {
    const lockedText = await session.lockText({
      text: plainText,
      encryptionPolicy: Bayun.EncryptionPolicy.MEMBER,
      keyGenerationPolicy: null,
      groupId: "",
    });

    lockedTextEl.value = lockedText;
    unlockedTextEl.value = "";
    setStatus(cryptoStatus, "Text locked successfully.", "success");
  } catch (error) {
    console.error(error);
    setStatus(cryptoStatus, error?.message || String(error), "error");
  }
}

async function unlockDemoText() {
  const lockedText = document.getElementById("locked-text").value;
  const unlockedTextEl = document.getElementById("unlocked-text");

  if (!session) {
    setStatus(cryptoStatus, "Not signed in.", "error");
    return;
  }

  if (!lockedText) {
    setStatus(cryptoStatus, "Lock some text first.", "error");
    return;
  }

  try {
    const unlockedText = await session.unlockText({ lockedText });
    unlockedTextEl.value = unlockedText;
    setStatus(cryptoStatus, "Text unlocked successfully.", "success");
  } catch (error) {
    console.error(error);
    setStatus(cryptoStatus, error?.message || String(error), "error");
  }
}

/**
 * app.signIn replaces loginAgenticMember / loginUserMember.
 * Pass a passcode for an agentic member; omit it for a user member.
 * staySignedIn: true → persists until signOut (EXPLICIT_LOGOUT_MODE).
 */
async function loginAgenticMember(orgName, orgMemberId, passcode) {
  const existing = app.findAccount({ orgName, orgMemberId });
  if (existing) {
    await enterAuthenticated(app.session(existing.id));
    return;
  }

  try {
    const signedIn = await app.signIn({
      orgName,
      orgMemberId,
      passcode,
      autoCreateMember: true,
      staySignedIn: true,
    });
    await enterAuthenticated(signedIn);
  } catch (error) {
    if (error === Bayun.errors.ERROR_MEMBER_AUTHORIZATION_IS_PENDING) {
      setStatus(
        loginStatus,
        "Authorization pending. Create an app secret with Authorization role, or call app.authorizeMember, then sign in again.",
        "error",
      );
      throw error;
    }
    setStatus(loginStatus, error?.message || String(error), "error");
    throw error;
  }
}

async function logout() {
  if (!session) {
    return;
  }

  try {
    await session.signOut();
  } catch (error) {
    console.error(error);
  }

  session = null;
  showAuthenticatedUi(false);
  setStatus(loginStatus, "Logged out.", "success");
  setStatus(cryptoStatus, "");

  document.getElementById("locked-text").value = "";
  document.getElementById("unlocked-text").value = "";

  if (adminRoot) {
    adminRoot.unmount();
    adminRoot = null;
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const orgName = document.getElementById("org-name").value.trim();
  const orgMemberId = document.getElementById("org-member-id").value.trim();
  const passcode = document.getElementById("passcode").value;

  setStatus(loginStatus, "Logging in...");
  document.getElementById("login-btn").disabled = true;

  try {
    await loginAgenticMember(orgName, orgMemberId, passcode);
  } catch {
    // Status already set in loginAgenticMember.
  } finally {
    document.getElementById("login-btn").disabled = false;
  }
});

lockBtn.addEventListener("click", lockDemoText);
unlockBtn.addEventListener("click", unlockDemoText);
logoutBtn.addEventListener("click", logout);

// Restore a persisted account on reload (staySignedIn: true).
try {
  const restored = await app.restore();
  if (restored) {
    await enterAuthenticated(restored);
  }
} catch (error) {
  console.error("Could not restore session", error);
}

console.info("Bayun app initialized.", app);
