"use client";

import { get_firebase_app } from "@/services/firebase/client";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export function get_storage() {
  const app = get_firebase_app();
  return getStorage(app);
}

export async function upload_user_file(userId: string, file: File, folder: string) {
  const storage = get_storage();
  const path = `${userId}/${folder}/${Date.now()}_${file.name}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  const url = await getDownloadURL(storageRef);
  return { path, url };
}


