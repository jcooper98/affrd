"use client";

import { get_firebase_app } from "@/services/firebase/client";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { removeUndefinedDeep } from "@/utils/clean";

export function get_db() {
  const app = get_firebase_app();
  return getFirestore(app);
}

export async function save_preapproval_intake(userId: string, data: Record<string, unknown>) {
  const db = get_db();
  const ref = doc(db, "intakes", userId);
  const sanitized = removeUndefinedDeep(data || {});
  await setDoc(ref, { ...sanitized, updatedAt: serverTimestamp() }, { merge: true });
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    promise
      .then((v) => {
        clearTimeout(t);
        resolve(v);
      })
      .catch((e) => {
        clearTimeout(t);
        reject(e);
      });
  });
}

export async function try_save_preapproval_intake(
  userId: string,
  data: Record<string, unknown>,
  timeoutMs = 4000
): Promise<boolean> {
  try {
    await withTimeout(save_preapproval_intake(userId, data), timeoutMs);
    return true;
  } catch (e) {
    console.warn("Firestore write failed or timed out; continuing without persistence", e);
    return false;
  }
}


