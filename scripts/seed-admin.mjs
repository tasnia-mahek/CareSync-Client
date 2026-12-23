import { auth, database, mongoClient } from "../src/lib/auth.mjs";
import { getRegistrationError } from "../src/lib/auth-policy.mjs";

const email = "admin@caresync.com";
const password = process.env.ADMIN_SEED_PASSWORD;

if (!password) {
  throw new Error("ADMIN_SEED_PASSWORD must be set in client/.env.local.");
}

const passwordError = getRegistrationError({ password });
if (passwordError) {
  throw new Error(`ADMIN_SEED_PASSWORD is invalid: ${passwordError}`);
}

try {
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
  const updateResult = await users.updateOne(
    { _id: userId, email },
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
