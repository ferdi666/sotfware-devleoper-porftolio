export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("css/style.css");
  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.set({ breaks: true }));
};
