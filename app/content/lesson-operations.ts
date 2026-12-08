import type { OperationMap } from "../lib/lesson-operation";
import { operationsJunior } from "./operations-jr";
import { operationsI } from "./operations-i";
import { operationsII } from "./operations-ii";
import { operationsIII } from "./operations-iii";
import { operationsA } from "./operations-a";
import { operationsB } from "./operations-b";
import { operationsC } from "./operations-c";

export const lessonOperations: OperationMap = {
  ...operationsJunior,
  ...operationsI,
  ...operationsII,
  ...operationsIII,
  ...operationsA,
  ...operationsB,
  ...operationsC,
};
