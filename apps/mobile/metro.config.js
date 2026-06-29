// Metro config for an Expo app inside an npm-workspaces monorepo, wired for
// NativeWind v4. Watches the repo root so shared packages resolve correctly.
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Watch all files in the monorepo.
config.watchFolders = [workspaceRoot];

// 2. Resolve modules from both the app and the workspace root.
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// 3. Let workspace packages (@ananta/*) resolve from source.
config.resolver.disableHierarchicalLookup = false;

// 4. NativeWind's default cliCommand is `node <unquoted path>`, and its runner
//    does `cliCommand.split(" ")` — which shatters any absolute path containing
//    a space (e.g. "...\Ananta App\..."), breaking the Tailwind CLI spawn on
//    Windows. Pass an explicitly QUOTED path: the quotes survive the split +
//    shell rejoin so cmd.exe parses it correctly. Harmless on Linux/CI paths.
const tailwindBin = path.join(
  path.dirname(require.resolve('tailwindcss/package.json')),
  require('tailwindcss/package.json').bin.tailwindcss,
);
const cliCommand = `node "${tailwindBin}"`;

module.exports = withNativeWind(config, { input: './global.css', cliCommand });
