import{xr as e}from"./index-51aftGvL.js";import{atmosphereUboDeclarationWGSL as t}from"./atmosphereUboDeclaration-B7pOeBRY.js";var n=`fullscreenTriangleVertexShader`,r=`#include<atmosphereUboDeclaration>
#if POSITION_VEC2
attribute position: vec2f;
#else
attribute position: vec3f;
#endif
uniform depth: f32;varying vUV: vec2f;
#if COMPUTE_WORLD_RAY
varying positionOnNearPlane: vec3f;
#endif
#if COMPUTE_WORLD_RAY
#if USE_REVERSE_DEPTHBUFFER
const nearPlaneNDC: f32=1.0;
#elif IS_NDC_HALF_ZRANGE
const nearPlaneNDC: f32=0.0;
#else
const nearPlaneNDC: f32=-1.0;
#endif
#endif
@vertex
fn main(input: VertexInputs)->FragmentInputs {vertexOutputs.position=vec4f(input.position.xy,uniforms.depth,1.0);vertexOutputs.vUV=input.position.xy*vec2f(0.5,0.5)+vec2f(0.5,0.5);
#if COMPUTE_WORLD_RAY
vertexOutputs.positionOnNearPlane=(atmosphere.inverseViewProjectionWithoutTranslation*vec4f(input.position.xy,nearPlaneNDC,1.0)).xyz;
#endif
}
`;e.ShadersStoreWGSL[n]||(e.ShadersStoreWGSL[n]=r);var i=[t];for(let t of i)e.IncludesShadersStoreWGSL[t.name]||(e.IncludesShadersStoreWGSL[t.name]=t.shader);var a={name:n,shader:r};export{a as fullscreenTriangleVertexShaderWGSL};