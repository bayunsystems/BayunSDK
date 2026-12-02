/**
 * This function loads the given key into a SecretKey object.
 *
 * @param {String} keyAsString The key to be loaded into an object.
 * @returns {CryptoKey} The key text imported as a key object.
 */
export const _loadAesKey = async keyAsString => {
  const buf = new ArrayBuffer(keyAsString.length);
  const bufView = new Uint8Array(buf);
  for (let i = 0, strLen = keyAsString.length; i < strLen; i++) {
    bufView[i] = keyAsString.charCodeAt(i);
  }
  const rawKey = buf;
  return await window.crypto.subtle.importKey("raw", rawKey, "AES-GCM", true, [
    "encrypt",
    "decrypt",
  ]);
};

/**
 * This function loads the ECC public key in PEM format into a Key object.
 *
 * @param {String} pemKey The public key to be loaded, in PEM format.
 * @returns {CryptoKey} The imported PEM public key.
 */
export const _loadEccPublicKey = async pemKey => {
  const rawKey = _extractRawKeyMaterial(pemKey, "PUBLIC");
  return await window.crypto.subtle.importKey(
    "spki",
    rawKey,
    {
      name: "ECDSA",
      namedCurve: "P-384",
    },
    true,
    ["verify"]
  );
};

/**
 * This function loads the ECC private key in PEM format into a Key object.
 *
 * @param {String} pemKey The private key to be loaded, in PEM format.
 * @returns {CryptoKey} The imported PEM private key.
 */
export const _loadEccPrivateKey = async pemKey => {
  const rawKey = _extractRawKeyMaterial(pemKey, "PRIVATE");
  return await window.crypto.subtle.importKey(
    "pkcs8",
    rawKey,
    {
      name: "ECDSA",
      namedCurve: "P-384",
    },
    true,
    ["sign"]
  );
};

/**
 * This method removes the outer covers of a PEM key and return the raw key material.
 *
 * @param {String} pem The key whose raw material is to be extracted.
 * @param {String} type The type of the key of the PEM string.
 * @returns {ArrayBuffer} The extracted raw key material as an ArrayBuffer.
 */
const _extractRawKeyMaterial = (pem, type) => {
  const pemHeader = `-----BEGIN ${type} KEY-----`;
  const pemFooter = `-----END ${type} KEY-----`;

  const pemContents = pem.substring(
    pemHeader.length,
    pem.length - pemFooter.length
  );

  return convertBase64StringToArrayBuffer(pemContents);
};

/**
 * This function converts the base64 string into an array buffer.
 *
 * @param {String} base64String The string to be converted.
 * @returns {ArrayBuffer} The string as an array buffer.
 */
const convertBase64StringToArrayBuffer = base64String => {
  const text = window.atob(base64String);
  return convertStringToArrayBuffer(text);
};

/**
 * This function converts the given string to an array buffer.
 *
 * @param {String} str The string to be converted.
 * @returns {ArrayBuffer} The string as an array buffer.
 */
const convertStringToArrayBuffer = str => {
  const buf = new ArrayBuffer(str.length);
  const bufView = new Uint8Array(buf);
  for (let i = 0, strLen = str.length; i < strLen; i++) {
    bufView[i] = str.charCodeAt(i);
  }
  return buf;
};
