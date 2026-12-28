import{xr as e}from"./index-51aftGvL.js";import{atmosphereFragmentDeclaration as t}from"./atmosphereFragmentDeclaration-7LLRJK4H.js";import{atmosphereUboDeclaration as n}from"./atmosphereUboDeclaration-B72HI2nG.js";var r=`fullscreenTriangleVertexShader`,i=`precision highp float;
#include<__decl__atmosphereFragment>
#if POSITION_VEC2
attribute vec2 position;
#else
attribute vec3 position;
#endif
uniform float depth;varying vec2 uv;
#if COMPUTE_WORLD_RAY
varying vec3 positionOnNearPlane;
#endif
#if COMPUTE_WORLD_RAY
#if USE_REVERSE_DEPTHBUFFER
const float nearPlaneNDC=1.;
#elif IS_NDC_HALF_ZRANGE
const float nearPlaneNDC=0.;
#else
const float nearPlaneNDC=-1.;
#endif
#endif
void main() {gl_Position=vec4(position.xy,depth,1.);uv=0.5*position.xy+vec2(0.5);
#if COMPUTE_WORLD_RAY
positionOnNearPlane=(inverseViewProjectionWithoutTranslation*vec4(position.xy,nearPlaneNDC,1.)).xyz;
#endif
}`;e.ShadersStore[r]||(e.ShadersStore[r]=i);var a=[t,n];for(let t of a)e.IncludesShadersStore[t.name]||(e.IncludesShadersStore[t.name]=t.shader);var o={name:r,shader:i};export{o as fullscreenTriangleVertexShader};