import type {DrawingProps} from "../../lib/picture-groups";
import DecadePicture from "../DecadePicture";
import LogIntervalPicture from "../LogIntervalPicture";
import PowerOrderPicture from "../PowerOrderPicture";
import BinomialPicture from "../BinomialPicture";
import {CoordinateWalk,StraightAngle} from "../CoordinateWalk";
import OrdinatePicture from "../OrdinatePicture";
import AnglePicture from "../AnglePicture";

export default function PowersPictures({drawing}:DrawingProps<"Powers">){
  switch(drawing.kind){
    case "decade":return <DecadePicture task={drawing.task}/>;
    case "log-interval":return <LogIntervalPicture task={drawing.task}/>;
    case "power-order":return <PowerOrderPicture task={drawing.task}/>;
    case "binomial":return <BinomialPicture task={drawing.task}/>;
    case "straight-angle":return <StraightAngle task={drawing.task}/>;
    case "coordinates":return <CoordinateWalk task={drawing.task}/>;
    case "point-read":return <OrdinatePicture task={drawing.task}/>;
    case "angle":return <AnglePicture task={drawing.task}/>;
  }
}
