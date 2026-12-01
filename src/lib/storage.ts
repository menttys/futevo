// Native Firebase Storage bindings. The web build swaps this for storage.web.ts,
// which exposes the same functions on top of the Firebase JS SDK.
import { getStorage, getDownloadURL, ref } from "@react-native-firebase/storage"

const storage = getStorage()

export async function uploadFile(path: string, localUri: string): Promise<string> {
  const fileRef = ref(storage, path)
  await fileRef.putFile(localUri.replace("file://", ""), { contentType: "image/jpeg" })
  return getDownloadURL(fileRef)
}

export async function deleteFile(path: string): Promise<void> {
  await ref(storage, path).delete()
}
