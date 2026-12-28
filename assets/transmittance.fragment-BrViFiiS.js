import{Lt as e,xr as t}from"./index-51aftGvL.js";import{atmosphereFragmentDeclaration as a}from"./atmosphereFragmentDeclaration-7LLRJK4H.js";import{atmosphereUboDeclaration as r}from"./atmosphereUboDeclaration-B72HI2nG.js";import{atmosphereFunctions as i,n}from"./atmosphereFunctions-BwSNWeI5.js";var o=`transmittancePixelShader`,s=`#define RENDER_TRANSMITTANCE
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
precision highp float;
#include<__decl__atmosphereFragment>
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec2 uv;void main() {gl_FragColor=renderTransmittance(uv);}`;t.ShadersStore[o]||(t.ShadersStore[o]=s);var c=[a,r,e,n,i];for(let e of c)t.IncludesShadersStore[e.name]||(t.IncludesShadersStore[e.name]=e.shader);var l={name:o,shader:s};export{l as transmittancePixelShader};