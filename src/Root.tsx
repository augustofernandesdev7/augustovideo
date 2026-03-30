import React from "react";
import { Composition } from "remotion";
import { MyVideo, VIDEO_DURATION } from "./Video";
import { MyVideo916, VIDEO_DURATION_916 } from "./Video916";

// Font import — swap "Inter" for your preferred Google Font
const fontUrl = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <style>{`@import url('${fontUrl}');`}</style>
      <Composition
        id="MyVideo"
        component={MyVideo}
        durationInFrames={VIDEO_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MyVideo-916"
        component={MyVideo916}
        durationInFrames={VIDEO_DURATION_916}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
