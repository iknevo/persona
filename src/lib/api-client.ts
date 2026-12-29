/** Calls one of this app's own endpoints. False if it failed for any reason. */
export async function postAction(path: "/api/account/delete" | "/api/account/restore") {
  const response = await fetch(path, { method: "POST" }).catch(() => null);
  return response?.ok ?? false;
}
