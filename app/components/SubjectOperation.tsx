"use client";
import {PictureFrame,PictureStep} from "./PictureStatus";
import {loadPicture} from "./pictures/load-picture";
import type { ComponentProps, ReactNode } from "react";
import type { Lesson } from "../content/lessons";
import type { OperationMap, OperationOpening } from "../lib/lesson-operation";
import OperationPlayer, { OperationPanel } from "./LessonOperation";

type Subject = NonNullable<Lesson["subject"]>;
type Props = Omit<ComponentProps<typeof OperationPlayer>, "operation">;
function subjectPlayer<K extends string>(file:string,key:K,load:()=>Promise<Record<K,OperationMap>>){
  return loadPicture<Props,Record<K,OperationMap>>(file,load,module=>{
    const operations=module[key];
    return function Play(props:Props){
      const operation=operations[props.slug];
      if(!operation||operation==="existing")return null;
      return <OperationPlayer {...props} operation={operation}/>;
    };
  });
}

const players = {
  中学数学: subjectPlayer("operations-jr","operationsJunior",()=>import("../content/operations-jr")),
  数学I: subjectPlayer("operations-i","operationsI",()=>import("../content/operations-i")),
  数学II: subjectPlayer("operations-ii","operationsII",()=>import("../content/operations-ii")),
  数学III: subjectPlayer("operations-iii","operationsIII",()=>import("../content/operations-iii")),
  数学A: subjectPlayer("operations-a","operationsA",()=>import("../content/operations-a")),
  数学B: subjectPlayer("operations-b","operationsB",()=>import("../content/operations-b")),
  数学C: subjectPlayer("operations-c","operationsC",()=>import("../content/operations-c")),
} satisfies Record<Subject,unknown>;

export function preloadOperation(subject:Subject) {
  void players[subject].preload();
}
export default function SubjectOperation({
  subject,
  opening,
  ...props
}: Props & { subject: Subject; opening: OperationOpening }) {
  const {Picture} = players[subject];
  const frame = (status: ReactNode, controls: ReactNode) => (
    <OperationPanel operation={opening} drawing={status}>{controls}</OperationPanel>
  );
  return (
    <PictureStep>
      <PictureFrame.Provider value={frame}>
        <Picture {...props} />
      </PictureFrame.Provider>
    </PictureStep>
  );
}
