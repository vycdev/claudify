import { realpathSync } from "node:fs";
import { tmpdir } from "node:os";

// Storage checks reject symlinked ancestors, including aliases in the host's temp path.
const tempDirVariable = process.platform === "win32" ? "TEMP" : "TMPDIR";
process.env[tempDirVariable] = realpathSync(tmpdir());
