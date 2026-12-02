("use strict");
import { SFrame } from "./Client.js";
import { getRCRestClient, getBJRestClient } from "./AppRestUtility.js";
import {
  _loadAesKey,
  _loadEccPublicKey,
  _loadEccPrivateKey,
} from "./CryptManager.js";
import Qs from "qs";
import { eraseCookie } from "./cookies.js";
import { initBayunComponent, getBayunWrapper } from "./bayunDashIntegration.js";
import { accountLabel, createAccounts } from "./accounts.js";

// Loaded via <script> tags in index.html before the webpack bundle.
const Bayun = window.Bayun;
const io = window.io;
const adapter = window.adapter;

/* ==================== Variable Declaration Start ==================== */

// The page acts as one session: the one `app.restore()` or a sign-in returned (see currentSession
// below). Every Bayun operation goes through that handle, so none of them depends on which account
// another tab last pointed at.

const Constants = {
  DEFAULT_GROUP_NAME: "WebRTC Meeting Room",
  // Guest SFrame keys (injected by build-config.js).
  GUEST_GROUP_KEY: process.env.GUEST_GROUP_KEY,
  GUEST_GROUP_PUBLIC_KEY: process.env.GUEST_GROUP_PUBLIC_KEY,
  GUEST_GROUP_PRIVATE_KEY: process.env.GUEST_GROUP_PRIVATE_KEY,

  // Deployment-specific values, injected at build time by build-config.js.
  BAYUN_APP_ID: process.env.BAYUN_APP_ID,
  BAYUN_APP_SECRET: process.env.BAYUN_APP_SECRET,

  RC_AUTH_API: "/restapi/oauth/token",
  BJ_AUTH_API: "/oauth2/token#User",
  AUDIO_ENABLED: false,
  VIDEO_HEIGHT: 144,
  VIDEO_WIDTH: 256,

  BASE_URL: process.env.BAYUN_BASE_URL,

  // Where "Forgot Credentials?" opens (injected by build-config.js).
  DEV_PORTAL_URL: process.env.BAYUN_DEV_PORTAL_URL,

  BAYUN_SERVER_PUBLIC_KEY: process.env.BAYUN_SERVER_PUBLIC_KEY,
};

const ServerEvents = {
  JOIN: "join",
  START_CALL: "start_call",
  WEBRTC_OFFER: "webrtc_offer",
  WEBRTC_ANSWER: "webrtc_answer",
  WEBRTC_ICE_CANDIDATE: "webrtc_ice_candidate",
  MEETING_LEFT: "meeting_left",
  MEETING_END: "meeting_end",
  LEAVE_ROOM: "leave_room",
  ROOM_CREATED: "room_created",
  ROOM_JOINED: "room_joined",
  FULL_ROOM: "full_room",
};

const ErrorConstants = {
  MEMBER_ALREADY_EXISTS: "Member Already Exists",
  PASSCODES_MISMATCH: "Passcodes Do Not Match!",
  INVALID_EMAIL: "You have entered an invalid email address!",
  EMPTY_CREDENTIALS: "Email or Passcode Cannot be Empty",
  EMPTY_EMAIL: "Email Cannot be Empty",
  EMPTY_ORG_OR_MEMBER:
    "Organization name and member ID are required when custom registration is enabled.",
  PASSCODE_NOT_FOUND:
    "Agentic member login is required for this user. Enable Login Agentic Member.",
};

// Free public STUN servers provided by Google.
const iceServers = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" },
    { urls: "stun:stun3.l.google.com:19302" },
    { urls: "stun:stun4.l.google.com:19302" },
  ],
  encodedInsertableStreams: true, // Added
  forceEncodedVideoInsertableStreams: true, // Added
  forceEncodedAudioInsertableStreams: true, // Added
};

// From the Bayun SDK (window.Bayun); see BayunError.js / BayunErrorUserMessages.js
const BayunError = Bayun.errors;
const BayunErrorUserMessages = Bayun.errors.userMessages;

// App id and secret overrides from the settings popup, read before the app is created.
const DEFAULT_BAYUN_APP_ID = Constants.BAYUN_APP_ID;
const DEFAULT_BAYUN_APP_SECRET = Constants.BAYUN_APP_SECRET;
const storedAppId = localStorage.getItem("bayun_app_id");
const storedAppSecret = localStorage.getItem("bayun_app_secret");
if (storedAppId) Constants.BAYUN_APP_ID = storedAppId;
if (storedAppSecret) Constants.BAYUN_APP_SECRET = storedAppSecret;

// One app per page, created before anything touches Bayun: the SDK namespaces every storage key by
// appId. 'multiple' lets this demo hold several accounts and switch between them; "Keep Me Signed
// In" decides per sign-in whether an account persists ('optional').
const app = Bayun.initialize({
  appId: Constants.BAYUN_APP_ID,
  appSecret: Constants.BAYUN_APP_SECRET,
  baseURL: Constants.BASE_URL,
  serverPublicKey: Constants.BAYUN_SERVER_PUBLIC_KEY,
  accounts: "multiple",
  staySignedIn: "optional",
  devPortalURL: Constants.DEV_PORTAL_URL || undefined,
});
const accounts = createAccounts(app);

// WebRTC-specific overrides (Room wording vs generic Group messages)
const BayunErrorUserMessageOverrides = {
  [BayunError.ERROR_GROUP_DOES_NOT_EXIST]:
    "Room Does Not Exist / You are Not Added in ROOM",
  [BayunError.ERROR_MEMBER_DOESNT_BELONG_TO_GROUP]:
    "User is not a member of the specified Room Id.",
  [BayunError.ERROR_ENCRYPTION_FAILED]: "File could not be created.",
  [BayunError.ERROR_DECRYPTION_FAILED]: "File could not be opened.",
};

// UI Elements

// Containers
const roomSelectionContainer = document.querySelector(
  "#room-selection-container"
);
const videoChatContainer = document.querySelector("#video-chat-container");
const meetingRoomContainer = document.querySelector("#meeting-room");
const loginContainer = document.querySelector("#login-box");
const guestContainer = document.querySelector("#guest-container");
const registerContainer = document.querySelector("#register-container");
const authorizeContainer = document.querySelector("#authorize-container");
const passcodeContainer = document.querySelector("#passcode-container");
const registerPasscodeContainer = document.querySelector(
  "#register-passcode-container"
);
const registerConfirmPasscodeContainer = document.querySelector(
  "#register-confirm-passcode-container"
);

// View Elements
const roomIdContainer = document.querySelector("#room-id");
const orgNameContainer = document.querySelector(
  "#user-info div:first-child"
);
const instructions = document.querySelector("#instructions");

// Buttons
const joinButton = document.querySelector("#join-button");
const leaveMeetingButton = document.querySelector("#leave-meeting");
const createMeetingButton = document.querySelector("#create-meeting");
const joinMeetingButton = document.querySelector("#join-meeting");
const addMemberButton = document.querySelector("#add-member");
const addMemberSubmitButton = document.querySelector("#add-member-button");
const addMemberExplicitOrgMemberSection = document.querySelector(
  "#add-member-explicit-org-member-section"
);
const addMemberExplicitOrgMember = document.querySelector(
  "#add-member-explicit-org-member"
);
const addMemberExplicitFields = document.querySelector("#add-member-explicit-fields");
const addMemberOrgNameInput = document.querySelector("#add-member-org-name");
const addMemberMemberIdInput = document.querySelector("#add-member-member-id");
const closePopupButton = document.querySelector("#close-popup");
const loginButton = document.querySelector("#login-button");
const joinAsGuestButton = document.querySelector("#join-as-guest-button");
const linkToRegisterButton = document.querySelector("#link-to-register-button");
const linkToAuthorizeButton = document.querySelector("#link-to-authorize-button");
const registerButton = document.querySelector("#register-button");
const authorizeMemberButton = document.querySelector("#authorize-member-button");
const closeInstructionsButton = document.querySelector("#close-instructions");
const openInstructionsButton = document.querySelector("#instructions-link");

// Back Buttons
const backToLoginButton = document.querySelector("#back-to-login");
const backToMeetingRoomButton = document.querySelector("#back-to-meeting-room");
const backFromRegisterButton = document.querySelector("#back-from-register");
const backFromAuthorizeButton = document.querySelector("#back-from-authorize");

// Show Passcode Buttons
const showPasscodeButton = document.querySelector("#show-passcode");
const showRegisterPasscodeButton = document.querySelector(
  "#show-register-passcode"
);
const showRegisterPasscodeConfirmButton = document.querySelector(
  "#show-register-passcode-confirm"
);

// Inputs
const roomInput = document.querySelector("#room-input");
const username = document.querySelector("#username");
const passcode = document.querySelector("#passcode");
const memberUsername = document.querySelector("#member-username");
const guestRoomInput = document.querySelector("#guest-room-input");
const email = document.querySelector("#email");
const registerPasscode = document.querySelector("#register-passcode");
const registerPasscodeConfirm = document.querySelector(
  "#register-passcode-confirm"
);

const loginAgenticMember = document.querySelector("#login-agentic-member");
const keepLoggedIn = document.querySelector("#keep-loggedIn");
const registerKeepLoggedIn = document.querySelector("#register-keep-loggedIn");
const registerAgenticMember = document.querySelector(
  "#register-agentic-member"
);
const registerVerification = document.querySelector("#register-verification");
const registerExplicitOrgMemberSection = document.querySelector(
  "#register-explicit-org-member-section"
);
const registerExplicitOrgMember = document.querySelector(
  "#register-explicit-org-member"
);
const registerExplicitFields = document.querySelector("#register-explicit-fields");
const registerOrgNameInput = document.querySelector("#register-org-name");
const registerMemberIdInput = document.querySelector("#register-member-id");
const loginExplicitOrgMemberSection = document.querySelector(
  "#login-explicit-org-member-section"
);
const loginExplicitOrgMember = document.querySelector(
  "#login-explicit-org-member"
);
const loginExplicitFields = document.querySelector("#login-explicit-fields");
const loginOrgNameInput = document.querySelector("#login-org-name");
const loginMemberIdInput = document.querySelector("#login-member-id");
const authorizeOrgNameInput = document.querySelector("#authorize-org-name");
const authorizeOrgMemberIdInput = document.querySelector(
  "#authorize-org-member-id"
);

// Default to user member login/register: hide passcode fields initially
if (passcodeContainer) {
  passcodeContainer.classList.add("hidden");
}
if (registerPasscodeContainer && registerConfirmPasscodeContainer) {
  registerPasscodeContainer.classList.add("hidden");
  registerConfirmPasscodeContainer.classList.add("hidden");
}

// Components
const localVideoComponent = document.querySelector("#my-video");
const banner = document.querySelector("#banner");
const addMemberPopup = document.querySelector("#add-member-popup");

// Variables.
let connections = new Map();
let remoteVideos = new Map();

// Socket.IO's path is absolute ("/socket.io" by default), so derive it from the page's location
// to keep working behind a path prefix (e.g. /webrtc/socket.io).
const socket = io({ path: new URL("socket.io", document.baseURI).pathname });
const mediaConstraints = {
  audio: Constants.AUDIO_ENABLED,
  video: { width: Constants.VIDEO_WIDTH, height: Constants.VIDEO_HEIGHT },
};

let senderClient; //Sframe Client
let sharedKey; //CryptoKeyObject
let keyPair; //ECC Key Pair
let localStream;
let roomId = null;
let isRoomCreator = false;
let myCallerId;
let isAuthenticatedParticipant = false;

// Check for stream support
const supportsInsertableStreamsLegacy =
  !!RTCRtpSender.prototype.createEncodedVideoStreams;
const supportsInsertableStreams = !!RTCRtpSender.prototype.createEncodedStreams;

if (!(supportsInsertableStreams || supportsInsertableStreamsLegacy)) {
  banner.innerText =
    "Your browser does not support Insertable Streams. " +
    "Please use google chrome browser to use this application.";
  if (adapter.browserDetails.browser === "chrome") {
    banner.innerHTML =
      "To be able to use this application enable Experimental Web Platform features from <span style='font-weight: bold;'>chrome://flags/#enable-experimental-web-platform-features</span>.";
  }
  // loginButton.disabled = true;
  // linkToRegisterButton.disabled = true;
  // joinAsGuestButton.disabled = true;
}

/* ===================== Event Listeners Start ==================== */

/**
 * The session this page was built for, from `app.restore()` or a sign-in, or null when signed out.
 * Other tabs can end it; when they do, the page reloads (see onSessionEnded below).
 */
let currentSession = null;

// Set while this page itself ends or replaces the session, so the end it causes is not handled
// twice: the page reloads on its own once the operation finishes.
let signInInProgress = false;
let signingOut = false;

/** Cookies this app used before accounts were per tab. Nothing reads them now. */
function eraseLegacySessionCookies() {
  eraseCookie("sessionId");
  eraseCookie("localStorageMode");
  eraseCookie("orgMemberId");
  eraseCookie("localStorageEncryptionMode");
}

/**
 * Resets the page after a sign-in or registration that failed. Logs nothing out: the SDK points the
 * tab at a session only once it has signed in, so the tab is still on the account it was on before
 * (or on none), and the SDK ends the failed attempt itself.
 */
function clearSessionData() {
  if (accounts.isAdding()) {
    accounts.returnToPrevious();
  }
  eraseLegacySessionCookies();
  isAuthenticatedParticipant = false;
}

const isInCall = () => !videoChatContainer.classList.contains("hidden");

const loginTitle = document.getElementById("login-title");
const addAccountBanner = document.getElementById("add-account-banner");
const addAccountCurrent = document.getElementById("add-account-current");
const addAccountCancelButton = document.getElementById("add-account-cancel");

const accountMenu = accounts.initMenu({
  currentSession: () => currentSession,
  isInCall,
  onAddAccount: () => {
    // Reload into the add screen rather than rearranging this page, which has the current
    // account's dashboard mounted.
    if (accounts.startAdd(currentSession)) {
      location.reload();
    }
  },
  onLogout: () => logoutActiveAccount(),
  onLogoutAll: () => logoutAllAccounts(),
});

/** Set when the session ended during a call, so the reload waits for the call to finish. */
let sessionEndPending = false;

// Any end of this page's session: an expiry, a sign-out or replacement in another tab, or the SDK
// finding its state unreadable. Without this the page simply stopped working: spinners that never
// finished and requests that quietly 401ed. Mid-call, the call finishes first: the reload would
// drop it. Another account ending only changes the menu, through onAccountsChanged.
app.onSessionEnded(({ session }) => {
  if (session.id !== currentSession?.id || signInInProgress || signingOut) {
    return;
  }
  if (isInCall()) {
    sessionEndPending = true;
    return;
  }
  location.reload();
});

app.onAccountsChanged(() => accountMenu.refresh());

// The menu hides for the length of a call, and a session end that arrived mid-call is applied once
// the call ends. Watching the call screen catches every way in and out of a call.
new MutationObserver(() => {
  accountMenu.refresh();
  if (!isInCall() && sessionEndPending) {
    sessionEndPending = false;
    location.reload();
  }
}).observe(videoChatContainer, { attributes: true, attributeFilter: ["class"] });

addAccountCancelButton.addEventListener("click", () => {
  accounts.cancelAdd();
  location.reload();
});

/** The sign-in screen, set up for adding an account while staying signed in to the current one. */
function showAddAccountScreen() {
  loginTitle.textContent = "Add Account";
  addAccountCurrent.textContent = accounts.returnLabel() || "your current account";
  addAccountBanner.classList.remove("hidden");
  loginContainer.classList.remove("hidden");
  // Registering is offered too: a second account does not have to already exist, and registration
  // runs on a brand-new session, so it never disturbs the account being added from.
  linkToRegisterButton.classList.remove("hidden");
  // Authorizing stays on the signed-out screen, where it belongs to no account.
  linkToAuthorizeButton.classList.add("hidden");
  guestContainer.classList.add("hidden");
  openInstructionsButton.classList.add("hidden");
  meetingRoomContainer.classList.add("hidden");
}

/** Shows the meeting room as `session`. */
function enterApp(session) {
  currentSession = session;
  isAuthenticatedParticipant = true;
  orgNameContainer.classList.remove("hidden");
  loginContainer.classList.add("hidden");
  registerContainer.classList.add("hidden");
  guestContainer.classList.add("hidden");
  roomSelectionContainer.classList.add("hidden");
  openInstructionsButton.classList.add("hidden");
  authorizeContainer.classList.add("hidden");
  meetingRoomContainer.classList.remove("hidden");
  username.value = "";
  passcode.value = "";
  initBayunComponent(() => currentSession, app);
  accountMenu.refresh();
}

/** Logs out of this page's account, moving to another signed-in account if there is one. */
async function logoutActiveAccount() {
  const leaving = currentSession;
  signingOut = true;
  if (leaving) {
    try {
      await leaving.signOut();
    } catch (error) {
      console.error("Failed to sign out of the Bayun session:", error);
    }
  }
  const next = accounts.nextAfter(leaving?.id);
  if (next) {
    app.session(next.id).makeCurrent();
  }
  eraseLegacySessionCookies();
  location.reload();
}

async function logoutAllAccounts() {
  addLoadMask();
  signingOut = true;
  try {
    await app.signOutAll();
  } catch (error) {
    // The SDK keeps local state when the server could not end the accounts, so the user is still
    // signed in. Say so rather than showing a signed-out screen.
    signingOut = false;
    removeLoadMask();
    console.error(error);
    window.alert("Could not log out of all accounts. You are still signed in; please try again.");
    return;
  }
  eraseLegacySessionCookies();
  location.reload();
}

window.onload = async () => {
  if (accounts.isAdding()) {
    // A reload mid-add can leave the tab on the unfinished attempt; stand on the previous account.
    accounts.returnToPrevious();
    showAddAccountScreen();
    updateSettingsIconVisibility();
    accountMenu.refresh();
    return;
  }

  // The tab's account, checked with the server first. A session the server has forgotten (an
  // expiry, or a completed lockbox transfer, which ends the source member's sessions) comes back
  // null with its keys cleared. One the server could not be asked about is kept: failing to reach
  // the server must not sign anyone out.
  const session = await app.restore();
  if (session) {
    enterApp(session);
  } else {
    // A tab that has not chosen an account (a new tab, or a duplicate in a browser that does not
    // copy sessionStorage) offers the accounts already signed in here. No sign-in needed.
    accounts.showChooser(() => location.reload());
  }
  accountMenu.refresh();
};

openInstructionsButton.addEventListener("click", () => {
  instructions.classList.remove("hidden");
  openInstructionsButton.blur();
});

closeInstructionsButton.addEventListener("click", () => {
  instructions.classList.add("hidden");
});

// Settings popup
const settingsIcon = document.getElementById("settings-icon");
const settingsPopup = document.getElementById("settings-popup");
const settingsClose = document.getElementById("settings-close");
const settingsAppId = document.getElementById("settings-app-id");
const settingsAppSecret = document.getElementById("settings-app-secret");
const settingsResetDefaults = document.getElementById("settings-reset-defaults");
const settingsSave = document.getElementById("settings-save");

function updateSettingsIconVisibility() {
  const showOnAuthScreens =
    !loginContainer.classList.contains("hidden") ||
    !registerContainer.classList.contains("hidden") ||
    !authorizeContainer.classList.contains("hidden");
  settingsIcon.classList.toggle("hidden", !showOnAuthScreens);
  if (!showOnAuthScreens) {
    settingsPopup.classList.add("hidden");
  }
}

const settingsVisibilityObserver = new MutationObserver(
  updateSettingsIconVisibility
);
settingsVisibilityObserver.observe(loginContainer, {
  attributes: true,
  attributeFilter: ["class"],
});
settingsVisibilityObserver.observe(registerContainer, {
  attributes: true,
  attributeFilter: ["class"],
});
settingsVisibilityObserver.observe(authorizeContainer, {
  attributes: true,
  attributeFilter: ["class"],
});

settingsAppId.value = Constants.BAYUN_APP_ID;
settingsAppSecret.value = Constants.BAYUN_APP_SECRET;
updateSettingsIconVisibility();

settingsIcon.addEventListener("click", () => {
  settingsPopup.classList.remove("hidden");
});

settingsClose.addEventListener("click", () => {
  settingsPopup.classList.add("hidden");
});

settingsPopup.addEventListener("click", (e) => {
  if (e.target === settingsPopup) settingsPopup.classList.add("hidden");
});

// The app is created once per page with the app id and secret it was given, so new settings take
// effect on a reload.
settingsResetDefaults.addEventListener("click", () => {
  localStorage.setItem("bayun_app_id", DEFAULT_BAYUN_APP_ID);
  localStorage.setItem("bayun_app_secret", DEFAULT_BAYUN_APP_SECRET);
  location.reload();
});

settingsSave.addEventListener("click", () => {
  const newAppId = settingsAppId.value.trim();
  const newAppSecret = settingsAppSecret.value.trim();
  if (!newAppId || !newAppSecret) {
    alert("Both App ID and App Secret are required.");
    return;
  }
  localStorage.setItem("bayun_app_id", newAppId);
  localStorage.setItem("bayun_app_secret", newAppSecret);
  location.reload();
});

/** Back to the start: the session is over, and the reload shows the sign-in or account chooser. */
function showLoginScreen() {
  location.reload();
}

backToLoginButton.addEventListener("click", () => {
  logoutActiveAccount();
});

backToMeetingRoomButton.addEventListener("click", () => {
  meetingRoomContainer.classList.remove("hidden");
  roomSelectionContainer.classList.add("hidden");
  roomInput.value = "";
  // Show bayun-admin-wrapper when going back to meeting room
  const wrapper = getBayunWrapper();
  if (wrapper) wrapper.classList.remove("hidden");
});

backFromRegisterButton.addEventListener("click", () => {
  returnToLoginScreen();
});

function returnToLoginFromAuthorize() {
  authorizeContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
  guestContainer.classList.remove("hidden");
  openInstructionsButton.classList.remove("hidden");
  authorizeOrgNameInput.value = "";
  authorizeOrgMemberIdInput.value = "";
}

backFromAuthorizeButton.addEventListener("click", () => {
  returnToLoginFromAuthorize();
});

leaveMeetingButton.addEventListener("click", async () => {
  sharedKey = null;
  if (isRoomCreator) {
    try {
      if (isAuthenticatedParticipant) {
        await currentSession.deleteGroup({ groupId: roomId });
      }
    } catch (error) {
      console.error(error);
      displayBayunError(error);
    }
    socket.emit(ServerEvents.MEETING_END, roomId);
  } else {
    socket.emit(ServerEvents.MEETING_LEFT, roomId);
  }

  if (isAuthenticatedParticipant) {
    meetingRoomContainer.classList.remove("hidden");
    videoChatContainer.classList.add("hidden");
    // Show bayun-admin-wrapper when returning to meeting room after leaving meeting
    const wrapper = getBayunWrapper();
    if (wrapper) wrapper.classList.remove("hidden");
  } else {
    loginContainer.classList.remove("hidden");
    guestContainer.classList.remove("hidden");
    openInstructionsButton.classList.remove("hidden");
    meetingRoomContainer.classList.add("hidden");
    videoChatContainer.classList.add("hidden");
    roomSelectionContainer.classList.add("hidden");
  }

  roomIdContainer.innerHTML = "";
  const localVideoStream = localVideoComponent.srcObject;
  const localTracks = localVideoStream.getTracks();
  localTracks.forEach((track) => track.stop());
  localVideoComponent.srcObject = null;
  Object.values(connections).forEach((value) => {
    value.close();
  });
  Object.values(remoteVideos).forEach((value) => {
    value.srcObject = null;
    value.remove();
  });
  remoteVideos = new Map();
  connections = new Map();
  // window.location.reload();
  roomId = null;
});

window.addEventListener("beforeunload", () => {
  if (roomId !== null) {
    if (isRoomCreator) {
      socket.emit(ServerEvents.MEETING_END, roomId);
    } else {
      socket.emit(ServerEvents.MEETING_LEFT, roomId);
    }
  }
});

linkToRegisterButton.addEventListener("click", () => {
  loginContainer.classList.add("hidden");
  guestContainer.classList.add("hidden");
  openInstructionsButton.classList.add("hidden");
  registerContainer.classList.remove("hidden");
});

linkToAuthorizeButton.addEventListener("click", () => {
  loginContainer.classList.add("hidden");
  guestContainer.classList.add("hidden");
  openInstructionsButton.classList.add("hidden");
  registerContainer.classList.add("hidden");
  authorizeContainer.classList.remove("hidden");
});

showPasscodeButton.addEventListener("click", () => {
  toggleEyeIcon(showPasscodeButton);
  togglePasscode(passcode);
});

showRegisterPasscodeButton.addEventListener("click", () => {
  toggleEyeIcon(showRegisterPasscodeButton);
  togglePasscode(registerPasscode);
});

showRegisterPasscodeConfirmButton.addEventListener("click", () => {
  toggleEyeIcon(showRegisterPasscodeConfirmButton);
  togglePasscode(registerPasscodeConfirm);
});

loginButton.addEventListener("click", async () => {
  const usernameValue = username.value;
  // Checkbox enables agentic member login. Default (unchecked) is user member login.
  if (loginExplicitOrgMember.checked) {
    if (
      loginOrgNameInput.value.trim() === "" ||
      loginMemberIdInput.value.trim() === ""
    ) {
      window.alert(ErrorConstants.EMPTY_ORG_OR_MEMBER);
      return false;
    }
    if (loginAgenticMember.checked && passcode.value.trim() === "") {
      window.alert(ErrorConstants.EMPTY_CREDENTIALS);
      return false;
    }
  } else if (loginAgenticMember.checked) {
    if (usernameValue.trim() === "" || passcode.value.trim() === "") {
      window.alert(ErrorConstants.EMPTY_CREDENTIALS);
      return false;
    }
  } else {
    if (usernameValue.trim() === "") {
      window.alert(ErrorConstants.EMPTY_EMAIL);
      return false;
    }
  }

  let autoCreate = false;
  let orgName;
  let orgMemberId;
  let orgCredentials;
  orgNameContainer.classList.add("hidden");

  if (usernameValue.includes("$")) {
    // For RC and BJ Accounts
    autoCreate = true;
    const loginIdParts = usernameValue.split("$");

    const orgPrefix = loginIdParts[0];
    const loginId = loginIdParts[1];

    orgCredentials = getOrgCredentials(loginId);
    if (!orgCredentials) {
      return;
    }

    if (orgPrefix === "RC") {
      if (loginId.includes("#")) {
        //Parse # separated RC phone number and extension. E.g loginId is 16503962776#101
        orgName = orgCredentials[0];
        orgMemberId = orgCredentials[1];
        orgNameContainer.textContent = orgName;
      } else {
        //For RC authentication with email, extension i.e orgMemberId should be null.
        //E.g usernameValue is RC$email_address, loginId = email_address
        orgName = loginId; //orgCredentials[1];
      }

      try {
        await authenticateWithRC(
          orgName,
          orgMemberId,
          passcode.value
        );
      } catch (error) {
        showError(error, orgPrefix, "RingCentral Authentication Failed.");
        return;
      }
    } else if (orgPrefix === "BJ") {
      orgName = loginId;
      try {
        await authenticateWithBJ(orgName, passcode.value);
      } catch (error) {
        showError(error, orgPrefix, "BlueJeans Authentication Failed.");
        return;
      }
    } else {
      window.alert("Invalid Login Id");
      return;
    }

    if (!orgMemberId) {
      //If RC/BJ authentication is done with email,
      orgName = orgCredentials[0];
      orgMemberId = orgCredentials[1];
    }
  } else if (loginExplicitOrgMember.checked) {
    orgName = loginOrgNameInput.value.trim();
    orgMemberId = loginMemberIdInput.value.trim();
    if (orgName === "" || orgMemberId === "") {
      window.alert(ErrorConstants.EMPTY_ORG_OR_MEMBER);
      return false;
    }
  } else {
    orgMemberId = usernameValue;
    orgCredentials = getOrgCredentials(usernameValue);
    if (!orgCredentials) {
      return;
    }
    orgName = orgCredentials[0];
    orgMemberId = orgCredentials[1];
    if (usernameValue.includes("#")) {
      orgNameContainer.textContent = orgName;

      // User member login is not allowed for this type of user
      if (!loginAgenticMember.checked) {
        window.alert(ErrorConstants.PASSCODE_NOT_FOUND);
        return;
      }
    }
  }

  if (switchedToSignedInAccount(orgName, orgMemberId)) {
    return;
  }

  await runSignIn(
    () =>
      app.signIn({
        orgName,
        orgMemberId,
        // A passcode signs in an agentic member; without one, a user member.
        passcode: loginAgenticMember.checked ? passcode.value : undefined,
        autoCreateMember: autoCreate,
        staySignedIn: keepLoggedIn.checked,
      }),
    onLoginFailure,
  );
});

function updateLoginUsernameInputState() {
  if (!username || !loginAgenticMember || !loginExplicitOrgMember) {
    return;
  }
  // When explicit org/member is set, username/email is not used.
  username.disabled = loginExplicitOrgMember.checked;

  if (loginExplicitOrgMember.checked) {
    // chop email and fill in org name and member id
    const usernameParts = username.value.split("@");
    if (usernameParts.length > 1) {
      loginOrgNameInput.value = usernameParts[1];
      loginMemberIdInput.value = username.value.trim();
    }
  }
}

/**
 * Runs one sign-in or registration and enters the app as the session it resolves to. The SDK's own
 * dialogs collect the credentials, above the load mask. A rejection ends the attempt, a dismissed
 * dialog included.
 */
async function runSignIn(start, onFailure) {
  addLoadMask();
  signInInProgress = true;
  try {
    const session = await start();
    if (accounts.isAdding()) {
      // The page still has the previous account's dashboard mounted; rebuild it for this one.
      accounts.finishAdd();
      location.reload();
      return;
    }
    enterApp(session);
  } catch (error) {
    onFailure(error);
  } finally {
    signInInProgress = false;
    removeLoadMask();
  }
}

/**
 * Offers the account already signed in as this member, instead of signing in again.
 *
 * @returns {boolean} whether the tab switched to it. Declining carries on with the sign-in, and the
 *   SDK then signs the older copy out: one session per member.
 */
function switchedToSignedInAccount(orgName, orgMemberId) {
  const existing = app.findAccount({ orgName, orgMemberId });
  if (!existing || !window.confirm(`Already signed in as ${accountLabel(existing)}. Switch to it?`)) {
    return false;
  }
  app.session(existing.id).makeCurrent();
  accounts.finishAdd();
  location.reload();
  return true;
}

const onLoginFailure = (error) => {
  // Nothing to log out: the failed attempt never became this tab's account, and the SDK ends it.
  clearSessionData();
  displayBayunError(error);
  console.error(error);
};

async function authenticateWithRC(_username, _extension, _passcode) {
  const restClient = getRCRestClient();
  addLoadMask();
  const params = {
    grant_type: "passcode",
    username: _username,
    extension: _extension,
    passcode: _passcode,
  };
  const rcAuthResponse = await restClient.post(
    Constants.RC_AUTH_API,
    Qs.stringify(params)
  );
  removeLoadMask();
  console.log(rcAuthResponse);
}

async function authenticateWithBJ(_username, _passcode) {
  const restClient = getBJRestClient();
  addLoadMask();
  const params = {
    grant_type: "passcode",
    username: _username,
    passcode: _passcode,
  };
  const bjAuthResponse = await restClient.post(Constants.BJ_AUTH_API, params);
  removeLoadMask();
  console.log(bjAuthResponse);
}

function showError(error, orgPrefix, default_message) {
  removeLoadMask();
  if (!error.response) {
    window.alert(error);
  } else if (error.response.data.error_description) {
    window.alert(error.response.data.error_description);
  } else if (orgPrefix === "BJ" && error.response.status === 401) {
    window.alert(default_message + " Invalid Credentials.");
  } else {
    window.alert(default_message);
  }
}

registerButton.addEventListener("click", async () => {
  try {
    // Checkbox enables agentic member registration. Default (unchecked) is user member registration.
    if (registerAgenticMember.checked) {
      if (registerExplicitOrgMember.checked) {
        if (
          registerOrgNameInput.value.trim() === "" ||
          registerMemberIdInput.value.trim() === "" ||
          registerPasscode.value.trim() === "" ||
          registerPasscodeConfirm.value.trim() === ""
        ) {
          alert(ErrorConstants.EMPTY_CREDENTIALS);
          return false;
        }
      } else {
        if (
          email.value.trim() === "" ||
          registerPasscode.value.trim() === "" ||
          registerPasscodeConfirm.value.trim() === ""
        ) {
          alert(ErrorConstants.EMPTY_CREDENTIALS);
          return false;
        }
      }

      if (registerPasscode.value !== registerPasscodeConfirm.value) {
        alert(ErrorConstants.PASSCODES_MISMATCH);
        return false;
      }
    } else {
      if (email.value.trim() === "") {
        window.alert(ErrorConstants.EMPTY_EMAIL);
        return false;
      }
    }

    if (
      !registerExplicitOrgMember.checked &&
      !isValidEmail(email.value)
    ) {
      alert(ErrorConstants.INVALID_EMAIL);
      email.focus();
      return false;
    }

    let orgName;
    let orgMemberIdForRegister;

    if (registerAgenticMember.checked) {
      if (registerExplicitOrgMember.checked) {
        orgName = registerOrgNameInput.value.trim();
        orgMemberIdForRegister = registerMemberIdInput.value.trim();
        if (orgName === "" || orgMemberIdForRegister === "") {
          window.alert(ErrorConstants.EMPTY_ORG_OR_MEMBER);
          return false;
        }
      } else {
        orgName = getOrgName(email.value);
        orgMemberIdForRegister = email.value;
      }
    } else if (registerExplicitOrgMember.checked) {
      orgName = registerOrgNameInput.value.trim();
      orgMemberIdForRegister = registerMemberIdInput.value.trim();
      if (orgName === "" || orgMemberIdForRegister === "") {
        window.alert(ErrorConstants.EMPTY_ORG_OR_MEMBER);
        return false;
      }
    } else {
      orgName = getOrgName(email.value);
      orgMemberIdForRegister = email.value;
    }

    await runSignIn(
      () =>
        app.register({
          orgName,
          orgMemberId: orgMemberIdForRegister,
          // A passcode registers an agentic member; without one, a user member.
          ...(registerAgenticMember.checked
            ? { passcode: registerPasscode.value }
            : {
                email: email.value,
                isOrgOwnedEmail: true,
                // The SDK's own email code dialog.
                verifyEmail: Boolean(registerVerification?.checked),
              }),
          staySignedIn: registerKeepLoggedIn.checked,
        }),
      onRegisterFailure,
    );
  } catch (error) {
    // An async listener that rejects produces an unhandled rejection and nothing else: the
    // button clears, no message appears, and the form looks inert. Surface it instead.
    removeLoadMask();
    console.error(error);
    displayBayunError(error);
  }
});

function updateRegisterEmailInputState() {
  if (!email || !registerAgenticMember || !registerExplicitOrgMember) {
    return;
  }
  // For agentic member registration with explicit org/member, email is not used.
  email.disabled = registerAgenticMember.checked && registerExplicitOrgMember.checked;
  if (registerExplicitOrgMember.checked) {
    // chop email and fill in org name and member id

    const emailParts = email.value.split("@");
    console.log("emailParts: ", emailParts);
    if (emailParts.length > 1) {
      registerOrgNameInput.value = emailParts[1];
      registerMemberIdInput.value = email.value.trim();
    }
  }
}

/**
 * Registration reached the server but the member still needs an admin.
 *
 * Distinguished from a real registration failure because the credentials ARE set: security
 * questions and passphrase were stored before this error was raised. Re-registering cannot
 * succeed ("Member Already Exist") and re-running the credential dialog would mint a second user
 * key pair, so the only correct next step is to approve the member and then log in.
 */
const isPendingApprovalError = (error) =>
  error === BayunError.ERROR_MEMBER_NOT_APPROVED_YET ||
  error === BayunError.ERROR_LINK_USER_MEMBER_ON_ADMIN;

/**
 * Back from the register form to the sign-in card.
 *
 * Mid-add, that is the Add Account card — not the signed-out screen, whose guest and instructions
 * options belong to a browser with nobody signed in.
 */
function returnToLoginScreen() {
  registerContainer.classList.add("hidden");
  email.value = "";
  registerPasscode.value = "";
  registerPasscodeConfirm.value = "";
  if (accounts.isAdding()) {
    showAddAccountScreen();
    return;
  }
  loginContainer.classList.remove("hidden");
  guestContainer.classList.remove("hidden");
  openInstructionsButton.classList.remove("hidden");
}

const onRegisterFailure = (error) => {
  console.log("onRegisterFailure", error);
  clearSessionData();
  console.error(error);

  if (isPendingApprovalError(error)) {
    // Leaving the registration form up here is what stranded the user: the form's only action
    // re-registers, which now fails as a duplicate, so the page appeared frozen until a reload.
    returnToLoginScreen();
    window.alert(
      "Your credentials are saved, but this member needs admin approval before login works.\n\n" +
        "1. Ask your org admin to approve you in Members.\n" +
        "2. Come back and log in (do not register again).",
    );
    return;
  }

  displayBayunError(error);
};

const MEMBER_AUTHORIZED_RELOGIN_MESSAGE =
  "The member is authorized. Log in again to continue.";

authorizeMemberButton.addEventListener("click", async () => {
  const orgName = authorizeOrgNameInput.value.trim();
  const orgMemberId = authorizeOrgMemberIdInput.value.trim();
  if (!orgName || !orgMemberId) {
    window.alert(ErrorConstants.EMPTY_ORG_OR_MEMBER);
    return;
  }

  addLoadMask();
  try {
    // Runs on a short attempt of its own, so no account needs to be signed in.
    await app.authorizeMember({ orgName, orgMemberId });
    removeLoadMask();
    window.alert(MEMBER_AUTHORIZED_RELOGIN_MESSAGE);
    returnToLoginFromAuthorize();
  } catch (error) {
    removeLoadMask();
    displayBayunError(error);
    console.error(error);
  }
});

createMeetingButton.addEventListener("click", async () => {
  try {
    addLoadMask();
    const group = await currentSession.createGroup({
      groupName: Constants.DEFAULT_GROUP_NAME,
      groupType: Bayun.GroupType.PRIVATE,
    });
    removeLoadMask();
    roomId = group.groupId;

    roomIdContainer.innerHTML = "Room: " + roomId;
    socket.emit(ServerEvents.JOIN, roomId);
    meetingRoomContainer.classList.add("hidden");
    roomSelectionContainer.classList.add("hidden");
    videoChatContainer.classList.remove("hidden");
  } catch (error) {
    removeLoadMask();
    console.error(error);
    displayBayunError(error);
    if (error === BayunError.ERROR_REAUTHENTICATION_NEEDED) {
      showLoginScreen();
    }
  }
});

joinMeetingButton.addEventListener("click", () => {
  meetingRoomContainer.classList.add("hidden");
  roomSelectionContainer.classList.remove("hidden");
  // Keep bayun-admin-wrapper available inside modal while selecting components
});

joinAsGuestButton.addEventListener("click", async () => {
  const guestRoomId = guestRoomInput.value;
  if (guestRoomId === "") {
    alert("Please provide the Room Id");
    return;
  }
  if (
    !Constants.GUEST_GROUP_KEY ||
    !Constants.GUEST_GROUP_PUBLIC_KEY ||
    !Constants.GUEST_GROUP_PRIVATE_KEY ||
    String(Constants.GUEST_GROUP_KEY).startsWith("YOUR_")
  ) {
    window.alert(
      "Guest mode is not configured. Set GUEST_GROUP_* in build-config.js or as environment variables, then rebuild."
    );
    return;
  }

  try {
    isAuthenticatedParticipant = false;
    roomId = guestRoomId;
    roomIdContainer.innerHTML = "Room Id: " + roomId;
    sharedKey = await _loadAesKey(Constants.GUEST_GROUP_KEY);
    const publicKey = await _loadEccPublicKey(Constants.GUEST_GROUP_PUBLIC_KEY);
    const privateKey = await _loadEccPrivateKey(
      Constants.GUEST_GROUP_PRIVATE_KEY
    );
    keyPair = { publicKey, privateKey };

    await socket.emit(ServerEvents.JOIN, roomId);

    loginContainer.classList.add("hidden");
    guestContainer.classList.add("hidden");
    meetingRoomContainer.classList.add("hidden");
    roomSelectionContainer.classList.add("hidden");
    openInstructionsButton.classList.add("hidden");
    videoChatContainer.classList.remove("hidden");

    guestRoomInput.value = "";
  } catch (error) {
    roomId = null;
    roomIdContainer.innerHTML = "";
    console.error(error);
    window.alert(
      "Could not join as guest. Check guest key configuration and try again."
    );
  }
});

joinButton.addEventListener("click", async () => {
  const room = roomInput.value;
  // room is group name in case of create meeting
  // room is group id in case of join meeting
  if (room === "") {
    alert("Please provide the Room Id");
  } else {
    if (isAuthenticatedParticipant) {
      try {
        if (
          await currentSession.getGroupById({ groupId: room })
        ) {
          await getGroupKeyById(room);
        } else {
          console.log("Room Does Not Exist");
        }
      } catch (error) {
        console.error(error);
        alert(error);
      }
    } else {
      if (
        !Constants.GUEST_GROUP_KEY ||
        String(Constants.GUEST_GROUP_KEY).startsWith("YOUR_")
      ) {
        window.alert(
          "Guest mode is not configured. Set GUEST_GROUP_KEY in build-config.js or as an environment variable, then rebuild."
        );
        return;
      }
      sharedKey = await _loadAesKey(Constants.GUEST_GROUP_KEY);
    }

    if (sharedKey) {
      try {
        console.log("room created");
        roomId = room;
        roomIdContainer.innerHTML = "Room Id: " + roomId;

        roomSelectionContainer.classList.add("hidden");
        guestContainer.classList.add("hidden");
        videoChatContainer.classList.remove("hidden");
        roomInput.value = "";
        socket.emit(ServerEvents.JOIN, roomId);
      } catch (error) {
        console.log(error);
        if (error.response) {
          console.log(error.response.data);
          window.alert(error.response.data);
        } else {
          window.alert(error);
        }
      }
    }
  }
});

function updateAddMemberUsernameInputState() {
  if (!memberUsername || !addMemberExplicitOrgMember) {
    return;
  }
  memberUsername.disabled = addMemberExplicitOrgMember.checked;
  if (addMemberExplicitOrgMember.checked) {
    const usernameParts = memberUsername.value.split("@");
    if (usernameParts.length > 1) {
      addMemberOrgNameInput.value = usernameParts[1];
      addMemberMemberIdInput.value = memberUsername.value.trim();
    }
  }
}

addMemberButton.addEventListener("click", () => {
  addMemberPopup.classList.remove("hidden");
});


if (addMemberExplicitOrgMember && addMemberExplicitFields) {
  addMemberExplicitOrgMember.addEventListener("change", (e) => {
    if (e.target.checked) {
      addMemberExplicitFields.classList.remove("hidden");
    } else {
      addMemberExplicitFields.classList.add("hidden");
    }
    updateAddMemberUsernameInputState();
  });
}

addMemberSubmitButton.addEventListener("click", async () => {

  let orgName;
  let orgMemberId;
  if (addMemberExplicitOrgMember.checked) {
    orgName = addMemberOrgNameInput.value;
    orgMemberId = addMemberMemberIdInput.value;
  } else {
    const username = memberUsername.value;
    let orgCredentials = getOrgCredentials(username);
    if (!orgCredentials) {
      return;
    }
    orgName = orgCredentials[0];
    orgMemberId = orgCredentials[1];
  }

  console.log("add member to group id : " + roomId);
  addLoadMask();
  try {
    await currentSession.addParticipantToGroup({
      groupId: roomId,
      orgMemberId: orgMemberId,
      orgName: orgName,
    });
    removeLoadMask();
  } catch (error) {
    removeLoadMask();
    console.error(error);
    displayBayunError(error);
  }
  addMemberPopup.classList.add("hidden");
  memberUsername.value = "";
});

closePopupButton.addEventListener("click", () => {
  addMemberPopup.classList.add("hidden");
  memberUsername.value = "";
});

loginAgenticMember.addEventListener("change", (e) => {
  if (e.target.checked) {
    passcodeContainer.classList.remove("hidden");
  } else {
    passcodeContainer.classList.add("hidden");
    if (loginExplicitOrgMemberSection) {
      loginExplicitOrgMemberSection.classList.remove("hidden");
    }
  }
  updateLoginUsernameInputState();
});

if (loginExplicitOrgMember && loginExplicitFields) {
  loginExplicitOrgMember.addEventListener("change", (e) => {
    if (e.target.checked) {
      loginExplicitFields.classList.remove("hidden");
    } else {
      loginExplicitFields.classList.add("hidden");
    }
    updateLoginUsernameInputState();
  });
}

registerAgenticMember.addEventListener("change", (e) => {
  if (e.target.checked) {
    registerPasscodeContainer.classList.remove("hidden");
    registerConfirmPasscodeContainer.classList.remove("hidden");
  } else {
    registerPasscodeContainer.classList.add("hidden");
    registerConfirmPasscodeContainer.classList.add("hidden");
    if (registerExplicitOrgMemberSection) {
      registerExplicitOrgMemberSection.classList.remove("hidden");
    }
  }
  const verificationOption = document.querySelector(
    "#register-verification-option"
  );
  if (verificationOption) {
    verificationOption.classList.toggle("hidden", e.target.checked);
  }
  updateRegisterEmailInputState();
});

if (registerExplicitOrgMember && registerExplicitFields) {
  registerExplicitOrgMember.addEventListener("change", (e) => {
    if (e.target.checked) {
      registerExplicitFields.classList.remove("hidden");
    } else {
      registerExplicitFields.classList.add("hidden");
    }
    updateRegisterEmailInputState();
  });
}

updateRegisterEmailInputState();
updateLoginUsernameInputState();
updateAddMemberUsernameInputState();

/* ========================= Socket Event Callbacks Start ===========================*/
socket.on(ServerEvents.ROOM_CREATED, async (_roomId, senderId) => {
  console.log("Socket event callback: room_created");
  roomId = _roomId;
  myCallerId = senderId;
  await setLocalStream(mediaConstraints);

  if (isAuthenticatedParticipant) {
    await getGroupKeyById(roomId);
  }

  // Create contexts
  await createSenderClient(senderId);

  isRoomCreator = true;
  if (isAuthenticatedParticipant) {
    addMemberButton.classList.remove("hidden");
  } else {
    addMemberButton.classList.add("hidden");
  }
});

socket.on(ServerEvents.ROOM_JOINED, async (event) => {
  console.log("Socket event callback: room_joined");
  isRoomCreator = false;
  myCallerId = event.participantId;
  addMemberButton.classList.add("hidden");

  await setLocalStream(mediaConstraints);
  await createSenderClient(event.participantId);
  //New joinee, ratcheting the sender key
  //await senderClient.ratchetSenderEncryptionKey(); //TO-DO : On Hold
  socket.emit(
    ServerEvents.START_CALL,
    event.roomId,
    isAuthenticatedParticipant
  );
});

socket.on(
  ServerEvents.START_CALL,
  async (remotePeerId, isAuthenticatedParticipant) => {
    console.log("Socket event callback: start_call");

    const currentConnection = connections[remotePeerId];
    if (!currentConnection) {
      //const receiverClient = await createReceiverClient(remotePeerSocketId);
      //Add receiverClient to the Map of receiverClients in order to change groupKey when a participant leaves the group
      //receiverClients[remotePeerSocketId] = receiverClient;

      const rtcPeerConnection = new RTCPeerConnection(iceServers);
      addLocalTracks(rtcPeerConnection);
      rtcPeerConnection.ontrack = (event) =>
        setRemoteStream(remotePeerId, isAuthenticatedParticipant, event);
      rtcPeerConnection.onicecandidate = (event) =>
        sendIceCandidate(remotePeerId, event);
      connections[remotePeerId] = rtcPeerConnection;
      await createOffer(rtcPeerConnection);
    }
  }
);

socket.on(
  ServerEvents.WEBRTC_OFFER,
  async (event, remotePeerId, isAuthenticatedParticipant) => {
    console.log("Socket event callback: webrtc_offer");

    const currentConnection = connections[remotePeerId];
    if (!currentConnection) {
      //const receiverClient = await createReceiverClient(remotePeerSocketId);
      //Add receiverClient to the Map of receiverClients in order to change groupKey when a participant leaves the group
      //receiverClients[remotePeerSocketId] = receiverClient;
      const rtcPeerConnection = new RTCPeerConnection(iceServers);
      addLocalTracks(rtcPeerConnection);

      console.log("remotePeerId", remotePeerId);
      console.log("isAuthenticatedParticipant", isAuthenticatedParticipant);

      rtcPeerConnection.ontrack = (event) =>
        setRemoteStream(remotePeerId, isAuthenticatedParticipant, event);
      rtcPeerConnection.onicecandidate = (event) =>
        sendIceCandidate(remotePeerId, event);
      rtcPeerConnection.setRemoteDescription(new RTCSessionDescription(event));
      connections[remotePeerId] = rtcPeerConnection;
      createAnswer(rtcPeerConnection, remotePeerId);
    }
  }
);

socket.on(
  ServerEvents.WEBRTC_ANSWER,
  async (event, remotePeerId, receiverId) => {
    console.log("Socket event callback: webrtc_answer");
    const rtcPeerConnection = connections[remotePeerId];
    if (
      rtcPeerConnection &&
      !rtcPeerConnection.currentRemoteDescription &&
      myCallerId === receiverId // if Answer is created for receiver
    ) {
      rtcPeerConnection.setRemoteDescription(new RTCSessionDescription(event));
    }
  }
);

socket.on(ServerEvents.WEBRTC_ICE_CANDIDATE, async (event, remotePeerId) => {
  console.log("Socket event callback: webrtc_ice_candidate");

  const rtcPeerConnection = connections[remotePeerId];
  if (rtcPeerConnection) {
    // ICE candidate configuration.
    const candidate = new RTCIceCandidate({
      sdpMLineIndex: event.label,
      candidate: event.candidate,
    });
    rtcPeerConnection.addIceCandidate(candidate);
  }
});

socket.on(ServerEvents.MEETING_LEFT, async (remotePeerId, meetingHostId) => {
  console.log("Socket event callback: meeting_left");
  participantLeft(remotePeerId, meetingHostId, socket.id);
});

socket.on(ServerEvents.MEETING_END, () => {
  console.log("Socket event callback: meeting_end");
  Object.values(connections).forEach((value) => {
    value.close();
  });
  Object.values(remoteVideos).forEach((value) => {
    value.srcObject = null;
    value.remove();
  });
  remoteVideos = new Map();
  connections = new Map();
  window.alert("Meeting Host has left the meeting");
  socket.emit(ServerEvents.LEAVE_ROOM, roomId);
});

socket.on(ServerEvents.FULL_ROOM, () => {
  console.log("Socket event callback: full_room");
  alert("The room is full, please try another one");
});

/* ==================== Sframe functions Start ================== */

async function createSenderClient(senderId) {
  console.log(`sender id : ${senderId}`);
  //Create contexts
  senderClient = await SFrame.createClient(senderId, {
    skipVp8PayloadHeader: true,
  });
  await senderClient.setSenderEncryptionKey(sharedKey);
  await senderClient.setSenderSigningKey(keyPair.privateKey);
}

async function createReceiverClient(receiverId) {
  console.log(`receiverId id : ${receiverId}`);
  const receiverClient = await SFrame.createClient(receiverId, {
    skipVp8PayloadHeader: true,
  });
  await receiverClient.addReceiver(receiverId);
  await receiverClient.setReceiverEncryptionKey(receiverId, sharedKey);
  await receiverClient.setReceiverVerifyKey(receiverId, keyPair.publicKey);
  return receiverClient;
}

async function participantLeft(receiverId, meetingHostId, mySocketId) {
  console.log("participantLeft");
  remoteVideos[receiverId].srcObject = null;
  remoteVideos[receiverId].remove();
  delete remoteVideos[receiverId];
  const connection = connections[receiverId];
  connection.close();
  delete connections[receiverId];
}

async function getGroupKeyById(_roomId) {
  console.log("getGroupKeyById");
  addLoadMask();
  try {
    const { key, signatureVerificationKey, signatureKey } =
      await currentSession.getLockingKey({
        encryptionPolicy: Bayun.EncryptionPolicy.GROUP,
        keyGenerationPolicy: Bayun.KeyGenerationPolicy.STATIC,
        groupId: _roomId,
      });
    sharedKey = key;
    keyPair = { publicKey: signatureVerificationKey, privateKey: signatureKey };
    removeLoadMask();
    roomId = _roomId;
  } catch (error) {
    removeLoadMask();
    console.error(error);
    displayBayunError(error);
    if (error === BayunError.ERROR_REAUTHENTICATION_NEEDED) {
      showLoginScreen();
    }
  }
}

/* ==================== WebRTC functions Start ================== */

async function setLocalStream(mediaConstraints) {
  const myCallerIdSpan = document.querySelector("#my-caller-id");
  myCallerIdSpan.innerHTML = "Peer " + myCallerId;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia(mediaConstraints);
  } catch (error) {
    console.error("Could not get user media", error);
  }

  localStream = stream;
  localVideoComponent.srcObject = stream;
}

function addLocalTracks(rtcPeerConnection) {
  console.log("addLocalTracks");
  localStream.getTracks().forEach((track) => {
    rtcPeerConnection.addTrack(track, localStream);
  });
}

async function createOffer(rtcPeerConnection) {
  let sessionDescription;
  try {
    sessionDescription = await rtcPeerConnection.createOffer();
    await rtcPeerConnection.setLocalDescription(sessionDescription);

    //Encrypt
    await rtcPeerConnection
      .getTransceivers()
      .forEach((transceiver) =>
        senderClient.encrypt(transceiver.mid, transceiver.sender)
      );
  } catch (error) {
    console.error(error);
  }

  socket.emit(ServerEvents.WEBRTC_OFFER, {
    type: "webrtc_offer",
    sdp: sessionDescription,
    roomId,
    isAuthenticatedParticipant,
  });
}

async function createAnswer(rtcPeerConnection, remotePeerId) {
  console.log("createAnswer");

  let sessionDescription;
  try {
    sessionDescription = await rtcPeerConnection.createAnswer();
    await rtcPeerConnection.setLocalDescription(sessionDescription);

    //Encrypt
    await rtcPeerConnection
      .getTransceivers()
      .forEach((transceiver) =>
        senderClient.encrypt(transceiver.mid, transceiver.sender)
      );
  } catch (error) {
    console.error(error);
  }

  //Create Answer for remotePeerId
  socket.emit(ServerEvents.WEBRTC_ANSWER, {
    type: "webrtc_answer",
    sdp: sessionDescription,
    roomId,
    remotePeerId,
  });
}

async function setRemoteStream(receiverId, _isAuthenticatedParticipant, event) {
  console.log("setRemoteStream for receiverId :" + receiverId);
  console.log("isAuthenticatedParticipant : ", _isAuthenticatedParticipant);

  if (
    (isAuthenticatedParticipant && _isAuthenticatedParticipant) ||
    (!isAuthenticatedParticipant && !_isAuthenticatedParticipant)
  ) {
    //streams get decrypted only in group of authenticated participants and group of guest participants

    const receiverClient = await createReceiverClient(receiverId);

    //const receiverClient = receiverClients[receiverId];
    console.log(receiverClient);
    receiverClient.decrypt(event.transceiver.mid, event.receiver);
  } else {
    // const { readableStream, writableStream } = event.receiver
    //   .createEncodedStreams
    //   ? event.receiver.createEncodedStreams()
    //   : event.receiver.createEncodedVideoStreams
    //   ? event.receiver.createEncodedVideoStreams()
    //   : event.receiver.createEncodedAudioStreams();

    const { readable: readableStream, writable: writableStream } = event
      .receiver.createEncodedStreams
      ? event.receiver.createEncodedStreams()
      : event.receiver.createEncodedVideoStreams
        ? event.receiver.createEncodedVideoStreams()
        : event.receiver.createEncodedAudioStreams();
    readableStream.pipeTo(writableStream);
  }

  if (event.track.kind === "audio") {
    return;
  }

  const div = document.createElement("div");
  div.classList.add("peer-video-container");
  const video = document.createElement("video");
  video.classList.add("peer-video");
  video.autoplay = true;
  div.appendChild(video);

  const label = document.createElement("label");
  label.innerHTML = "Peer " + receiverId;
  div.appendChild(label);

  const node = document.querySelector("#videos");
  node.appendChild(div);
  video.srcObject = event.streams[0];

  remoteVideos[receiverId] = div;
}

function sendIceCandidate(remotePeerId, event) {
  console.log("sendIceCandidate remotePeerId : " + remotePeerId);
  if (event.candidate) {
    socket.emit(ServerEvents.WEBRTC_ICE_CANDIDATE, {
      roomId,
      label: event.candidate.sdpMLineIndex,
      candidate: event.candidate.candidate,
    });
  }
}

function getOrgCredentials(loginId) {
  let orgCredentials;
  if (loginId.includes("#")) {
    orgCredentials = loginId.split("#");
  } else {
    if (!isValidEmail(loginId)) {
      alert("You have entered an invalid email address!");
      username.focus();
      return orgCredentials;
    }
    orgCredentials = [getOrgName(loginId), loginId];
  }

  return orgCredentials;
}

function getOrgName(email) {
  let emailComponents = email.split("@");
  let domain = emailComponents[1];
  let domainComponents = domain.split(".");

  let orgName = domain;
  if (domainComponents.length === 3) {
    if (domainComponents[2] === "com") {
      orgName = domainComponents[1] + "." + domainComponents[2];
    }
  }
  return orgName;
}

function isValidEmail(email) {
  const mailformat =
    /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  if (!mailformat.test(email)) {
    return false;
  }
  return true;
}

const displayBayunError = (error) => {
  // SDK already showed the recovery-mode dialog; do not alert again.
  if (error === BayunError.ERROR_ACCOUNT_IN_RECOVERY_MODE) {
    return;
  }
  // The user dismissed an SDK dialog themselves; nothing to tell them.
  if (error === BayunError.ERROR_SIGN_IN_CANCELLED) {
    return;
  }

  window.alert(
    BayunErrorUserMessageOverrides[error] ||
    BayunErrorUserMessages[error] ||
    BayunErrorUserMessages[BayunError.ERROR_SOMETHING_WENT_WRONG] ||
    "Something Went Wrong"
  );
};

const togglePasscode = (field) => {
  field.type = field.type === "password" ? "text" : "password";
};

const toggleEyeIcon = (button) => {
  if (button.classList.contains("fa-eye")) {
    button.classList.add("fa-eye-slash");
    button.classList.remove("fa-eye");
  } else {
    button.classList.remove("fa-eye-slash");
    button.classList.add("fa-eye");
  }
};
