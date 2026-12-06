import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { BlackHoleVideo } from './BlackHoleVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BlackHoleVideo"
      component={BlackHoleVideo}
      durationInFrames={1800}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{}}
    />
  );
};

registerRoot(RemotionRoot);
