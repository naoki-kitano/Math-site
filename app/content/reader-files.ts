// Source implementation for the server and tests. Vite emits one
// independently cached file per lesson for the browser.
import { studyUnit } from "./unit-source";

export async function loadUnit(slug:string){
  return studyUnit(slug);
}
