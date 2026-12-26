export default function (config) {
  for (const dir of ["css", "js", "img", "fonts"]) config.addPassthroughCopy(`src/${dir}`);
  config.addPassthroughCopy("src/guide.html");
  config.ignores.add("src/guide.html");
  config.amendLibrary("md", (md) => md.set({ typographer: true })); // curly quotes
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk" };
}
