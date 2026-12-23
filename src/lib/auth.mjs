import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI;
const authSecret = process.env.BETTER_AUTH_SECRET;
const authUrl = process.env.BETTER_AUTH_URL;

if (!mongoUri) {
  throw new Error("MONGODB_URI must be configured in client/.env.local.");
}

if (!authSecret || authSecret.length < 32) {
  throw new Error("BETTER_AUTH_SECRET must contain at least 32 characters.");
}

if (!authUrl) {
  throw new Error("BETTER_AUTH_URL must be configured in client/.env.local.");
}

const mongoClient = new MongoClient(mongoUri);
const database = mongoClient.db();

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const socialProviders =
  googleClientId && googleClientSecret
    ? {
        google: {
          clientId: googleClientId,
          clientSecret: googleClientSecret,
        },
      }
    : {};

export const auth = betterAuth({
  appName: "CareSync",
  baseURL: authUrl,
  secret: authSecret,
  trustedOrigins: [authUrl],
  database: mongodbAdapter(database),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },
  socialProviders,
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "patient",
        input: true,
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (context.path === "/sign-up/email") {
        const password = context.body?.password;

        if (
          typeof password !== "string" ||
          password.length < 6 ||
          !/[A-Z]/.test(password) ||
          !/[a-z]/.test(password)
        ) {
          throw new APIError("BAD_REQUEST", {
            message:
              "Password must be at least 6 characters and include an uppercase and a lowercase letter.",
          });
        }

        const requestedRole =
          context.body?.role ?? context.body?.data?.role;

        if (
          requestedRole !== undefined &&
          requestedRole !== "patient" &&
          requestedRole !== "operator"
        ) {
          throw new APIError("BAD_REQUEST", {
            message: "Registration role must be patient or operator.",
          });
        }
      }

      if (
        context.path === "/update-user" &&
        context.body &&
        (Object.hasOwn(context.body, "role") ||
          Object.hasOwn(context.body, "data"))
      ) {
        throw new APIError("BAD_REQUEST", {
          message: "Account roles cannot be changed through profile updates.",
        });
      }
    }),
  },
  plugins: [
    jwt({
      jwt: {
        definePayload: ({ user }) => ({
          sub: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }),
      },
    }),
  ],
});

export { database, mongoClient };
