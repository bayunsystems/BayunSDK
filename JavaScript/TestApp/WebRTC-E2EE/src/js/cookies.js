/**
 * Cookie primitives for the test app.
 *
 * Separated from main.js so the storage-access check can allow this one file rather than exempting
 * the whole application module.
 */

export function eraseCookie(cname) {
  document.cookie = cname + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}
