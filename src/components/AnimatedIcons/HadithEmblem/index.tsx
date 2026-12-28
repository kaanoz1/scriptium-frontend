"use client";

import React from "react";
import IconWindow from "../IconWindow";
import { useScenePlayback } from "../useScenePlayback";
import Book from "./Book";
import { HADITH_PATH } from "./calligraphy";
import Page from "./Page";
import { POSTER_MS, SCENE_DURATION_MS, sceneAt } from "./scene";
import Tree from "./Tree";

type Props = { isPlaying: boolean };

const HadithEmblem: React.FC<Props> = ({ isPlaying }) => {
  const { sceneRef, time } = useScenePlayback(isPlaying, SCENE_DURATION_MS);
  const { pages, book, title, ...tree } = sceneAt(time ?? POSTER_MS);

  return (
    <IconWindow isPlaying={isPlaying} className="text-amber-900 dark:text-amber-100">
      <g ref={sceneRef} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <Tree {...tree} />
        {book && <Book {...book} />}
        {pages.map(({ key, ...pose }) => (
          <Page key={key} {...pose} />
        ))}
        {title && (
          <path
            d={HADITH_PATH}
            transform={`translate(${title.x} ${title.y})`}
            opacity={title.opacity}
            fill="currentColor"
            stroke="none"
          />
        )}
      </g>
    </IconWindow>
  );
};

export default HadithEmblem;
