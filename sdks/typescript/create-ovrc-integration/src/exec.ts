import { spawn } from "child_process";

export function run(command: string, args: string[]): Promise<string> {
  return new Promise((resolve, reject) => {
    const stdio: ["inherit", "pipe", "inherit"] = ["inherit", "pipe", "inherit"];
    // Windows needs a shell to run npm.cmd. Pass one pre-quoted string so args
    // (e.g. ">=1 <2") aren't shell-interpreted and DEP0190 isn't triggered.
    const child =
      process.platform === "win32"
        ? spawn([command, ...args].map((a) => `"${a}"`).join(" "), {
            stdio,
            shell: true,
          })
        : spawn(command, args, { stdio });
    child.on("error", reject);

    let output = "";
    child.stdout.setEncoding("utf8").on("data", (chunk: string) => {
      output += chunk;
    });
    child.on("close", (code) => {
      if (code === 0) {
        resolve(output);
      } else {
        reject(
          new Error(`${command} ${args.join(" ")} exited with code ${code}`),
        );
      }
    });
  });
}
