#version 300 es

precision highp float;

#include "@motion-canvas/core/shaders/common.glsl"

uniform float isActive;

void main() {
    outColor = texture(sourceTexture, sourceUV);
    vec4 color = vec4(vec3(0.), 1.);

    color.rgb = vec3(step(length(sourceUV), 0.4));

    outColor.rgb = 1.0 - outColor.rgb;
    if (isActive > 0.0) {
        outColor = color;
    }

    // outColor = color;
    outColor.rg = vec2(screenUV.x, 1. - screenUV.y);
    // outColor.rg = sourceUV;
}


// shader_type canvas_item;

// void fragment()
// {
// 	vec4 color = vec4(vec3(0.),1.);
	
// 	float shifted_uv = length(UV-0.5);
	
// 	color.rgb = vec3(step(shifted_uv,0.1));
// 	color.a = color.r;
	
// 	COLOR = color;
// }