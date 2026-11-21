import "server-only";
import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { Resend } from "resend";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const resend = new Resend(process.env.RESEND_API_KEY);

function sendMegAIEmail({ to, subject, text }) {
  void resend.emails
    .send({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      text,
    })
    .then(({ error }) => {
      if (error) {
        console.error("MegAI email error:", error.message);
      }
    })
    .catch((error) => {
      console.error("MegAI email error:", error);
    });
}

export const auth = betterAuth({
  database: pool,

  trustedOrigins: [
    "http://localhost:3000",
    "https://jessica-grown-tutorial-kenneth.trycloudflare.com",
  ],

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 8,
  },

  user: {
    additionalFields: {
  dateOfBirth: {
    type: "string",
    required: false,
    defaultValue: "",
    input: true,
  },
  addressLine1: {
    type: "string",
    required: false,
    defaultValue: "",
    input: true,
  },
  addressLine2: {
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
  county: {
    type: "string",
    required: false,
    defaultValue: "",
    input: true,
  },
  country: {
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
  address: {
    type: "string",
    required: false,
    defaultValue: "",
    input: true,
  },
},


    changeEmail: {
      enabled: true,

      // Require confirmation from the existing email
      sendChangeEmailConfirmation: async ({
        user,
        newEmail,
        url,
      }) => {
        sendMegAIEmail({
          to: user.email,
          subject: "Confirm your MegAI email change",
          text: `Hello ${user.name},

You requested to change your MegAI email address to:

${newEmail}

Approve this change using the link below:

${url}

If you did not request this change,
do not open the link.

MegAI Team`,
        });
      },
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: false,
    expiresIn: 3600,

    sendVerificationEmail: async ({ user, url }) => {
      sendMegAIEmail({
        to: user.email,
        subject: "Verify your MegAI email address",
        text: `Hello ${user.name},

Please verify your email address:

${url}

This link expires in one hour.

If you did not request this email,
you can ignore it.

MegAI Team`,
      });
    },
  },
});
