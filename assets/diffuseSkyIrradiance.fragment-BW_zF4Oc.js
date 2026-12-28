import{Lt as e,xr as s}from"./index-51aftGvL.js";import{atmosphereFragmentDeclaration as a}from"./atmosphereFragmentDeclaration-7LLRJK4H.js";import{atmosphereUboDeclaration as r}from"./atmosphereUboDeclaration-B72HI2nG.js";import{atmosphereFunctions as i,n}from"./atmosphereFunctions-BwSNWeI5.js";import{n as o,t}from"./hdrFilteringFunctions-CQyoZC2f.js";import{t as c}from"./pbrBRDFFunctions-CcduxiHt.js";var l=`diffuseSkyIrradiancePixelShader`,u=`precision highp float;
#include<__decl__atmosphereFragment>
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#include<helperFunctions>
#include<atmosphereFunctions>
vec3 integrateForIrradiance(vec3 directionToLight,vec3 rayDirection,vec3 rayOrigin) {vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
false,
1.,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
rayOrigin,
rayDirection.xzy,
directionToLight.xzy,
100000000.,
diffuseSkyIrradianceLutSampleCount,
-1.,
transmittance);return radiance;}
#include<importanceSampling>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
varying vec2 uv;void main() {vec2 unit=uvToUnit(uv,DiffuseSkyIrradianceLutDomainInUVSpace,DiffuseSkyIrradianceLutHalfTexelSize);float cosLightInclination=2.*unit.x-1.;float sinLightInclination=sqrtClamped(1.-cosLightInclination*cosLightInclination);vec3 directionToLight=normalize(vec3(0.,cosLightInclination,sinLightInclination));float radius=max(planetRadiusWithOffset,unit.y*atmosphereThickness+planetRadius);vec3 swappedDirectionToLight=vec3(directionToLight.x,directionToLight.z,directionToLight.y); 
vec3 irradiance=PI*irradiance(
swappedDirectionToLight,
vec2(radius,0.),
1.,
vec3(1.),
vec3(1.));float averageIrradiance=getLuminanceUnclamped(irradiance);vec3 newIrradiance=mix(irradiance,vec3(averageIrradiance),diffuseSkyIrradianceDesaturationFactor);float newIrradianceScale=getLuminanceUnclamped(newIrradiance);float rescaling=averageIrradiance/max(0.000001,newIrradianceScale);irradiance=newIrradiance*rescaling;gl_FragColor=vec4(irradiance,1.);}`;s.ShadersStore[l]||(s.ShadersStore[l]=u);var d=[a,r,e,n,i,o,c,t];for(let e of d)s.IncludesShadersStore[e.name]||(s.IncludesShadersStore[e.name]=e.shader);var f={name:l,shader:u};export{f as diffuseSkyIrradiancePixelShader};