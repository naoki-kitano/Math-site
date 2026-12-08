import type { OperationMap } from "../lib/lesson-operation";
import { functionLimitOperations } from "./operations-iii/functions-limits";
import { derivativeOperations } from "./operations-iii/derivatives";
import { integralOperations } from "./operations-iii/integrals";
import { applicationOperations } from "./operations-iii/applications";

export const operationsIII: OperationMap = {
  ...functionLimitOperations,
  ...derivativeOperations,
  ...integralOperations,
  ...applicationOperations,
};
