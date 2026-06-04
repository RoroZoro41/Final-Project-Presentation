import {Gradient, Img, Line, makeScene2D, Rect, Video} from '@motion-canvas/2d';
import {Color, waitFor} from '@motion-canvas/core';

const bg = new Color("#0e0e19");


export default makeScene2D(function* (view) {

    view.add(<Rect width={10000} height={10000} fill={bg}></Rect>)
    
    // Add the video to the scene
    view.add
    (
        <Video
            src={"src/Assets/rotating_uv_circle.mp4"}
            width={1100}
            height={1100}
            play
            loop
            playbackRate={1.2}
        >
        </Video>
    )

    const xGradient = new Gradient({
        type: 'linear',
        from: [-480, 500],
        to: [480, 500],
        stops: [
            { offset: 0, color: '#44ff00' },
            { offset: 1, color: '#ffffff' },
        ],
    });

    const yGradient = new Gradient({
        type: 'linear',
        from: [-500, -480],
        to: [-500, 480],
        stops: [
            { offset: 0, color: '#ff0000' },
            { offset: 1, color: '#ffffff' },
        ],
    });

    const xLine = 
    <Line
        points={[[-480, 500], [480, 500]]}
        stroke={xGradient}
        lineWidth={20}
        arrowSize={40}
        startArrow
    ></Line>
    
    const yLine =
     <Line
        points={[[500, -480], [500, 480]]}
        stroke={yGradient}
        lineWidth={20}
        arrowSize={40}
        startArrow
    ></Line>
    
     const uv = 
    <Img 
        src={"src/Assets/UV visualizer.png"}
        width={900}
        height={900}
        opacity={0.8}
    >
    </Img>
         
    
    view.add(xLine);
    view.add(yLine);
    view.add(uv);
    
    
    yield* waitFor(10);

});