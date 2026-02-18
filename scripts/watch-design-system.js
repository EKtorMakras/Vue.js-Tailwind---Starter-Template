import chokidar from "chokidar";
import { exec } from "child_process";

const watcher = chokidar.watch(["src/design-system/tokens.js"], { ignoreInitial: true });

console.log("👀 Watching design-system tokens...");

watcher.on("change", (path) => {
    console.log(`🔄 Detected change in ${path}`);
    exec("node scripts/build-design-system.js", (err, stdout, stderr) => {
        if (err) {
            console.error("❌ Design system rebuild failed");
            console.error(stderr);
            return;
        }
        console.log(stdout);
    });
});
