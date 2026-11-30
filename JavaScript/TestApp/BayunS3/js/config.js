window._config = {
  cognito: {
    userPoolId: "<userPoolId>", // ID of your existing userpool, Provided on AWS Console
    region: "<region>", // region of perticular pool, Provided on AWS Console
    clientId: "<clientId>", // An app client connects your app to the user pool and authorizes Amazon Cognito to generate OAuth 2.0 tokens , Provided on AWS Console
  },
  s3: {
    apiVersion: "latest",
    accessKeyId: "<accessKeyId>",
    secretAccessKey: "<secretAccessKey>",
    signatureVersion: "<signatureVersion>",
    region: "<region>",
    bucket: "",
  },
};

const BayunConstants = {
  BAYUN_APP_ID: "<BAYUN_APP_ID>", // Application id from the Developer Portal. Must not contain ":".
  BAYUN_APP_SECRET: "<BAYUN_APP_SECRET>", // Application secret from the Developer Portal
  BASE_URL: "<BASE_URL></BASE_URL>", // LMS base URL, https (or http on localhost). Required; there is no default.
  BAYUN_SERVER_PUBLIC_KEY:
    "<BAYUN_SERVER_PUBLIC_KEY>", // Server signing public key (PEM). Newlines may be written as commas.
};
