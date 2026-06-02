// set-roles.js
const admin = require('firebase-admin');
// Load your service account key
const serviceAccount =
  require('./helloworld-25484-firebase-adminsdk-fbsvc-497b135246.json');
admin.initializeApp({
  credential: admin.credential
    .cert(serviceAccount)
});
// Set roles on your test users
async function setRoles() {
  // Find user UIDs in Console >
  // Authentication > Users tab
  // Admin role
  await admin.auth()
    .setCustomUserClaims(
      'PASTE_ADMIN_UID_HERE',
      { role: 'admin' }
    );
  console.log('Admin role set!');
  // Editor role
  await admin.auth()
    .setCustomUserClaims(
      'PASTE_EDITOR_UID_HERE',
      { role: 'editor' }
    );
  console.log('Editor role set!');
  // Viewer role
  await admin.auth()
    .setCustomUserClaims(
      'PASTE_VIEWER_UID_HERE',
      { role: 'viewer' }
    );
  console.log('Viewer role set!');
}
setRoles().then(() => {
  console.log('All roles assigned!');
  process.exit();
});