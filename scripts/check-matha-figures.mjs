import {checkSubjectFigures} from './check-subject-figures.mjs';

const representatives=['ma-circular-permutation-example-0','ma-probability-tree-example-1','ma-angle-bisector-example-0','ma-circle-tangent','ma-space','ma-euclidean'];
await checkSubjectFigures({subject:'数学A',prefix:'ma-',slug:'ma-combination',representatives});
