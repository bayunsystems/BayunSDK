// Media-layer frame signature verification for SFrame. See EcdsaSignKey for why both Ed25519 and
// ECDSA/P-384 are accepted.

const ED25519 = "Ed25519";
const ECDSA = "ECDSA";

// See EcdsaSignKey: Ed25519 is 64 bytes, ECDSA P-384 in P1363 form is 96.
const SIGNATURE_LEN = {
  [ED25519]: 64,
  [ECDSA]: 96,
};

export class EcdsaVerifyKey {
  async setKey(pubKey) {
    //If it is a crypto key already
    if (pubKey instanceof CryptoKey) {
      //Check
      if (
        (pubKey.algorithm.name !== ECDSA &&
          pubKey.algorithm.name !== ED25519) ||
        !pubKey.usages.includes("verify")
      )
        //Error
        throw new Error(
          `Invalid verify key: algorithm=${pubKey.algorithm?.name} usages=${pubKey.usages}`
        );
      //Set it
      this.pubKey = pubKey;
      this.algorithmName = pubKey.algorithm.name;
    } else {
      //Import it. Ed25519 is the SDK default, so try it first and fall back to ECDSA/P-384.
      try {
        this.pubKey = await crypto.subtle.importKey(
          "raw",
          pubKey,
          { name: ED25519 },
          false,
          ["verify"]
        );
        this.algorithmName = ED25519;
      } catch (ed25519Error) {
        this.pubKey = await crypto.subtle.importKey(
          "raw",
          pubKey,
          {
            name: ECDSA,
            namedCurve: "P-384",
          },
          false,
          ["verify"]
        );
        this.algorithmName = ECDSA;
      }
    }
  }

  async verify(signed, signature) {
    const algorithm =
      this.algorithmName === ED25519
        ? { name: ED25519 }
        : { name: ECDSA, hash: "SHA-384" };
    //Verify
    return await crypto.subtle.verify(
      algorithm,
      this.pubKey,
      signature,
      signed
    );
  }

  /**
   * Signature length for the algorithm this key actually uses. Prefer this over the static
   * getSignatureLen(), which cannot know the curve.
   */
  getSignatureLen() {
    return SIGNATURE_LEN[this.algorithmName] ?? SIGNATURE_LEN[ED25519];
  }

  static getSignatureLen() {
    return SIGNATURE_LEN[ED25519];
  }

  static async create(pubKey) {
    //Craete key
    const key = new EcdsaVerifyKey();
    //Set key
    await key.setKey(pubKey);
    //Done
    return key;
  }
}
