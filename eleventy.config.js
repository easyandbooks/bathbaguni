// Eleventy 설정. 콘텐츠는 src/_data(JSON)와 src/products·gifts·guides(마크다운)에서 읽습니다.
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  // 공개(published: true)된 항목만 모으는 컬렉션
  const published = (glob) => (api) =>
    api.getFilteredByGlob(glob).filter((item) => item.data.published === true);
  eleventyConfig.addCollection("products", published("src/products/*.md"));
  eleventyConfig.addCollection("brands", published("src/brands/*.md"));
  eleventyConfig.addCollection("gifts", published("src/gifts/*.md"));
  eleventyConfig.addCollection("guides", published("src/guides/*.md"));


  // 상품의 브랜드 값(Pages CMS 참조)을 입점 브랜드 항목으로 찾기
  eleventyConfig.addFilter("findBrand", (value, brands) => {
    if (!value || !brands) return null;
    const v = String(value).replace(/^\/+/, "");
    return brands.find((b) => b.inputPath.replace(/^\.\//, "").endsWith(v) || b.data.name === value) || null;
  });

  // 목록에서 id가 같은 항목 하나 찾기 (존·카테고리)
  eleventyConfig.addFilter("byId", (list, id) => (list || []).find((x) => x.id === id) || null);

  // 존(id)별 상품 묶기
  eleventyConfig.addFilter("inZone", (items, zoneId) =>
    (items || []).filter((p) => [].concat(p.data.zone || []).includes(zoneId))
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999)));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
