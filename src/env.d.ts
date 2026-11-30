/// <reference types="astro/client" />

declare module '*.yaml' {
  const value: Record<string, any>;
  export default value;
}

declare module '*.yml' {
  const value: Record<string, any>;
  export default value;
}

// EXAMPLE  ~ API
// --------------------------------------------
// import siteConfig from '../config/site.yaml';
// console.log(siteConfig.agency.name);
// --------------------------------------------