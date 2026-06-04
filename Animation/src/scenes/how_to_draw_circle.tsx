import {Circle, Line, lines, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import { all, chain, Color, createRef, DEFAULT, easeOutBack, easeOutElastic, map, slideTransition, tween, Vector2, waitUntil } from '@motion-canvas/core';
import {Code, LezerHighlighter} from '@motion-canvas/2d';
import {parser} from '@lezer/python';
import circleShader from './Shaders/circleShader.glsl';

export default makeScene2D(function* (view) 
{
    Code.defaultHighlighter = new LezerHighlighter(parser);
    view.add(<Rect width={10000} height={10000} fill={"#0e0e19"}></Rect>);
    
    const nakedCircle = "#d8d8d8"
    const red = "#ff5b6b"

    //Let's make a new shader
    
    // I will teach you how to draw a circle

    const circle = createRef<Circle>();
    
    const circ = 
      <Circle
        ref={circle}
        size={0}
        fill={nakedCircle}
        endAngle={0}
        closed
        ></Circle>

    view.add(circ);

    yield* all(
        circle().rotation(360, 2),
        circle().size([300, 300], 2),
        circle().endAngle(360,2),
        )

    yield* waitUntil("a");

    // but for now let's make the color of everything white

    const rectangle = createRef<Rect>();
    const rec =
    <Rect
        ref={rectangle}
        size={[300,300]}
        fill={nakedCircle}
        radius={180}
        clip
        
        // shaders={{
        // fragment: circleShader,
        // uniforms: {
        //     isActive: isActive,
        //     myFloat: 0.5,
        //     myVec2: new Vector2(2, 5),
        //     myColor: new Color('blue'),
        // },
    // }}
    ></Rect>
    
    view.add(rec);
    circ.remove();


    // yield* waitFor(2);

    yield* all
    (
        rectangle().size([350,350], 1),
        rectangle().position.x(300, 1),
        rectangle().radius(10, 1)
    )

    // Now, how do you think you can make a circle?
    yield* waitUntil("b");
    
    // well, it's simple really, we will calculate the distance from the center of the circle, and if that distance exceeds a certain distance, then we won't render anything.
    
    const program = createRef<Code>();
    const code = 
    <Code
        ref={program}
        fontSize={30}
        opacity={0}
        // code={"func main()\n\tprint(\"Hello World\") "}
        x={-300}
        code={
            `\
            shader_type canvas_item;

            void fragment()
            {
                COLOR = vec4(1.0);
                COLOR.a = step(length(UV),0.4);
            }
            `
        }
    ></Code>

    view.add(code);

    yield* program().opacity(1, 0.5);

    //Let's explain the code a little bit

    yield* waitUntil("c");

    yield* all(
        program().position.x(-200, 1),
        program().fontSize(40, 1),

        rectangle().x(rectangle().x() + 220, 1),
    )

    yield* waitUntil("type");

    //- `shader_type canvas_item;` simply means that the shader we are using will only be applied in 2D space

    yield* program().selection(lines(0), 1);
    
    yield* waitUntil("fragment");
    // - `void fragment()` is the fragment function that we will program to color the object
    yield* program().selection(lines(2), 1);


    yield* waitUntil("color");
    // - `COLOR` is simply the final color that will display on the final image. 
    yield* program().selection(program().findAllRanges("COLOR"), 1);
    // it takes 4 inputs, the red, green, blue color intensities, and it also takes the alpha, or opacity of the image; all between values from 0 to 1

    yield* waitUntil("done");
    //Okay, now, let's talk about how we determine how to draw the circle.
    yield* all(
        program().selection(DEFAULT, 1),
        program().position.x(-800, 1),
        program().fontSize(30, 1),
        program().opacity(0, 1),


        rectangle().x(0, 1),
        rectangle().size([500,500], 1),
    );
    yield* waitUntil("point");
    // We will have an arbitrary value that will be the radius of the circle

    const point = createRef<Circle>();
    const p = <Circle
    ref={point}
        // size={20}
        fill={red}
        position={[-100,-100]}
    ></Circle>
    rec.add(p);

    yield* all(
        tween(1, value => {point().size(map(0,30,easeOutElastic(value)))}),
    );
    
    yield* waitUntil("arrow");
    
    
    
    //Then at every pixel of the screen, we will calculate how far we are from the center of the circle, 
    
    const point_pos = point().position;
    const line = createRef<Line>();
    const l = <Line
    ref={line}
    points={[[0,0], () => [point_pos().x, point_pos().y]]}
    stroke={red}
    lineWidth={10}
    arrowSize={20}
    opacity={0}
    endArrow
    ></Line>

    rec.add(l);
    
    yield* chain(
        line().opacity(1, 0.5),
        point().position([-150,0], 1)
        )

    
    yield* waitUntil("radius")
    //if we are equal to or *smaller* than the radius, then we will draw a pixel on the screen representing the circle

    const outline = createRef<Circle>();
    const o = <Circle
        ref={outline}
        size={300}
        stroke={'black'}
        opacity={0}
        lineWidth={7}
    ></Circle>
    rec.add(o);
    
    yield* outline().opacity(.2, 0.5);
    
    yield* waitUntil("clean");

    // okay now let's use the code we wrote and see what happens

    yield* all(
        outline().opacity(0, 1),
        line().opacity(0, 1),
        point().opacity(0, 1),

        
        rectangle().size([350,350], 1),
        rectangle().position.x(300, 1),

        program().position.x(-300, 1),
        program().fontSize(30, 1),
        program().opacity(1, 1),
    )

    o.remove();
    l.remove();
    p.remove();

    yield* waitUntil("run");
    
    // rectangle().shaders(circleShader);

    const fake_circle = createRef<Circle>();
    const fc = <Circle
        ref={fake_circle}
        size={300}
        fill={nakedCircle}
        position={[-175,-175]}
        opacity={0}
    ></Circle>

    rec.add(fc);
    yield* all(
        fake_circle().opacity(1,0.25),
        rectangle().fill('black', 0.25)
    )
    // Oh? The circle is being drawn in the corner? why is that?

    yield* waitUntil("center");
    
    //Well, in shaders, it is convention that its center is not the center of the screen; 
    
    yield* all(
        fake_circle().opacity(0,0.5),
        rectangle().fill(nakedCircle, 0.5),
        rectangle().position([0,0], 0.5),
        rectangle().size([500,500], 0.5),
        program().position.x(-800, 0.5),
        program().opacity(0, 0.5),
    )
    
    yield* waitUntil("cartesian");
    // because shaders uses Cartesian coordinates, 


    const line1 = createRef<Line>();
    const l1 = <Line
    ref={line1}
    stroke={red}
    lineWidth={20}
    points={[[0,-1000], [0,-1000]]}
    ></Line>
    view.add(l1);

    const line2 = createRef<Line>();
    const l2 = <Line
    ref={line2}
    stroke={red}
    lineWidth={20}
    points={[[-1000,0], [-1000,0]]}
    ></Line>
    view.add(l2);

    const number = createRef<Txt>();
    const n = <Txt
    ref={number}
    text={"(0,0)"}
    // fontFamily={"sans"}
    fill={red}
    position={[100,70]}
    fontSize={80}
    ></Txt>
    line2().add(n);

    yield* all(
        line1().points([[0,-1000], [0,1000]], 1),
        line2().points([[-1000,0], [1000,0]], 1),
    )

    yield* waitUntil("topleft");

    //where (0,0) is the the top left; and (1,1) is the bottom right


    yield* all
    (
        line1().points([[-250,-1000], [-250,1000]], 1),
        line2().points([[-1000,-250], [1000,-250]], 1),
        number().position([number().position().x-250, number().position().y-250], 1),
    )

    yield* waitUntil("shiftX");
    //So what do we do to fix this?
    //we will shift the coordinates by 0.5 in both the X

    yield* all
    (
        line1().points([[0,-1000], [0,1000]], 1),
        number().position([number().position().x+250, number().position().y], 1),
    )

    yield* waitUntil("shiftY");
    // and Y direction,

    yield* all
    (
        line2().points([[-1000,0], [1000,0]], 1),
        number().position([number().position().x, number().position().y+250], 1),
    )

    yield* waitUntil("fullCirc");
    // Now let's try the new code 

    yield* all(
        rectangle().position([300,0], 1),
        rectangle().size([350,350], 1),

        program().x(-300, 1),
        program().fontSize(30, 1),
        program().opacity(1, 1),

        line1().x(300, 1),
        line1().opacity(0, 1),
        line2().opacity(0, 1),

        number().position([number().position().x+300,number().position().y], 1),
        number().fontSize(0, 1),
    )

    yield* waitUntil("0.5");

    // where we shifted everything by 0.5

    yield* program().selection(lines(5), 1);
    yield* program().code.insert([5,40], '-0.5', 1);

    yield* waitUntil("fullerCirc");
    //Hooray! the circle works!

    yield* all
    (
        rectangle().fill('black', 0.25),
        fake_circle().position([0,0], 0),
        fake_circle().opacity(1,0.25),
    )


    yield* waitUntil("end");

    yield* all(
        rectangle().opacity(0, 1),
        line1().opacity(0, 1),
        line2().opacity(0, 1),
        number().opacity(0, 1),
        program().opacity(0, 1),
    )

});