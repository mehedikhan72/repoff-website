export default function (config) {
  for (const dir of ["css", "js", "img", "fonts", "video"]) config.addPassthroughCopy(`src/${dir}`);
  config.amendLibrary("md", (md) => md.set({ typographer: true })); // curly quotes
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk" };
}
