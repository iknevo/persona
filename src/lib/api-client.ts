type Action = "/api/account/delete" | "/api/account/erase" | "/api/account/restore";

/** Calls one of this app's own endpoints. False if it failed for any reason. */
export async function postAction(path: Action) {
  const response = await fetch(path, { method: "POST" }).catch(() => null);
  return response?.ok ?? false;
}
