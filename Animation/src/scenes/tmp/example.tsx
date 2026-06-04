import {makeScene2D, Circle, Rect} from '@motion-canvas/2d';
import {all, createRef, easeInBounce, easeInOutCirc, easeInOutCubic, easeOutBounce, Vector2} from '@motion-canvas/core';
import {map, tween} from '@motion-canvas/core';
import {Line} from '@motion-canvas/2d';


export default makeScene2D(function* (view) {
  const myRect = createRef<Rect>();

  var color1 = "#d7b2f9";
  var color2 = "#8d95e1";
  
  view.add(<Rect width={10000} height={10000} fill={"#171028"}></Rect>)

  const rect = 
    <Rect
      ref={myRect}
      width={160}
      height={160}
      fill={color1}
      radius={[10,10,10,10]}
    />

  const circle =
    <Circle
      width={30}
      height={30}
      fill={color2}
    />

    view.add(rect);
    rect.add(circle)

    yield* all(
      myRect().position.y(-300,0).to(300,1),
      circle.position.y(300,0).to(-300,1)
    )






});
