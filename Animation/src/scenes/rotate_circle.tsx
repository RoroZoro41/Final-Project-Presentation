import {Circle, Code, Layout, Line, lines, makeScene2D, Rect} from '@motion-canvas/2d';
import { all, createRef, DEFAULT, Direction, easeInOutSine, easeOutBounce, easeOutCubic, easeOutElastic, loop, loopUntil, slideTransition, spawn, tween, waitFor, waitUntil } from '@motion-canvas/core';

export default makeScene2D(function* (view) {

    const red = "#ff5b6b"
    const blu = "#5b8cff"
    const white = "#d8d8d8"



    view.add(<Rect width={10000} height={10000} fill={"#0e0e19"}></Rect>);
    
    const p = <Layout width={300} height={300} ></Layout>
    view.add(p);
    
    const Ball = createRef<Circle>();
    const ball = <Circle ref={Ball} width={300} height={300} x={300} fill={"#d8d8d8"}></Circle>
    p.add(ball);
    

    yield* slideTransition(Direction.Left, 1);

    // Now it's time to move the circle; we will use the vertex shader.
    
    
    yield* waitUntil("a");
    //To make the object move in a circular motion, let me explain to you how to utilize the sin and cos functions.

    yield* p.rotation(360*3, 5);
    yield* waitUntil("b");
    
    ball.parentToWorld();

    yield* Ball().size([0, 0], 0.2);

    yield* waitUntil("dot");

    // Please look at this dot 
    // This dot represents the sin function

    yield* all(
        Ball().position([0,-400], 0),
        Ball().fill(red, 0),
        Ball().size([100, 100], 0.2),
    )

    yield* waitUntil("vOscillate");

    spawn(function*() {
        yield* loop(
            //   () => rect.rotation(0).rotation(360, 2, linear),

            () => Ball().position([0, 400], 2,easeInOutSine).to([0, -400], 2,easeInOutSine),
        )
        }

    );

    yield* waitFor(2.5);
    //And this dot
    // represents the cos function

    const Ball2 = createRef<Circle>();
    const ball2 = <Circle ref={Ball2} x={300} fill={blu}></Circle>
    p.add(ball2);
    
    
    yield* Ball2().size([100, 100], 0.5, easeOutElastic);




    spawn(function*() {
        yield* loop(
            //   () => rect.rotation(0).rotation(360, 2, linear),

            () => Ball2().position([-400, 0], 2,easeInOutSine).to([400, 0], 2,easeInOutSine),
        )
        }

    );


    yield* waitUntil("lines");

    //Now, let's draw lines that indicate where the intersection of these lines occur

    const lineR = createRef<Line>();
    const lineB = createRef<Line>();

    const lR = <Line ref={lineB} points={[[0, -1000], [0, 1000]]} stroke={blu} lineWidth={10} opacity={0} lineDash={[30,30]}></Line>
    const lB = <Line ref={lineR} points={[[-1000, 0], [1000, 0]]} stroke={red} lineWidth={10} opacity={0} lineDash={[30,30]}></Line>

    ball.add(lB);
    ball2.add(lR);

    yield* all(
        lineR().opacity(1,1),
        lineB().opacity(1,1),
    )

    yield* waitUntil("circle!!")

    // This shape...
    // outlines a circle!

    const outline = createRef<Circle>();
    view.add(<Circle ref={outline} size={[800,800]} stroke={white} lineWidth={10} opacity={0} lineDash={[50,50]}></Circle>)

    yield* outline().opacity(1,1);

    // So by combining simple harmonic motion in the X direction, with one in the Y direction, this creates a circle!
    yield* waitUntil("code");

    // Now let's implement this into code

    yield* all(
        Ball().opacity(0,1),
        Ball2().opacity(0,1),
        lineR().opacity(0,1),
        lineB().opacity(0,1),
        outline().opacity(0,1),
    )

    ball.remove;
    ball2.remove;
    lR.remove;
    lB.remove;

    const program = createRef<Code>();
    const code = <Code
        ref={program}
        fontSize={50}
        opacity={0}
        x={-140}
        code={
            `\
            void vertex()
            {
                VERTEX.y += sin(TIME) * 200.0;
                VERTEX.x += cos(TIME) * 200.0;
            }
            `
        }
    ></Code>

    view.add(code);

    yield* program().opacity(1,1);

    // Quite simple right?
    yield* waitUntil('Time')
    // TIME here simply increases constantly forever
    
    // yield* program().selection(lines(5), 1);
    // yield* program().selection(program().findAllRanges("COLOR"), 1);

    yield* program().selection(program().findAllRanges("TIME"), 1);

    yield* waitUntil("split")

    // let's put it to good use then
    
        const rect = createRef<Rect>();
        const rectangle = <Rect
            ref={rect}
            // size={[350,350]}

            fill={'black'}
            x={300}
            opacity={0}
            clip
        ></Rect>
    
        view.add(rectangle)
    
    
    yield* all(
        program().position.x(-300, 1),
        program().fontSize(30,1),
        program().selection(DEFAULT, 1),
        
        rect().opacity(1,2),
        rect().size([350,350],2)
    )

    yield* waitUntil("spawn")


    const c = createRef<Circle>();
    const C = <Circle ref={c} fill={'white'} size={100} opacity={0}></Circle>
    rectangle.add(C);

    yield* c().opacity(1,0.25)

    yield* waitUntil('move')
    
    // The Vertexes get shifted on the Y axis by the sin function

    
    yield* all(
        program().selection(lines(2), 1),

        c().position([0,100],0.75,easeInOutSine).to([0,-100],1,easeInOutSine).to([0,0],0.75,easeInOutSine)
    )

    yield* waitUntil('moveX')
    
    // The Vertexes get shifted on the Y axis by the sin function

    
    yield* all(
        program().selection(lines(3), 0.5),

        c().position([100,0],0.75,easeInOutSine).to([-100,0],1,easeInOutSine).to([0,0],0.75,easeInOutSine)
    )

    yield* program().selection(DEFAULT,1);
    
    yield* waitUntil("circular")

    //together, they look like circular motion!

    const lay = createRef<Layout>();
    const layin = <Layout ref={lay} size={[300,300]} ></Layout>

    rectangle.add(layin);
    C.reparent(layin);

    yield* c().x(100,0.5)
    yield* layin.rotation(720,5)

    yield* waitUntil("end")

    yield* all(
        program().opacity(0,1),
        rect().opacity(0,1)
    )
});