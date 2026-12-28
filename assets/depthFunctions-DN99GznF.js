import{xr as e}from"./index-51aftGvL.js";var t=`depthFunctions`,n=`bool isAtOrBeyondFarPlane(float depth) {
#if USE_REVERSE_DEPTHBUFFER
return depth<=0.;
#else
return depth>=1.;
#endif
}
float reconstructDistanceFromCameraPlane(float depth,float cameraNearPlane) {
#if USE_REVERSE_DEPTHBUFFER
return cameraNearPlane/depth;
#else
return cameraNearPlane/(1.-depth);
#endif
}
float sampleDistanceFromCameraPlane(sampler2D depthTexture,vec2 uv,float cameraNearPlane) {float depth=textureLod(depthTexture,uv,0.).r;return isAtOrBeyondFarPlane(depth) ? 0. : reconstructDistanceFromCameraPlane(depth,cameraNearPlane);}
float reconstructDistanceFromCamera(float depth,vec3 cameraRayDirection,vec3 cameraForward,float cameraNearPlane) {float distanceFromCameraPlane=reconstructDistanceFromCameraPlane(depth,cameraNearPlane);return distanceFromCameraPlane/max(0.00001,dot(cameraForward,cameraRayDirection));}
float reconstructDistanceFromCamera(
sampler2D depthTexture,
vec2 uv,
vec3 cameraRayDirection,
vec3 cameraForward,
float cameraNearPlane) {float depth=textureLod(depthTexture,uv,0.).r;return isAtOrBeyondFarPlane(depth) ? 0. : reconstructDistanceFromCamera(depth,cameraRayDirection,cameraForward,cameraNearPlane);}`;e.IncludesShadersStore[t]||(e.IncludesShadersStore[t]=n);var r={name:t,shader:n};export{r as t};