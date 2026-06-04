import {makeScene2D, Circle, Rect, Txt} from '@motion-canvas/2d';
import {all, Center, chain, createRef, Vector2, waitFor} from '@motion-canvas/core';


export default makeScene2D(function* (view) {
  const myRect = createRef<Rect>();
  const text = createRef<Txt>();

  var color1 = "#c6f9b2";
  var color2 = "#8de1d3";
  
  view.add(<Rect width={10000} height={10000} fill={"#171028"}/>)
  
  const redRef = createRef<Rect>();
  const red = <Rect
  ref={redRef}
  width={200}
  height={200}
  fill={color2}

  ></Rect>;



  view.add(red);
  red.add(<Txt>Hi</Txt>) 


  view.add(
    
    <>
    
    <Rect
      ref={myRect}
      x={-300}
      width={160}
      height={160}
      fill={color1}
      stroke={"red"}
      clip
    >
        <Txt 
        ref={text}
        fontSize={30} 
        x={-20} 
        y={215}

        fill={"black"}
        > Hello World
        </Txt>,

    </Rect>,


    </>
  );

  
  
  // Moves the rect to the left, then the right while turning it circular
  yield* all(
    
    myRect().position.x(300,1).to(-300,1),
    myRect().rotation(0,1).to(180,1),
    myRect().radius([0,0],1).to([100,100,100,100],1),
  );

  red.removeChildren

//  turns the 'circle' into a tall Rectangle
yield* all
(
    myRect().rotation(0,0),
    myRect().height(300,0.5),
    myRect().width(200,0.5),
    myRect().radius([10,10,10,10],0.5),
)

// yield * waitFor(1)


yield * all
(
    text().position.y(-115,1),
)

});
