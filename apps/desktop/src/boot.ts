// Keep the packaged pilot separate from existing desktop profiles.
if (require("electron").app.isPackaged) {
  process.env.T3CODE_HOME = require("node:path").join(
    require("node:os").homedir(),
    ".workspace-pilot",
  );
  process.env.T3CODE_DISABLE_AUTO_UPDATE = "true";
}
require("./compileCache.cjs");
require("./main.cjs");
