"use client";

import React from "react";
import IconWindow from "../IconWindow";
import { useScenePlayback } from "../useScenePlayback";
import Critic from "./Critic";
import { Anger, Dust, Sweat, Tick, Verdict } from "./Marks";
import Narrator from "./Narrator";
import { POSTER_MS, SCENE_DURATION_MS, sceneAt } from "./scene";

type Props = { isPlaying: boolean };

const JarhTadilEmblem: React.FC<Props> = ({ isPlaying }) => {
  const { sceneRef, time } = useScenePlayback(isPlaying, SCENE_DURATION_MS);
  const { narrator, critic, hand, written, tick, verdict, anger, sweat, dust } = sceneAt(
    time ?? POSTER_MS,
  );

  return (
    <IconWindow isPlaying={isPlaying} className="text-red-900 dark:text-red-100">
      <g ref={sceneRef} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {dust && <Dust {...dust} />}
        {narrator && <Narrator {...narrator} />}
        {sweat && <Sweat {...sweat} />}
        <Critic position={critic} hand={hand} written={written} />
        {tick && <Tick {...tick} />}
        {anger && <Anger {...anger} />}
        {verdict && <Verdict {...verdict} />}
      </g>
    </IconWindow>
  );
};

export default JarhTadilEmblem;
