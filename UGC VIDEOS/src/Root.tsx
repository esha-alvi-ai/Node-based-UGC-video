import React from "react";
import { Composition } from "remotion";
import { NodeWorkflowVideo } from "./NodeWorkflowVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NodeWorkflowVideo"
        component={NodeWorkflowVideo}
        durationInFrames={1440}
        fps={30}
        width={1080}
        height={1920



        }
      />
    </>
  );
};