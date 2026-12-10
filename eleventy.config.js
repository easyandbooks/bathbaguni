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


  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
