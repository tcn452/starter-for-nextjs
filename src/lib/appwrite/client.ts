"use client";

import { Client, Account, Databases, Storage, Avatars } from "appwrite";
import { APPWRITE_CONFIG } from "./config";

const client = new Client()
    .setEndpoint(APPWRITE_CONFIG.endpoint)
    .setProject(APPWRITE_CONFIG.projectId);

const account = new Account(client);
const databases = new Databases(client);
const storage = new Storage(client);
const avatars = new Avatars(client);

export { client, account, databases, storage, avatars };
