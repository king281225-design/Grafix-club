/* Admin sign-in settings. Only a salted PBKDF2 hash of the password is stored here, never the password itself.
   NOTE: this page is static, so the sign-in is a convenience gate. The real lock is the GitHub access token that
   publishing needs: without it nobody can change the site, whatever they do to this page. */
window.GC_ADMIN = {
  id: "grafix-owner",
  salt: "a9f393f998af8e87bfa62120e02cf08e",
  iterations: 250000,
  hash: "ba532afc3d204a14425970d59734aaf04d1cdfa16c3a750f3add05facdc53061",
  repo: { owner: "king281225-design", name: "grafix-club", branch: "main" }
};
