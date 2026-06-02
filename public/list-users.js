// list-users.js
const admin = require('firebase-admin');
const sa = require('./helloworld-25484-firebase-adminsdk-fbsvc-497b135246.json');
admin.initializeApp({
  credential: admin.credential.cert(sa)
});
async function listUsers() {
  const result = await admin.auth()
    .listUsers(100);
  result.users.forEach(user => {
    console.log('---');
    console.log('Email:', user.email
      || '(anonymous)');
    console.log('UID:  ', user.uid);
    console.log('Role: ',
      user.customClaims?.role
      || 'no role set');
    console.log('Last login:',
      user.metadata.lastSignInTime
      || 'never');
  });
}
listUsers().then(() => process.exit());