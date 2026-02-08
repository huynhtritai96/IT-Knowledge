# JavaScript Basic Examples

This folder is ordered for step-by-step learning. Each numbered folder contains runnable examples.

## Requirements
- Node.js (for `.js` and `.mjs`)
- Optional: TypeScript (`tsc`) if you want to compile `.ts`

## Run A Single File
```bash
node 01-Var-Let-Const/var-let-const.js
```

## Run All JavaScript Examples
```bash
./run-all.sh
```

Alternative (without the script):
```bash
find . -type f \( -name "*.js" -o -name "*.mjs" \) -print0 | xargs -0 -n1 node
```

## TypeScript
Compile and run:
```bash
tsc 10-TypeScript/example.ts
node 10-TypeScript/example.js
```

If you don't have `tsc`, you can still run the prebuilt JavaScript file:
```bash
node 10-TypeScript/example.js
```
