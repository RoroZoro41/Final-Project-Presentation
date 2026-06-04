import {makeScene2D, Rect, Video} from '@motion-canvas/2d';
import { all, createRef, makeRef, waitFor, waitTransition, waitUntil } from '@motion-canvas/core';
import {fadeTransition} from "@motion-canvas/core/lib/transitions";

export default makeScene2D(function* (view) 
{
    // Background
    view.add(<Rect width={10000} height={10000} fill={"#0e0e19"}></Rect>);
    const video = createRef<Video>();

    const vid = <Video
    ref={video}
    src={"src/Assets/rotating_uv_circle.mp4"}
    play
    loop
    width={1100}
    height={1100}
    playbackRate={1.5}
    opacity={0.}
    >
    </Video>

    view.add(vid);

    yield* vid.opacity(1, 1);
    yield* waitUntil("fade out");
    yield* all(
        video().playbackRate(0.5, 3),
        vid.opacity(0, 3)
    );
    waitTransition(3);
    

    
    
});