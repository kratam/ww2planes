import{Lt as e,xr as t}from"./index-51aftGvL.js";import{atmosphereFragmentDeclaration as a}from"./atmosphereFragmentDeclaration-7LLRJK4H.js";import{atmosphereUboDeclaration as r}from"./atmosphereUboDeclaration-B72HI2nG.js";import{atmosphereFunctions as i,n}from"./atmosphereFunctions-BwSNWeI5.js";var o=`aerialPerspectivePixelShader`,s=`#define RENDER_CAMERA_VOLUME
precision highp float;
#include<__decl__atmosphereFragment>
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec3 positionOnNearPlane;uniform float layerIdx;void main() {gl_FragColor=renderCameraVolume(
positionOnNearPlane,
layerIdx,
transmittanceLut,
multiScatteringLut
);}`;t.ShadersStore[o]||(t.ShadersStore[o]=s);var c=[a,r,e,n,i];for(let e of c)t.IncludesShadersStore[e.name]||(t.IncludesShadersStore[e.name]=e.shader);var l={name:o,shader:s};export{l as aerialPerspectivePixelShader};