import type {DrawingProps} from "../../lib/picture-groups";
import UnitPicture from "../UnitPicture";
import ChangePicture from "../ChangePicture";
import SignPicture from "../SignPicture";
import WavePicture from "../WavePicture";
import {ShiftPicture} from "../Math2TrigDiagram";
import PolesPicture from "../PolesPicture";
import SolutionsPicture from "../SolutionsPicture";
import BandPicture from "../BandPicture";
import AdditionPicture from "../AdditionPicture";
import ScaledPicture from "../ScaledPicture";
import HarmonicPicture from "../HarmonicPicture";
import CancellationPicture from "../CancellationPicture";

export default function TrigonometryPictures({drawing}:DrawingProps<"Trigonometry">){
  switch(drawing.kind){
    case "unit":return <UnitPicture task={drawing.task}/>;
    case "change":return <ChangePicture task={drawing.task}/>;
    case "sign":return <SignPicture task={drawing.task}/>;
    case "shift":return <ShiftPicture task={drawing.task}/>;
    case "wave":return <WavePicture task={drawing.task}/>;
    case "poles":return <PolesPicture task={drawing.task}/>;
    case "solutions":return <SolutionsPicture task={drawing.task}/>;
    case "band":return <BandPicture task={drawing.task}/>;
    case "addition":return <AdditionPicture task={drawing.task}/>;
    case "scaled":return <ScaledPicture task={drawing.task}/>;
    case "harmonic":return <HarmonicPicture task={drawing.task}/>;
    case "trig-cancel":case "cancel":return <CancellationPicture task={drawing.task}/>;
  }
}
