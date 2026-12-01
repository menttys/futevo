// Storage object path for a player's photo. One fixed path per player, so
// re-uploading overwrites the old photo instead of leaving orphans behind.
export function playerPhotoPath(userId: string, playerId: string): string {
  return `users/${userId}/players/${playerId}.jpg`
}

// True for a picker result that still needs uploading (file:, blob:, content:, ph:).
// Already-hosted URLs, legacy data URIs and empty values are left alone.
export function isLocalPhotoUri(uri: string | undefined): uri is string {
  return !!uri && !/^(https?:|data:)/i.test(uri)
}
