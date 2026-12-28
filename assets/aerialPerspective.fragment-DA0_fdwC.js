import{It as e,xr as t}from"./index-51aftGvL.js";import{atmosphereUboDeclarationWGSL as i}from"./atmosphereUboDeclaration-B7pOeBRY.js";import{atmosphereFunctionsWGSL as r,n}from"./atmosphereFunctions-CJ2cgAoF.js";var a=`aerialPerspectivePixelShader`,o=`#define RENDER_CAMERA_VOLUME
#include<atmosphereUboDeclaration>
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#include<helperFunctions>
#include<atmosphereFunctions>
varying positionOnNearPlane: vec3f;uniform layerIdx: f32;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=renderCameraVolume(
input.positionOnNearPlane,
uniforms.layerIdx,
transmittanceLut,
multiScatteringLut
);}
`;t.ShadersStoreWGSL[a]||(t.ShadersStoreWGSL[a]=o);var s=[i,e,n,r];for(let e of s)t.IncludesShadersStoreWGSL[e.name]||(t.IncludesShadersStoreWGSL[e.name]=e.shader);var c={name:a,shader:o};export{c as aerialPerspectivePixelShaderWGSL};