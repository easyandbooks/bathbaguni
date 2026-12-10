// 사이트 기본 주소를 한 곳에서 결정합니다. (모든 canonical·sitemap이 이 값을 사용)
// 1순위: Pages CMS > 브랜드 기본 정보 > '사이트 주소(도메인)'
// 2순위: Netlify가 빌드할 때 제공하는 실제 배포 주소(환경변수 URL)
// 둘 다 없으면 빈 값: 가짜 도메인을 넣지 않습니다.
import fs from "node:fs";

export default function () {
  const site = JSON.parse(fs.readFileSync(new URL("./site.json", import.meta.url), "utf8"));
  const fromCms = (site.site_url || "").trim();
  const fromNetlify = (process.env.URL || "").trim();
  return (fromCms || fromNetlify).replace(/\/+$/, "");
}
