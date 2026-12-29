import { index } from "../content/reader-index";
import { openDirectory } from "./record-directory";

export const directory = openDirectory(index);
