/// <reference path="../pb_data/types.d.ts" />

// Seeds the CRM administrator account so the site owner can sign in.
// The password is random; the owner sets a real one through the "Forgot
// password?" reset link on /login (delivered by the built-in mailer).
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users');
    const email = 'hugosolishcbpo7@gmail.com';

    let existing = null;
    try {
      existing = app.findAuthRecordByEmail('users', email);
    } catch (_) {
      existing = null;
    }

    if (existing) {
      // Ensure an existing account is promoted to admin and verified.
      existing.set('role', 'admin');
      existing.set('verified', true);
      app.save(existing);
      return;
    }

    const admin = new Record(users);
    admin.set('id', $security.sha256('users:' + email).substring(0, 15));
    admin.setEmail(email);
    admin.setPassword($security.randomString(32));
    admin.set('name', 'John');
    admin.set('role', 'admin');
    admin.set('verified', true);
    app.save(admin);
  },
  (app) => {
    try {
      const rec = app.findAuthRecordByEmail('users', 'hugosolishcbpo7@gmail.com');
      app.delete(rec);
    } catch (_) {
      /* already gone */
    }
  },
);
