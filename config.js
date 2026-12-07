// My Memories — configuration
//
// 1) Paste the Client ID from your Entra app registration below — the SAME
//    registration/Client ID you already use for My Finances. Don't create a
//    new app registration; just add this app's address as a second
//    "Single-page application" redirect URI on that same registration.
// 2) Keep fileName different from whatever file name My Finances uses, so the
//    two apps don't overwrite each other's data in your shared OneDrive app
//    folder.
//
// This file is public once it's uploaded to GitHub — never put a client
// secret, password, or anything private in here. The Client ID is not a
// secret; it only identifies which app registration to use.
window.APP_CONFIG = {
  clientId: "f467736e-033f-4d71-9752-99111a26f5d0",
  fileName: "my-memories-data.json"
};
