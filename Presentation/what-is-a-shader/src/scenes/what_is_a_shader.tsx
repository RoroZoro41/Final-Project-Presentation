import {Circle, Img, makeScene2D, Rect, Txt, Video} from '@motion-canvas/2d';
import { all, beginSlide, chain, createRef, DEFAULT, easeInBack, easeInBounce, easeInOutBack, easeInQuad, easeInQuart, easeInSine, easeOutBack, easeOutBounce, easeOutCubic, easeOutExpo, easeOutQuad, easeOutQuart, easeOutSine, linear, loopFor, makeRef, range, waitFor, waitUntil } from '@motion-canvas/core';

const background = "#0e0e19"
const white = '#fff2d6'
const fancy = 'Playwrite GB J'
const bland = 'Fira Code'

export default makeScene2D(function* (view) 
{
    const bg = createRef<Rect>();
    view.add(<Rect ref={bg} size={['100%', '100%']} fill={background}></Rect>)

    yield* beginSlide("Hi")
    // 2. Hi! My name is Riad and my presentation is about shaders 
    // used in videogames and video rendering.
    // 	Now, what is a shader you might ask? Well it can be anything!

    
    const T = createRef<Txt>();
    const text = <Txt
    ref={T}
    fill={white}
    fontFamily={fancy}
    fontSize={70}
    // y={-300}
    y={-600}
    >Made by Riad Al Eid</Txt>
    view.add(text)

    const R = createRef<Rect>();
    const rect = <Rect
    ref={R}
    size={550}
    y={150}
    opacity={0}    
    fill={white} 
    clip
    >
        
        
    </Rect>
    view.add(rect)

    const I = createRef<Img>();
    const img = 
    <Img
        ref={I}
        src={'src/Assets/Riad fancy.png'}
        size={['55%','55%']}
    ></Img>
    rect.add(img);
    
    yield* all(
        T().y(-300,1),
        R().opacity(1,1)
    )

    
    // yield* beginSlide("woops")
    
    // oh woops
    
    yield* beginSlide("lighting")
    
    //   Have you ever seen digital artwork with beautiful lighting?
    
    // yield* I().src('src/Assets/Riad goof.png',0)
    var TMP = createRef<Rect>();
    var tmp = <Rect ref={TMP} layout gap={100} height={'55%'} y={-100} x={2000}></Rect>;
    view.add(tmp)

    tmp.add(<Img src={'src/Assets/lighting/cash-macanaya-K3H0pgH4fok-unsplash.jpg'} height={900} topLeft={TMP().bottom}></Img>)
    tmp.add(<Img src={'src/Assets/lighting/callum-mullin-snUYE3muAQg-unsplash.jpg'} height={900}></Img>)
    tmp.add(<Img src={'src/Assets/lighting/itsiken-pmYoy3WaFPU-unsplash.jpg'} height={900}></Img>)



    yield* all(
        R().x(R().x()-4000,10,linear),
        TMP().x(TMP().x()-4099,10,linear),
        T().opacity(1,1.5).to(0,1)
    )
    
    tmp.removeChildren;
    yield* beginSlide("boring")
    // They can also make boring models more...
    
    yield* all(
        I().src('src/Assets/boring/No shader.png',0),
        I().size([800,800],0),
        R().y(0,0),
        R().size([800,800],0),
        R().x(0,0.5,easeOutBack),
    )

    yield* beginSlide("interesting")
    
    // Interesting...

    yield* I().src('src/Assets/boring/With shader.png');

    // This is a rooftop example, with and without, big difference ey?
    yield* beginSlide("toon shader")

    //It can also make really cool cartoon style 3d models!

    yield rect.rotation(360*1,1,easeInOutBack)
    yield* waitFor(0.5)
    yield* I().src('src/Assets/toon.png',0)
    yield* waitFor(0.5)
    

    yield* beginSlide("Arcane")

    
    yield   R().width(0,0.5,easeInBack)
    yield*  I().width(0,0.5,easeInBack)
    yield   I().src('src/Assets/arcane.png',0)
    yield   R().width('90%',0.5,easeOutBack)
    yield   I().x(-100,0)
    yield*  I().width('200%',0.5,easeOutBack)
    // yield   I().x(0,0)
    

    //Well, not ONLY does it make
    yield* beginSlide("prettier")

    const V = createRef<Video>()
    const vid = <Video ref={V} play src={'src/Assets/Vids/teacup.mp4'} opacity={0} width={R().width}></Video>

    rect.add(vid)

    yield* all(
        I().opacity(0,1),
        V().opacity(1,1),
    )
    
    yield* waitUntil('details')
    
    // 8. adds details to models, 
    
    yield* chain(
        R().opacity(0,1),
        V().src('src/Assets/Vids/portal.mp4',0),
        V().width(DEFAULT,0),
        V().height(R().height(),0),
        R().opacity(1,1),
    )
    
    yield* waitUntil('style')

    //9. and make extremely stylistic 3d cartoons...

    yield* chain(
        R().scale(0,2,easeInSine),
        V().opacity(0,0),
        I().opacity(1,0),
        I().src('src/Assets/skull.png',0),
        I().width(DEFAULT,0),
        R().scale(1,2,easeOutSine),
    )
    

    yield* beginSlide('2D!')

    V().seek(0)
    yield* all(
        I().opacity(0,0),
        R().width(I().width(),0),
        V().src('src/Assets/Vids/dithering anim.mp4',0),
        V().height(V().height()+80,0),
        V().opacity(1,0),
        R().width('55%',0)
    )

    yield* waitFor(5);

    //11. God.... Shaders are just so fricking cool don't you agree?

    yield* chain(
        R().width(0,1,easeInQuart),
        V().src('src/Assets/Vids/koi.mp4',0),
        R().width('90%',1,easeOutQuart),
    )

    yield* waitFor(5);

    yield* R().height(0,1,easeInQuart)
    yield V().src('src/Assets/Vids/mesmerizing.mp4',0)
    V().seek(0);
    yield* R().height('55%',1,easeOutQuart)

    yield* waitFor(5);

    //     Okay, okay, let's start from the beginning, and I might 
    // teach you how to make a shader yourself.
    yield* R().opacity(0,3,linear)

    //     First of all, what makes shaders so capable and powerful?
    yield* beginSlide('CPU')
    
    // 13. The CPU is the Brain of the computer, it does complicated tasks sequentially
    //	Consider the CPU as a master craftsman that has the 
    // capability to make high quality pieces of art. 
    // But struggle in making a large quantity of requests at once.


    view.add(<Rect size={[300,300]} x={-350} fill={'teal'}></Rect>)
    view.add(<Rect size={[300,300]} x={350} fill={'teal'}></Rect>)

    const circles: Circle[] = []
    const circle = <Circle
        ref={makeRef(circles,0)}
        size={150}
        fill={'teal'}
        x={-300}
    ></Circle>
    view.add(circle)

yield* loopFor(6, function* () {
    yield* circles[0].x(300, 2).to(-300, 0);
});

    yield* beginSlide('GPU')
    
    //14. The GPU is a specialized processor built to handle massive
    //  grids of data simultaneously by running data in parallel

    //15. Consider the GPU as a factory floor filled with workers that 
    // are purpose -built to churn out as many products as possible as 
    // quick as possible
    
    const rects1: Rect[] =[]
    const rects2: Rect[] =[]

    view.add(<Rect ref={makeRef(rects1,0)} opacity={0} size={[300,300]} x={-350} y={-600} fill={'teal'}></Rect>)
    view.add(<Rect ref={makeRef(rects1,1)} opacity={0} size={[300,300]} x={350} y={-600} fill={'teal'}></Rect>)
    view.add(<Circle ref={makeRef(circles,1)}opacity={0} position={[-350,-350]} fill={'teal'} size={150}></Circle>)
    
    view.add(<Rect ref={makeRef(rects2,2)} opacity={0} size={[300,300]} x={-350} y={600} fill={'teal'}></Rect>)
    view.add(<Rect ref={makeRef(rects2,3)} opacity={0} size={[300,300]} x={350} y={600} fill={'teal'}></Rect>)
    view.add(<Circle ref={makeRef(circles,2)}opacity={0} position={[-350,350]} fill={'teal'} size={150}></Circle>)
  
    yield* all(
        ...(rects1.map(rect => rect.opacity(1, 1))),
        ...(rects2.map(rect => rect.opacity(1, 1))),
        ...(rects1.map(rect => rect.y(rect.y() + 250, 1))),
        ...(rects2.map(rect => rect.y(rect.y() - 250, 1))),
    );

    yield* all(
        ...(circles.map(circ => circ.opacity(1,0)))
    )

    yield* loopFor(5, function* () {
        yield* all(
            ...(circles.map(circ => circ.x(300, 0.75).to(-300, 0))),
        )
});

// 15. A shader is a code written to run on the GPU

    yield* beginSlide("what is a shader")
// 	Imagine the shader as a manual given to all
//  the workers in the factory at the same time.

// 	The trade-off for the speed is total isolation, 
// each individual 'factory worker' (or pixel) cannot
//  communicate with any other factory worker next to them


    yield* all(
        ...(circles.map(circ => circ.x(-350,0))),
        ...(circles.map(circ => circ.fill(white,1))),
    )

    yield* beginSlide("end")

});