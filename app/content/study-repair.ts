import {questionBank} from "./lessons";
import {independentChecks} from "./independent-checks";
import {studyLibraryFor} from "../lib/study-library";

export const library=studyLibraryFor(questionBank,independentChecks);
export const {remainingWork,studyRepair,studyLibrary}=library;
