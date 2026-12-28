import{It as e,xr as t}from"./index-51aftGvL.js";import{atmosphereUboDeclarationWGSL as i}from"./atmosphereUboDeclaration-B7pOeBRY.js";import{atmosphereFunctionsWGSL as r,n}from"./atmosphereFunctions-CJ2cgAoF.js";var a=`transmittancePixelShader`,o=`#define RENDER_TRANSMITTANCE
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
#include<atmosphereUboDeclaration>
#include<helperFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=renderTransmittance(input.vUV);}
`;t.ShadersStoreWGSL[a]||(t.ShadersStoreWGSL[a]=o);var s=[i,e,n,r];for(let e of s)t.IncludesShadersStoreWGSL[e.name]||(t.IncludesShadersStoreWGSL[e.name]=e.shader);var c={name:a,shader:o};export{c as transmittancePixelShaderWGSL};