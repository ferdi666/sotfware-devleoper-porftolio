export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("css/style.css");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.set({ breaks: true }));
};
