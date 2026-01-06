import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import postcss from "rollup-plugin-postcss";

const banner = `"use client";`;

export default [
  // ESM build
  {
    input: "src/index.ts",
    output: {
      dir: "dist/esm",
      format: "esm",
      sourcemap: true,
      preserveModules: true,
      preserveModulesRoot: "src",
      banner,
    },
    plugins: [
      peerDepsExternal(),
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
        outDir: "dist/esm",
        declaration: true,
        declarationDir: "dist/esm",
      }),
      postcss({
        extract: false,
        modules: false,
        inject: true,
        minimize: true,
      }),
    ],
    external: ["react", "react-dom", "react/jsx-runtime", "@changelogai/core"],
  },
  // CJS build
  {
    input: "src/index.ts",
    output: {
      dir: "dist/cjs",
      format: "cjs",
      sourcemap: true,
      preserveModules: true,
      preserveModulesRoot: "src",
      exports: "named",
      banner,
    },
    plugins: [
      peerDepsExternal(),
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
        outDir: "dist/cjs",
        declaration: false,
        declarationDir: undefined,
      }),
      postcss({
        extract: false,
        modules: false,
        inject: true,
        minimize: true,
      }),
    ],
    external: ["react", "react-dom", "react/jsx-runtime", "@changelogai/core"],
  },
];
