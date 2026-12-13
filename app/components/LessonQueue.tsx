"use client";
import {createContext} from "react";

// Only the lesson page supplies a queue. A stand-alone exercise or a
// scheduled review with the same ID must retain its original route.
export const LessonQueue=createContext<string|undefined>(undefined);
