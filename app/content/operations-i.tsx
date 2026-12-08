import type { OperationMap } from "../lib/lesson-operation";
import { algebraOperations } from "../components/math-one-operations/algebra";
import { logicOperations } from "../components/math-one-operations/logic";
import { quadraticOperations } from "../components/math-one-operations/quadratics";
import { trigonometryOperations } from "../components/math-one-operations/trigonometry";
import { dataOperations } from "../components/math-one-operations/statistics";

export const operationsI: OperationMap = {
  ...algebraOperations,
  ...logicOperations,
  ...quadraticOperations,
  ...trigonometryOperations,
  ...dataOperations,
};
