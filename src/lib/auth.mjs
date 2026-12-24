import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import {
  getPasswordError,
  getProfileUpdateError,
  getRegistrationError,
  includesRoleUpdate,
} from "./auth-policy.mjs";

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
      bio: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      phone: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      address: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      city: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      postcode: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (context.path === "/sign-up/email") {
        const validationError = getRegistrationError({
          password: context.body?.password,
          role: context.body?.role ?? context.body?.data?.role,
          name: context.body?.name,
          image: context.body?.image,
        });

        if (validationError) {
          throw new APIError("BAD_REQUEST", {
            message: validationError,
          });
        }

        if (context.path === "/update-user" && context.body) {
          const profileError = getProfileUpdateError(context.body);
          if (profileError) {
            throw new APIError("BAD_REQUEST", { message: profileError });
          }
        }
      }

      if (
        context.path === "/reset-password" ||
        context.path === "/change-password"
      ) {
        const passwordError = getPasswordError(context.body?.newPassword);

        if (passwordError) {
          throw new APIError("BAD_REQUEST", { message: passwordError });
        }
      }

      if (
        context.path === "/update-user" &&
        context.body &&
        includesRoleUpdate(context.body)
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
        definePayload: async ({ user }) => {
          const doctorProfile =
            user.role === "operator"
              ? await database.collection("doctor_profiles").findOne(
                  { userId: user.id },
                  { projection: { _id: 1, clinic: 1, operatorName: 1 } },
                )
              : null;

          return {
            sub: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            doctorId: doctorProfile?._id.toString() ?? null,
            doctorName: doctorProfile?.operatorName || user.name,
            clinic: doctorProfile?.clinic || "",
          };
        },
      },
    }),
  ],
});

export { database, mongoClient };
