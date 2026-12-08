import type { OperationMap } from "../lib/lesson-operation";
import { countingOperations } from "./operations-a-counting";
import { geometryOperations } from "./operations-a-geometry";
import { integerOperations } from "./operations-a-integers";

export const operationsA: OperationMap = {
  ...countingOperations,
  ...geometryOperations,
  ...integerOperations,
};
