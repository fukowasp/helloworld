// change-role.js
const admin = require('firebase-admin');
const sa = require('./helloworld-25484-firebase-adminsdk-fbsvc-497b135246.json');
admin.initializeApp({
  credential: admin.credential.cert(sa)
});
const db = admin.firestore();

async function changeRole() {
  // Find user by email
  const user = await admin.auth()
    .getUserByEmail(
      'newuser@testlab.com');

  // Update role
  const oldRole =
    user.customClaims?.role || 'none';
  const newRole = 'editor';

  await admin.auth()
    .setCustomUserClaims(user.uid, {
      role: newRole
    });

  // Update Firestore profile
  await db.collection('users')
    .doc(user.uid).update({
      role: newRole,
      roleChangedAt:
        new Date().toISOString(),
      previousRole: oldRole
    });

  console.log(user.email);
  console.log(oldRole, '->', newRole);
}

changeRole().then(() => process.exit());
