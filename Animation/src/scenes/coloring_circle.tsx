import {Circle, Code, findAllCodeRanges, Img, Line, makeScene2D, Rect, Txt, Video, word} from '@motion-canvas/2d';
import { all, chain, createRef, DEFAULT, easeInCubic, easeInElastic, easeOutExpo, easeOutQuart, easeOutSine, loop, makeRef, map, spawn, tween, waitFor, waitTransition, waitUntil } from '@motion-canvas/core';
import circleShader from './Shaders/circleShader.glsl';
import TrueCircleShader from './Shaders/TrueCircleShader.glsl'

const red = "#ff5b6b"
const grn = "#7fff5b"


export default makeScene2D(function* (view) 
{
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

    yield* waitUntil("start")
    // Now, it's time to color the circle
    // But before that, let me explain what something.
    // Why does the final circle look like this?
    //Well, quite simply; the circle's color depends on its coordinates on the screen.
    //How so you might ask?
    //Well, let me show a simple example

    
    yield* vid.opacity(1, 1);


    yield* waitUntil("code")

    //What do you think will happen if I color the screen, the color green, 

    const program = createRef<Code>();
    const code = <Code
        ref={program}
        fontSize={60}
        opacity={0}
        code={
            `\
            
void fragment()
{
    COLOR.r 
}
            `
        }
    ></Code>
    
    view.add(code)

    yield* chain(
        video().opacity(0,1),
        program().opacity(1,1)
    )

    yield* waitUntil("depending")

    //depending on it's x position?

    yield* program().code.insert([3,11],' = UV.y',1);

    yield* waitUntil("red")

    const R = createRef<Img>()
    const redd = <Img ref={R} opacity={0} width={'100%'} height={'100%'} src={'src/Assets/Red UV.png'}></Img>

    view.add(redd);

    yield* program().opacity(0,1)
    yield* R().opacity(1,1)


    //Quite the sight ey?
    //Well, let's explain how this works.
    yield* waitUntil("rExplain")

    //As I said before, the shader's center is usally (0,0) in the top left corner;
    //that means x is 0 at the left, 

    const vline = createRef<Line>();
    const vertical = <Line ref={vline} opacity={0} points={[[-500,-480],[-500, 0]]} lineWidth={20} stroke={grn} endArrow arrowSize={30}></Line>
    view.add(vertical)


    const text = createRef<Txt>()
    const T = <Txt ref={text} opacity={0} text={'0'} position={[-400,-400]} fontSize={100} fill={grn} ></Txt>
    view.add(T);

    yield* all(
        vline().opacity(1,1),
        text().opacity(1,1)
    )

    yield* waitUntil("one")

    //and 1 in the right
    
    yield* all(
        vline().points([[-500,-480],[-500, 500]],1),
        text().y(460,1),
        tween(1, value => { text().text(map(0, 1, easeOutSine(value)).toFixed(1)) }),

    )

    yield* waitUntil("green")

    //and if I color the pixels depending on the x position, then that means the pixels will get brighter and brighter the further they go right 
    //  Now, if I do the same for the color green on the y direction

    
    const G = createRef<Img>()
    const green = <Img ref={G} opacity={0} width={'100%'} height={'100%'} src={'src/Assets/Green UV.png'}></Img>
    view.add(green);

    green.zIndex(0);
    vertical.zIndex(1);
    T.zIndex(1);

    yield* all(
        R().opacity(0,1),
        G().opacity(1,1),

        vline().stroke(red,1),
        text().fill(red,1),

        vline().points([[-500,-480],[500, -480]],1),
        text().position([460,-400],1),
    )

    yield* waitUntil('combine')

    //Now, Here is what happens when we combine the red and green colors together

    const RG = createRef<Img>()
    const redgreen = <Img ref={RG} opacity={0} width={'100%'} height={'100%'} src={'src/Assets/RedGreen UV.png'}></Img>
    view.add(redgreen);

    yield* all(
        R().opacity(0.5,3),
        G().opacity(0.5,3),
        RG().opacity(1,3)
        
    )


    /*
    oooh! 
    pretty!
    Nothing changed too much in actuality, the far right is pure red
    the far bottom is pure green, 
    and where the red and green meet becomes yellow
    and the top left corner is still black, because both values are zero here

    Alright!
    now we can FINALLY color the circle!
    Back to the fragment function!
    */
    yield* waitUntil("FINALLY")
    
    yield* all(
        R().opacity(0,0),
        G().opacity(0,0),
        RG().opacity(0,1),
        vline().opacity(0,1),
        text().opacity(0,1),

    )
    
    yield* all(
        program().opacity(1,1),
        program().fontSize(50,0),       
        program().code(`\
            
void fragment()
{
	vec2 centeredUV = UV - vec2(0.5);
	float dist = length(centeredUV);
	COLOR.a = 1.0 - step(radius, dist);
}
            `,0)
        
    )

    yield* waitUntil("COLOR")

    //if we simply color the circle with it's UV, nothing interesting happens

    yield* program().code.insert([3,0],' COLOR.r = UV.x * 1.2;\n COLOR.g = UV.y * 1.2;\n',1)

    yield* waitUntil("watch")

    const cunt = createRef<Circle>();
    const C = <Circle
    ref={cunt}
    opacity={0}
    fill={'white'}
    size={200}
    x={300}
    shaders={circleShader}
    ></Circle>
    view.add(C)

    
    
    const hline = createRef<Line>();
    const horizontal = <Line ref={hline} opacity={0} points={[[-110,-100],[-110,100]]} lineWidth={20} stroke={grn} endArrow arrowSize={30}></Line>
    
    C.add(horizontal)
    vertical.reparent(C)
    T.reparent(C)



    yield* all(
        vline().points([[200,-100],[400,-100]],0),
        vline().stroke('black',0),
        vline().opacity(0,0),

        text().position([-100,-200],0),
        text().fill('black',0),
        text().text('(0,0)',0),
        text().opacity(0,0),
    )

    yield* program().opacity(0,1)
    yield* cunt().opacity(1,1)

    
    // yield* tween(
    // 5,
    // value => {
    //   const angle = value * 2 * Math.PI;
    //   cunt().position.x(300 * Math.cos(angle));
    //   cunt().position.y(300 * Math.sin(angle));
    // }
    //   );

    yield loop(
      () => tween(
        5,value =>{
            const angle = value * 2 * Math.PI;
            cunt().position.x(300 * Math.cos(angle));
            cunt().position.y(300 * Math.sin(angle));
        }
      )
    )


    yield* waitUntil('looksie')

    yield* all(
        hline().opacity(1,1),
        vline().opacity(1,1),
        text().opacity(1,1),
    )

    yield* waitUntil("screen")

    //That is because we don't want to take the colors of the circle,
    //we want to take the colors of the SCREEN


    code.zIndex(2)
    yield* all(
        program().fontSize(program().fontSize()-10,0),
        program().opacity(1,1),
        cunt().opacity(0.3,1)
    )

    yield* all(
        program().code.replace(word(3,10,3),' SCREEN_UV',1),
        program().code.replace(word(4,10,3),' SCREEN_UV',1)    
    )

    horizontal.reparent(view)
    vertical.reparent(view)
    T.reparent(view)

    yield* all(
        text().opacity(0.3,0).to(1,1,easeInCubic),
        text().fill('white',0),
        text().x(-360,1),
        text().y(-390,1),
        
        vline().opacity(0.3,0).to(1,1, easeInCubic),
        vline().position([0,0],1),
        vline().points([[-500,-500],[-200,-500]],1),
        vline().stroke(red,0),
        
        hline().opacity(0.3,0).to(1,1, easeInCubic),
        hline().position([0,0],1),
        hline().points([[-500,-500],[-500,-200]],1),
    )

    cunt().shaders(TrueCircleShader),
    
    
    
        yield* all(
            program().opacity(0,1),
            cunt().opacity(1,1),
    
            RG().opacity(0.3,1)        
        )
        
    

    yield* waitUntil("end")    
});