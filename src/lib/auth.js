import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";


import { attachDatabasePool } from "@vercel/functions"; // keep only once, at the top

let client = globalThis.mongoClient;
if (!client) {
  client = new MongoClient(process.env.MONGODB_URI, { maxIdleTimeMS: 5000 });
  attachDatabasePool(client);
  globalThis.mongoClient = client;
}

// Returns at once if connected, otherwise connects (with one retry)
export const connectDB = () => client.connect().catch(() => client.connect());

export const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.DB_NAME || "keystead"), { client }),
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  // Everyone starts as a tenant. input:false stops users choosing a role.
  user: { additionalFields: { role: { type: "string", defaultValue: "tenant", input: false } } },
  plugins: [jwt()],
});
