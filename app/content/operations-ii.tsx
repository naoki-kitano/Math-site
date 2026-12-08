import type { OperationMap } from "../lib/lesson-operation";
import { algebraOperations } from "./math2-operations/algebra";
import { geometryOperations } from "./math2-operations/geometry";
import { trigExpOperations } from "./math2-operations/trig-explog";
import { calculusOperations } from "./math2-operations/calculus";

export const operationsII: OperationMap = {
  ...algebraOperations,
  ...geometryOperations,
  ...trigExpOperations,
  ...calculusOperations,
};
