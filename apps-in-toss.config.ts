import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "fashiondeal",
  brand: {
    primaryColor: "#7C2C49",
  },
  permissions: [],
  webView: {},
  webBundleDir: "dist",
  navigationBar: {
    withTitle: true,
    withBackButton: true,
    withHomeButton: false,
  },
});
