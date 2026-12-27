// Allow only internal relative paths (e.g., /courses/1) to prevent open redirects
export function getSafeCallbackUrl(callbackUrl) {
  if (
    typeof callbackUrl === "string" &&
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//")
  ) {
    return callbackUrl;
  }
  return "/";
}
