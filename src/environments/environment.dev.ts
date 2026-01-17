export const environment = {
  production: false,
  msalConfig: {
    auth: {
      clientId: 'dae5b8df-3c77-43d0-938a-19492f874249',
      authority: 'https://login.microsoftonline.com/common',
    },
  },
  apiConfig: {
    scopes: ['User.Read'],
    uri: 'https://graph.microsoft.com/v1.0/me',
  },
};

