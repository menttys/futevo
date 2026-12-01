import { getApp } from "firebase/app"
import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage"

import "@/lib/firebase"

export async function uploadFile(path: string, localUri: string): Promise<string> {
  const blob = await (await fetch(localUri)).blob()
  const fileRef = ref(getStorage(getApp()), path)
  await uploadBytes(fileRef, blob, { contentType: blob.type || "image/jpeg" })
  return getDownloadURL(fileRef)
}

export async function deleteFile(path: string): Promise<void> {
  await deleteObject(ref(getStorage(getApp()), path))
}
