// Media-layer frame signing for SFrame. This is independent of Bayun's identity signatures: the
// key here comes from bayunCore.getLockingKey() and signs concatenated auth tags.
//
// Originally hardcoded to ECDSA/P-384. The SDK's signing curve is now configurable and defaults to
// CURVE-25519, so getLockingKey returns an Ed25519 CryptoKey and a fixed ECDSA import failed with
// DataError. Both algorithms are accepted now, driven by the key itself.
//
// Note the signature length below: Ed25519 produces 64 bytes, ECDSA/P-384 produces 96. The static
// 64 was already wrong for P-384, so frame signing could not have worked on that curve.

const ED25519 = "Ed25519";
const ECDSA = "ECDSA";

// Raw/P1363 signature sizes. Ed25519 is R||S over 32-byte scalars; ECDSA P-384 is R||S over
// 48-byte scalars. Getting this wrong mis-slices the frame buffer rather than failing loudly.
const SIGNATURE_LEN = {
  [ED25519]: 64,
  [ECDSA]: 96,
};

export class EcdsaSignKey {
  async setKey(privKey) {
    //If it is a crypto key already
    if (privKey instanceof CryptoKey) {
      //Check private key algorithm
      if (
        (privKey.algorithm.name !== ECDSA &&
          privKey.algorithm.name !== ED25519) ||
        !privKey.usages.includes("sign")
      )
        //Error
        throw new Error(
          `Invalid signing key: algorithm=${privKey.algorithm?.name} usages=${privKey.usages}`
        );
      //Set it
      this.privKey = privKey;
      this.algorithmName = privKey.algorithm.name;
    } else {
      //Import it. Ed25519 is the SDK default, so try it first and fall back to ECDSA/P-384.
      try {
        this.privKey = await crypto.subtle.importKey(
          "pkcs8",
          privKey,
          { name: ED25519 },
          false,
          ["sign"]
        );
        this.algorithmName = ED25519;
      } catch (ed25519Error) {
        this.privKey = await crypto.subtle.importKey(
          "pkcs8",
          privKey,
          {
            name: ECDSA,
            namedCurve: "P-384",
          },
          false,
          ["sign"]
        );
        this.algorithmName = ECDSA;
      }
    }
  }

  async sign(authTags) {
    const algorithm =
      this.algorithmName === ED25519
        ? { name: ED25519 }
        : { name: ECDSA, hash: "SHA-384" };
    //Verify
    return new Uint8Array(
      await crypto.subtle.sign(algorithm, this.privKey, authTags)
    );
  }

  /** Signature length for the algorithm this key actually uses. */
  getSignatureLen() {
    return SIGNATURE_LEN[this.algorithmName] ?? SIGNATURE_LEN[ED25519];
  }

  static async create(privKey) {
    //Craete key
    const key = new EcdsaSignKey();
    //Set key
    await key.setKey(privKey);
    //Done
    return key;
  }
}
