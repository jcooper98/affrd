"use client";

import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { firebaseEnv } from "@/utils/env";

let firebaseApp: FirebaseApp | null = null;
let analyticsInstance: Analytics | null = null;

export function get_firebase_app(): FirebaseApp {
  if (firebaseApp) {
    return firebaseApp;
  }
  const apps = getApps();
  firebaseApp = apps.length ? apps[0]! : initializeApp({
    apiKey: firebaseEnv.apiKey,
    authDomain: firebaseEnv.authDomain,
    projectId: firebaseEnv.projectId,
    storageBucket: firebaseEnv.storageBucket,
    messagingSenderId: firebaseEnv.messagingSenderId,
    appId: firebaseEnv.appId,
    measurementId: firebaseEnv.measurementId,
  });
  return firebaseApp;
}

export async function get_analytics(): Promise<Analytics | null> {
  if (analyticsInstance) {
    return analyticsInstance;
  }
  if (typeof window === "undefined") {
    return null;
  }
  const supported = await isSupported().catch(() => false);
  if (!supported) {
    return null;
  }
  const app = get_firebase_app();
  analyticsInstance = getAnalytics(app);
  return analyticsInstance;
}


