// Executed by the Vite client build (and once per edition in development).
import {loadContent} from "./content-module.mjs";

const {index}=await loadContent("reader-index");
const {loadUnit}=await loadContent("reader-files");
const units={};
for(const {slug} of index.titles){
  if(!/^[a-z0-9-]+$/.test(slug) || Object.hasOwn(units,slug))throw Error("Invalid lesson key "+slug);
  units[slug]=await loadUnit(slug);
}
process.stdout.write(JSON.stringify({index,units}));
