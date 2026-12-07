import React from 'react';
import {Composition} from 'remotion';
import {Intro} from './Intro';
import {ApiFlow} from './ApiFlow';
import {CvReel} from './CvReel';

export const Root: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={240} fps={30} width={1280} height={720} />
    <Composition id="ApiFlow" component={ApiFlow} durationInFrames={360} fps={30} width={1280} height={720} />
    <Composition id="CvReel" component={CvReel} durationInFrames={300} fps={30} width={1280} height={720} />
  </>
);
