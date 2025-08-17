import { Client, Account, Databases, Storage, ID, Query } from "appwrite";
import { MOCK_PRODUCTS } from "../mock/products";

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const collectionId = import.meta.env.VITE_APPWRITE_PRODUCTS_COLLECTION_ID;
const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID;

const configured = !!(endpoint && projectId);

let client, account, databases, storage;

if (configured) {
  client = new Client().setEndpoint(endpoint).setProject(projectId);
  account = new Account(client);
  databases = new Databases(client);
  storage = new Storage(client);
}

export const appwrite = {
  configured,

  // AUTH
  async getCurrentUser() {
    if (!configured) return JSON.parse(localStorage.getItem("mock_user") || "null");
    try {
      return await account.get();
    } catch {
      return null;
    }
  },

  async login(email, password) {
    if (!configured) {
      const user = { email, name: email.split("@")[0], $id: "mock-user" };
      localStorage.setItem("mock_user", JSON.stringify(user));
      return user;
    }
    await account.createEmailSession(email, password);
    return await account.get();
  },

  async signup(email, password) {
    if (!configured) {
      const user = { email, name: email.split("@")[0], $id: "mock-user" };
      localStorage.setItem("mock_user", JSON.stringify(user));
      return user;
    }
    await account.create(ID.unique(), email, password);
    await account.createEmailSession(email, password);
    return await account.get();
  },

  async logout() {
    if (!configured) {
      localStorage.removeItem("mock_user"); 
      return;
    }
    await account.deleteSession("current");
  },

  // PRODUCTS
  async listProducts({ limit = 24 } = {}) {
    if (!configured) {
      // simulate network
      await new Promise(r => setTimeout(r, 500));
      return MOCK_PRODUCTS.slice(0, limit);
    }
    const res = await databases.listDocuments(databaseId, collectionId, [Query.limit(limit)]);
    return res.documents.map(d => ({
      $id: d.$id,
      name: d.name,
      price: d.price,
      imageUrl: d.imageUrl,
      description: d.description
    }));
  },

  async getProduct(id) {
    if (!configured) {
      return MOCK_PRODUCTS.find(p => p.$id === id) || null;
    }
    const d = await databases.getDocument(databaseId, collectionId, id);
    return { $id: d.$id, name: d.name, price: d.price, imageUrl: d.imageUrl, description: d.description };
  },

  async createProduct({ name, price, imageFile, description }) {
    if (!configured) {
      // fake upload and create
      const url = imageFile ? URL.createObjectURL(imageFile) : "";
      const doc = { $id: crypto.randomUUID(), name, price, imageUrl: url, description };
      // returning doc; persistence is not stored but can be cached client-side via Redux
      return doc;
    }
    let imageUrl = "";
    if (imageFile) {
      const up = await storage.createFile(bucketId, ID.unique(), imageFile);
      const fileId = up.$id;
      imageUrl = storage.getFilePreview(bucketId, fileId).href;
    }
    const res = await databases.createDocument(databaseId, collectionId, ID.unique(), {
      name, price: Number(price), imageUrl, description
    });
    return { $id: res.$id, name: res.name, price: res.price, imageUrl: res.imageUrl, description: res.description };
  },
};
