import {makeProject} from '@motion-canvas/core';

import example from './scenes/example?scene';
import test from './scenes/test?scene';
import rotating_uv_circle from './scenes/rotating_uv_circle?scene';
import final_product from './scenes/final_product?scene';
import how_to_draw_circle from './scenes/how_to_draw_circle?scene';
import rotate_circle from './scenes/rotate_circle?scene';
import coloring_circle from './scenes/coloring_circle?scene';

export default makeProject({
  experimentalFeatures: {
    shaders: true,
  },

  scenes: [final_product, how_to_draw_circle, rotate_circle, coloring_circle]
  
});
