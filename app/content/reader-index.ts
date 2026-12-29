// The browser receives this value as a static asset. The authoring tools
// run the same lookup on the assembled source (see scripts/reader-assets.mjs).
import {recordDirectory} from "./record-directory";
export const index=recordDirectory();
