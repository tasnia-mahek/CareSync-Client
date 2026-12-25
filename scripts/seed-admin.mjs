import { auth, database, mongoClient } from "../src/lib/auth.mjs";
import { getRegistrationError } from "../src/lib/auth-policy.mjs";
import { ObjectId } from "mongodb";

const email = "admin@caresync.com";
const password = process.env.ADMIN_SEED_PASSWORD;

if (!password) {
  throw new Error("ADMIN_SEED_PASSWORD must be set in client/.env.local.");
}

const passwordError = getRegistrationError({
  name: "CareSync Administrator",
  password,
});
if (passwordError) {
  throw new Error(`ADMIN_SEED_PASSWORD is invalid: ${passwordError}`);
}

try {
  await Promise.all([
    database
      .collection("user")
      .createIndex({ email: 1 }, { name: "user_email_uidx", unique: true }),
    database
      .collection("session")
      .createIndex({ token: 1 }, { name: "session_token_uidx", unique: true }),
    database
      .collection("session")
      .createIndex({ userId: 1 }, { name: "session_userId_idx" }),
    database
      .collection("account")
      .createIndex({ userId: 1 }, { name: "account_userId_idx" }),
    database
      .collection("verification")
      .createIndex({ identifier: 1 }, { name: "verification_identifier_idx" }),
  ]);

  const users = database.collection("user");
  let user = await users.findOne({ email });

  if (!user) {
    const result = await auth.api.signUpEmail({
      body: {
        name: "CareSync Administrator",
        email,
        password,
      },
    });

    user = result.user;
  }

  const userId = String(user.id ?? user._id);
  if (!/^[0-9a-f]{24}$/i.test(userId)) {
    throw new Error(`Admin account ${email} has an unsupported database ID.`);
  }

  const updateResult = await users.updateOne(
    { _id: new ObjectId(userId), email },
    { $set: { role: "admin" } },
  );

  if (updateResult.matchedCount !== 1) {
    throw new Error(`Could not assign the admin role to ${email}.`);
  }

  await database.collection("session").deleteMany({ userId });

  console.log(`Seeded admin account: ${email}`);
} finally {
  await mongoClient.close();
}
