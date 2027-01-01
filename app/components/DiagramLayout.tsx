"use client";
import {createContext} from "react";

// Only the current example uses the compact drawing canvas. Mathematical
// coordinates and equal axis scale remain the diagram renderer's responsibility.
// A separate drawing needs its own explanation. When paired with the
// calculation, a shorter caption can leave just the new observation.
export const DiagramLayoutContext=createContext<false|"separate"|"paired">(false);
// In a combined explanation the completed drawings can be compared at rest.
export const StillIllustrations=createContext(false);
