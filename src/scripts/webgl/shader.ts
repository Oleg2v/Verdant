/**
 * Thermal plate fragment shader (GLSL ES 3.00), kept terse because it ships as a string.
 * Uniforms: R = canvas px · U = (time s, mode 0 cold..1 heat, intensity 0..1, pointer strength) · P = pointer uv.
 * Output is premultiplied alpha over the CSS poster: at intensity 0 the canvas is fully transparent,
 * so the first frame is the poster itself.
 *   COLD  hairline six-arm frost crystals that nucleate, grow and melt, over a slow blue mist.
 *   HEAT  rising convection drawn as hairline isotherms over a warm glow, with a few embers.
 */
export const VERT = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID<<1&2,gl_VertexID&2)*2.-1.,0,1);}`;

export const FRAG = `#version 300 es
precision highp float;
uniform vec2 R,P;uniform vec4 U;out vec4 o;
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n(p);p=p*mat2(1.6,1.2,-1.2,1.6)+7.;a*=.5;}return s/.875;}
void main(){
vec2 uv=gl_FragCoord.xy/R,q=uv*2.-1.,d=uv-P;
float T=U.x,k=smoothstep(0.,1.,U.y),b=U.w*exp(-dot(d,d)*16.),px=5./R.y;
vec4 C=vec4(0),H=C;
if(k<1.){
float m=f(q*1.3+vec2(T*.03,T*.017)+f(q*2.1-T*.025)),L=0.,G=0.;
vec2 g=q*2.5,ci=floor(g);
for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
vec2 c=ci+vec2(i,j);float r=h(c),s=h(c+19.);d=g-c-.2-.6*vec2(r,s);
float ph=fract(T*.04+r*9.+s),gr=smoothstep(0.,.6,ph)*(1.+.5*b),fd=gr*(1.-smoothstep(.8,1.,ph)),
ra=(.4+.5*s)*gr,l=length(d),a=mod(atan(d.y,d.x)+r*6.3+.5236,1.0472)-.5236;
vec2 e=vec2(cos(a),abs(sin(a)))*l;
float t=e.x-e.y*.577,w=.085+.05*r,
x=smoothstep(px*1.3,px*.3,e.y)*step(e.x,ra),
y=smoothstep(px*1.3,px*.3,abs(mod(t+w*.5,w)-w*.5)*.866)*step(w*.5,t)*step(e.y,(ra-t)*(.2+.5*h(c+floor(t/w+.5))));
L=max(L,max(x,y*.75)*fd);G+=fd*exp(-l*l*9.);}
float am=.2*smoothstep(.25,.8,m)+.07*min(G,1.)+.2*b,al=L*(.36+.3*b);
C=vec4(.61,.76,.85,1)*am*(1.-al)+vec4(.12,.37,.55,1)*al;}
if(k>0.){
vec2 p=vec2(q.x*1.2,q.y*.8-T*.07);
float w=f(p*1.4+vec2(0,T*.04)),v=n(p*1.5+w*1.6+b*.5)*.7+w*.3,
gl=smoothstep(.3,.8,v)*(1.15-uv.y*.8),x=v*11.,
I=smoothstep(1.3,.3,abs(fract(x)-.5)/fwidth(x))*(.25+.75*gl);
vec2 e=q*8.;float c=floor(e.x);e.y-=T*(.25+.5*h(vec2(c,3)));
vec2 id=vec2(c,floor(e.y));float r=h(id),s=h(id+31.);
d=fract(e)-.5-(vec2(r,s)-.5)*.6;d.x+=sin(T*.9+r*6.3)*.08;
float S=step(.84,h(id+.5))*smoothstep(.07,.01,length(d))*(.55+.45*sin(T*2.3+s*6.3))*(1.-uv.y*.6),
am=.2*gl+.16*b,al=I*(.36+.25*b);
H=vec4(.95,.68,.5,1)*am*(1.-al)+vec4(.73,.24,.08,1)*al;
H=H*(1.-S*.85)+vec4(1,.42,.24,1)*S*.85;}
o=mix(C,H,k)*smoothstep(1.,.3,length(q))*U.z*(1.+(h(gl_FragCoord.xy)-.5)*.05);}`;
