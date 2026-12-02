# Notes

## Package managers

- npm: de default
  - voert inmiddels niet zomaar allerlei postinstall scripts uit, woehoe
- yarn
- pnpm
  - [performant npm](https://pnpm.io/motivation). Global registry, geen 3-fasenaanpak, 
  - node_modules bevat symlinks naar een globale registry van packages
  - [security](https://pnpm.io/feature-comparison)
    - voert al hele tijd geen postinstall scripts uit

## Modules

- CommonJS
  - require('bla.js') bij Node.js
- Asynchronous Module Definition
  - RequireJS
- standaard nu: ES Modules
  - `import`
  - `export`

## Module bundlers

"alles bij elkaar harken en onder elkaar zetten"

- Vite wrapt bundlers
  - vroeger esbuild, tegenwoordig Rolldown
- webpack
  - nu met Rust-implementatie: Rspack
- Rollup
  - nu met Rust-implementatie: Rolldown
- Parcel
- Turbopack
- Grunt
- Gulp
- bun?

### Wat een bundler kan

- alles bij elkaar plakken (minder HTTP-requests)
- dode CSS detecteren/weghalen
- responsive afbeeldingen genereren
- optimaliseren: dode functies weghalen
- uglifyen/minifyen
  ```js
  let x = true;
  let x = !0;
  ```

## SSR

- Next
- Nuxt
- @angular/ssr
- SolidStart
- QwikCity

- Blazor WebAssembly
  - 7MB voor hello world





