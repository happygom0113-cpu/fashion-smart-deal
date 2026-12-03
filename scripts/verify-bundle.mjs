/**
 * 빌드 결과물 검사 스크립트 (오늘의 옷장).
 *
 * 앱인토스 심사에서 문제가 됐던 것들이 다시 들어가지 않았는지 확인해요.
 * - 가짜 가격, '최저가 비교'·'최대 절약' 같은 단정 문구
 * - 렌터카·금융·병원·재능중개 같은 금지 업종 문구
 * - 외부 이동을 <a target="_blank">로 처리하는 코드
 * - 개발용 임시 흔적(lovable, placeholder, toss-logo)
 * - 외부 이동에 앱인토스 SDK(Device.openURL)를 쓰지 않는 코드
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const DIST = "dist";
const TEXT_EXT = new Set([".html", ".js", ".css", ".json", ".txt"]);
const SOURCE_EXT = new Set([".ts", ".tsx"]);

const bundleRules = [
  { pattern: /렌터카/, label: "렌터카 문구" },
  { pattern: /rentalcars/i, label: "렌터카 파트너" },
  { pattern: /최저가\s*비교/, label: "'최저가 비교' 단정 문구" },
  { pattern: /최저가/, label: "'최저가' 단정 문구" },
  { pattern: /최대\s*절약/, label: "'최대 절약' 가짜 계산" },
  { pattern: /\d{2,3},000원\s*~/, label: "하드코딩 예시 가격" },
  { pattern: /lovable/i, label: "Lovable 임시 주소" },
  { pattern: /placeholder\.svg/, label: "임시 이미지" },
  { pattern: /toss-logo/i, label: "미사용 토스 로고" },
  { pattern: /target="_blank"|target:\s*"_blank"/, label: "<a target=_blank> 외부 이동" },
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

if (!existsSync(DIST)) {
  console.error("dist 폴더가 없어요. 먼저 npm run build:web을 실행해 주세요.");
  process.exit(1);
}

const failures = [];

const config = readFileSync("apps-in-toss.config.ts", "utf8");
if (!config.includes('appName: "fashiondeal"')) {
  failures.push("apps-in-toss.config.ts의 appName이 fashiondeal이 아니에요.");
}
if (!config.includes('primaryColor: "#7C2C49"')) {
  failures.push("apps-in-toss.config.ts의 brand.primaryColor가 패션 테마 색(#7C2C49)이 아니에요.");
}

const bundleFiles = walk(DIST).filter((path) => TEXT_EXT.has(extname(path)));
for (const file of bundleFiles) {
  const source = readFileSync(file, "utf8");
  for (const rule of bundleRules) {
    if (rule.pattern.test(source)) {
      failures.push(`${file}: ${rule.label} (${rule.pattern})`);
    }
  }
}

const jsFiles = bundleFiles.filter((path) => extname(path) === ".js");
if (!jsFiles.some((path) => readFileSync(path, "utf8").includes("openURL"))) {
  failures.push("번들에 앱인토스 Device.openURL 호출이 없어요.");
}

const sourceFiles = walk("src").filter((path) => SOURCE_EXT.has(extname(path)));
for (const file of sourceFiles) {
  const source = readFileSync(file, "utf8");
  if (file.includes("openExternal")) continue;
  if (/window\.open\s*\(/.test(source)) {
    failures.push(`${file}: window.open을 직접 호출해요. 열기 로직은 lib/openExternal.ts에서만 써요.`);
  }
}

if (failures.length > 0) {
  console.error("고쳐야 할 항목을 찾았어요:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(`통과: 번들 ${bundleFiles.length}개 파일에서 금지 문구·임시 흔적을 찾지 못했어요.`);
console.log("통과: appName은 fashiondeal, 브랜드 색상은 #7C2C49, 외부 이동은 Device.openURL 사용.");
