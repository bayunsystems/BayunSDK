/**
 * Multi-account support for the WebRTC app: the account menu, the chooser for a tab that has not
 * picked an account, and signing in to another account without leaving the current one.
 *
 * The SDK owns the session state, and this module only reads and drives it through the app
 * `Bayun.initialize` returned. Which account a tab acts as is per tab, so two tabs can be two
 * accounts; persistent accounts are shared by this origin's tabs. A tab holding a temporary
 * session ("Keep Me Signed In" unchecked) sees only that session: it cannot switch or add.
 */

const ADD_ACCOUNT_FLOW = "add-account";
const RETURN_TO_KEY = "returnToSessionId";

// The SDK's cap on persistent accounts in one browser. At the cap, a further sign-in signs out the
// least recently used account, so the menu says so instead of offering "Add account".
const MAX_ACCOUNTS = 5;

/** The name to show for an account. */
export function accountLabel(account) {
  return account.orgMemberId || account.label || account.userId || account.id;
}

/**
 * @param {Object} app the BayunApp from Bayun.initialize
 */
export function createAccounts(app) {
  /** The account to fall back to once `sessionId` is gone, or undefined when none is left. */
  const nextAfter = (sessionId) => app.listAccounts().find((account) => account.id !== sessionId);

  /* -------------------------------- Add account -------------------------------- */

  // The add remembers the account the tab was on, in this tab only, so cancelling can go back to it
  // and the banner can name it. The SDK moves the tab only when a sign-in succeeds, so going back
  // after a failed add is a safety net rather than a repair.

  const readReturnTo = () => app.flowStorage.get(ADD_ACCOUNT_FLOW, RETURN_TO_KEY) || "";

  const isAdding = () => Boolean(readReturnTo());

  /** @returns {boolean} whether an add was started */
  const startAdd = (session) => {
    if (!session?.isActive) {
      return false;
    }
    app.flowStorage.set(ADD_ACCOUNT_FLOW, RETURN_TO_KEY, session.id);
    return true;
  };

  /** The account the add started from, for "you'll stay signed in to …". */
  const returnLabel = () => {
    const returnTo = readReturnTo();
    const account = app.listAccounts().find((entry) => entry.id === returnTo);
    return account ? accountLabel(account) : "";
  };

  /** Back to the account the add started from, keeping the add open for another try. */
  const returnToPrevious = () => {
    const returnTo = readReturnTo();
    if (returnTo && app.listAccounts().some((account) => account.id === returnTo)) {
      app.session(returnTo).makeCurrent();
    }
  };

  /** Closes the add, after a successful sign-in or a switch to an account already signed in. */
  const finishAdd = () => app.flowStorage.clear(ADD_ACCOUNT_FLOW);

  const cancelAdd = () => {
    returnToPrevious();
    finishAdd();
  };

  /* ------------------------------- Account chooser ------------------------------- */

  /**
   * "Continue as" on the sign-in card, for a tab that has not chosen an account.
   *
   * Every account offered finished signing in and keeps its encrypted state in shared storage, so
   * choosing one needs no sign-in: the tab points at it and reloads as that account. Temporary
   * accounts of other tabs are never listed.
   *
   * @param {() => void} onChoose runs after the tab points at the chosen account
   */
  const showChooser = (onChoose) => {
    const root = document.getElementById("account-chooser");
    const list = document.getElementById("account-chooser-list");
    const accounts = app.listAccounts();
    if (!root || !list || accounts.length === 0) {
      root?.classList.add("hidden");
      return;
    }

    list.replaceChildren(
      ...accounts.map((account) => {
        const item = document.createElement("li");
        const button = accountButton(account, "account-menu-account account-chooser-account");
        const chevron = document.createElement("i");
        chevron.className = "fa fa-chevron-right";
        chevron.setAttribute("aria-hidden", "true");
        button.appendChild(chevron);
        button.addEventListener("click", () => {
          app.session(account.id).makeCurrent();
          onChoose();
        });
        item.appendChild(button);
        return item;
      }),
    );
    root.classList.remove("hidden");
  };

  /* -------------------------------- Account menu -------------------------------- */

  /**
   * Wires the header account menu, whose trigger is the signed-in member's id.
   *
   * The id is plain text instead, with no menu, while signed out, while adding an account, during a
   * video call (switching reloads the page, which would drop the call), and while the tab holds a
   * temporary session, which cannot switch or add.
   *
   * @param {Object} options
   * @param {() => (Object|null)} options.currentSession the session the page was built for
   * @param {() => boolean} options.isInCall
   * @param {() => void} options.onAddAccount
   * @param {() => void} options.onLogout log out of the current account
   * @param {() => void} options.onLogoutAll
   * @returns {{ refresh: () => void }}
   */
  const initMenu = ({ currentSession, isInCall, onAddAccount, onLogout, onLogoutAll }) => {
    const root = document.getElementById("account-menu");
    const toggle = document.getElementById("account-menu-button");
    const toggleLabel = document.getElementById("account-menu-label");
    const plainLabel = document.getElementById("user-member-id");
    const panel = document.getElementById("account-menu-panel");
    const list = document.getElementById("account-menu-list");
    const addButton = document.getElementById("account-menu-add");
    const capHint = document.getElementById("account-menu-cap-hint");
    const logoutButton = document.getElementById("account-menu-logout");
    const logoutAllButton = document.getElementById("account-menu-logout-all");

    if (!root || !toggle || !panel || !list) {
      return { refresh: () => {} };
    }

    const close = () => {
      panel.classList.add("hidden");
      toggle.setAttribute("aria-expanded", "false");
    };

    const render = () => {
      const active = currentSession()?.id;
      const accounts = app.listAccounts();

      list.replaceChildren(
        ...accounts.map((account) => {
          const item = document.createElement("li");
          const button = accountButton(account, "account-menu-account");
          if (account.id === active) {
            button.classList.add("active");
            button.setAttribute("aria-current", "true");
            const check = document.createElement("i");
            check.className = "fa fa-check";
            check.setAttribute("aria-hidden", "true");
            button.appendChild(check);
          }
          button.addEventListener("click", () => {
            close();
            if (account.id === active) {
              return;
            }
            app.session(account.id).makeCurrent();
            // Everything on screen belongs to the current account; rebuild it for the chosen one.
            window.location.reload();
          });
          item.appendChild(button);
          return item;
        }),
      );

      const atCapacity = accounts.length >= MAX_ACCOUNTS;
      addButton.disabled = atCapacity;
      capHint.textContent = atCapacity
        ? `Up to ${MAX_ACCOUNTS} accounts. Log out of one to add another.`
        : "";
      capHint.classList.toggle("hidden", !atCapacity);
      logoutAllButton.classList.toggle("hidden", accounts.length < 2);
    };

    const refresh = () => {
      const session = currentSession();
      const account = session?.isActive ? session.account : null;
      const label = account ? accountLabel(account) : "";
      const available =
        Boolean(account?.staySignedIn) && !isAdding() && !isInCall();
      root.classList.toggle("hidden", !available);
      if (plainLabel) {
        plainLabel.textContent = label;
        plainLabel.classList.toggle("hidden", available);
      }
      if (toggleLabel) {
        toggleLabel.textContent = label;
      }
      if (!available) {
        close();
        return;
      }
      render();
    };

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const opening = panel.classList.contains("hidden");
      if (opening) {
        render();
      }
      panel.classList.toggle("hidden", !opening);
      toggle.setAttribute("aria-expanded", String(opening));
    });
    panel.addEventListener("click", (event) => event.stopPropagation());
    document.addEventListener("click", close);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close();
      }
    });

    addButton.addEventListener("click", () => {
      close();
      onAddAccount();
    });
    logoutButton.addEventListener("click", () => {
      close();
      onLogout();
    });
    logoutAllButton.addEventListener("click", () => {
      close();
      onLogoutAll();
    });

    return { refresh };
  };

  return Object.freeze({
    nextAfter,
    isAdding,
    startAdd,
    returnLabel,
    returnToPrevious,
    finishAdd,
    cancelAdd,
    showChooser,
    initMenu,
  });
}

/** An account row's button, built with textContent, never innerHTML: labels come from sign-in input. */
function accountButton(account, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;

  const text = document.createElement("span");
  text.className = "account-menu-account-text";
  const name = document.createElement("span");
  name.className = "account-menu-account-name";
  name.textContent = accountLabel(account);
  text.appendChild(name);
  if (account.orgName) {
    const org = document.createElement("span");
    org.className = "account-menu-account-org";
    org.textContent = account.orgName;
    text.appendChild(org);
  }
  button.appendChild(text);
  return button;
}
