import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: { host: "127.0.0.1" },
  plugins: [react()],
  test: {
    // 검색 링크·날짜 계산처럼 화면과 무관한 로직을 검사해요.
    // 화면 테스트가 필요하면 파일 맨 위에 `// @vitest-environment jsdom`을 적어 주세요.
    environment: "node",
    globals: true,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    pool: "forks",
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
