import { fileURLToPath } from 'node:url';
import { fixNodeEsmRelativeImports } from './smoke-package-lib.mjs';

fixNodeEsmRelativeImports(fileURLToPath(new URL('../dist', import.meta.url)));
