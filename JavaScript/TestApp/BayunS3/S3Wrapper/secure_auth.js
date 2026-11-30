class SecureAuthentication {
  constructor(bayunCompanyName) {
    this.bayunCompanyName = bayunCompanyName;
  }

  register = async (companyEmployeeId, email, password, registerWithPasscode) => {
    return signUp(
      registerWithPasscode,
      companyEmployeeId,
      email,
      password,
      this.bayunCompanyName
    );
  };

  login = async (companyEmployeeId, email, password, loginWithPasscode) => {
    return signIn(
      loginWithPasscode,
      companyEmployeeId,
      email,
      password,
      this.bayunCompanyName
    );
  };

  registerBayunOnly = async (
    companyEmployeeId,
    email,
    password,
    registerWithPasscode
  ) => {
    const session = await registerBayun(
      this.bayunCompanyName,
      companyEmployeeId,
      email,
      password,
      registerWithPasscode
    );
    if (session) {
      bayunSession = session;
      alert("Registered Successfully");
    }
    return session;
  };

  loginBayunOnly = async (companyEmployeeId, password, loginWithPasscode) => {
    const session = await loginBayun(
      this.bayunCompanyName,
      companyEmployeeId,
      password,
      loginWithPasscode
    );
    if (session) {
      bayunSession = session;
    }
    return session;
  };

  confirmSignUp = async (email, code) => {
    var params = {
      ClientId: _config.cognito.clientId /* required */,
      ConfirmationCode: String(code) /* required */,
      Username: String(email) /* required */,
    };

    let region = _config.cognito.region;

    var cognitoidentityserviceprovider = new AWS.CognitoIdentityServiceProvider(
      { apiVersion: "2022-12-20", region }
    );

    console.log("Verifying...");

    cognitoidentityserviceprovider.confirmSignUp(params, function (err, data) {
      if (err) {
        console.log(err, err.stack);
      } // an error occurred
      else {
        console.log("Verification Success\nSign In to continue, " + data);
      }
    });
  };

  signOut = async () => {
    const app = getBayunApp();
    const session = bayunSession || (await app.restore());
    if (session) {
      await session.signOut();
    }
    bayunSession = null;
    console.log("User Signed Out");
  };
}

function bayunCredentials() {
  const source =
    typeof BayunConstants !== "undefined" ? BayunConstants : Constants;
  return {
    appId: source.BAYUN_APP_ID,
    appSecret: source.BAYUN_APP_SECRET,
    baseURL: source.BASE_URL,
    serverPublicKey: source.BAYUN_SERVER_PUBLIC_KEY,
  };
}

function bayunMessage(error) {
  const messages = Bayun.errors && Bayun.errors.userMessages;
  return (messages && messages[error]) || String(error);
}

function getBayunApp() {
  if (bayunApp) {
    return bayunApp;
  }
  bayunApp = Bayun.initialize(bayunCredentials());
  bayunApp.onSessionEnded(() => {
    bayunSession = null;
  });
  return bayunApp;
}

async function registerBayun(
  orgName,
  orgMemberId,
  email,
  passcode,
  withPasscode
) {
  return withAuthorization(
    orgName,
    orgMemberId,
    withPasscode ? passcode : undefined,
    (app) => {
      const options = { orgName, orgMemberId, staySignedIn: false };
      if (withPasscode) {
        options.passcode = passcode;
      } else {
        options.email = email;
        options.isOrgOwnedEmail = true;
      }
      return app.register(options);
    }
  );
}

async function loginBayun(orgName, orgMemberId, passcode, withPasscode) {
  return withAuthorization(
    orgName,
    orgMemberId,
    withPasscode ? passcode : undefined,
    (app) => {
      const options = {
        orgName,
        orgMemberId,
        staySignedIn: false,
      };
      if (withPasscode) {
        options.passcode = passcode;
        options.autoCreateMember = false;
      }
      return app.signIn(options);
    }
  );
}

async function withAuthorization(orgName, orgMemberId, passcode, action) {
  let app;
  try {
    app = getBayunApp();
    return await action(app);
  } catch (error) {
    if (error !== Bayun.errors.ERROR_MEMBER_AUTHORIZATION_IS_PENDING) {
      alert(bayunMessage(error));
      console.error(error);
      return null;
    }
  }
  try {
    await app.authorizeMember({ orgName, orgMemberId });
    const signIn = { orgName, orgMemberId, staySignedIn: false };
    if (passcode) {
      signIn.passcode = passcode;
    }
    return await app.signIn(signIn);
  } catch (error) {
    alert(bayunMessage(error));
    console.error(error);
    return null;
  }
}

async function signUp(
  registerWithPasscode,
  personalname,
  email,
  password,
  orgName
) {
  let poolData = {
    UserPoolId: _config.cognito.userPoolId, // Your user pool id here
    ClientId: _config.cognito.clientId, // Your client id here
  };

  var userPool = new AmazonCognitoIdentity.CognitoUserPool(poolData);

  //attributeList is the list of parameters which are required for authentication, user has already deleared them while creating pool on AWS.
  var attributeList = [];

  var dataEmail = {
    Name: "email",
    Value: email, //get from form field
  };

  var dataPersonalName = {
    Name: "name", // name
    Value: personalname, //get from form field
  };

  var attributeEmail = new AmazonCognitoIdentity.CognitoUserAttribute(
    dataEmail
  );
  var attributePersonalName = new AmazonCognitoIdentity.CognitoUserAttribute(
    dataPersonalName
  );

  attributeList.push(attributeEmail);
  attributeList.push(attributePersonalName);

  return new Promise((resolve, reject) => {
    userPool.signUp(email, password, attributeList, null, function (err, result) {
      if (err) {
        console.log(err.message);
        alert(err.message || JSON.stringify(err));
        reject(err);
        return;
      }
      cognitoUser = result.user;
      console.log("user name is " + cognitoUser.getUsername());

      registerBayun(
        orgName,
        personalname,
        email,
        password,
        registerWithPasscode
      )
        .then((session) => {
          if (session) {
            bayunSession = session;
            alert("Registered Successfully");
            location.replace("./verification.html");
          }
          resolve(session);
        })
        .catch(reject);
    });
  });
}

async function signIn(
  loginWithPasscode,
  personalname,
  email,
  password,
  orgName
) {
  var authenticationData = {
    Username: email,
    Password: password,
  };

  var authenticationDetails = new AmazonCognitoIdentity.AuthenticationDetails(
    authenticationData
  );

  var poolData = {
    UserPoolId: _config.cognito.userPoolId, // Your user pool id here
    ClientId: _config.cognito.clientId, // Your client id here
  };

  var userPool = new AmazonCognitoIdentity.CognitoUserPool(poolData);

  var userData = {
    Username: email,
    Pool: userPool,
  };

  var cognitoUser = new AmazonCognitoIdentity.CognitoUser(userData);

  if (cognitoUser) {
    localStorage.setItem("LoggedInUser", userPool.getCurrentUser());
  }

  try {
    return await authenticateUser(
      cognitoUser,
      authenticationDetails,
      loginWithPasscode,
      personalname,
      password,
      orgName
    );
  } catch (error) {
    console.log(error);
    return null;
  }
}

function authenticateUser(
  cognitoUser,
  authenticationDetails,
  loginWithPasscode,
  personalname,
  password,
  orgName
) {
  return new Promise((resolve, reject) => {
    cognitoUser.authenticateUser(authenticationDetails, {
      onSuccess: function () {
        loginBayun(orgName, personalname, password, loginWithPasscode)
          .then((session) => {
            if (session) {
              bayunSession = session;
            }
            resolve(session);
          })
          .catch(reject);
      },
      onFailure: function (err) {
        reject(err);
        alert(err.message || JSON.stringify(err));
      },
    });
  });
}

let AWSCognitoUser;
let bayunApp;
let bayunSession;
