import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Trash2, Droplets, Leaf, ArrowRight, ChevronDown, Building2, Globe, Sun } from 'lucide-react';
import * as THREE from 'three';
import { toast } from 'react-toastify';

const sdgCards = [
  {
    number: '11',
    title: 'Sustainable Cities',
    description: 'Make cities inclusive, safe, resilient and sustainable for all students and staff.',
    icon: Building2,
    color: 'from-orange-500/20 to-orange-600/5',
    border: 'border-orange-500/20',
    iconColor: 'text-orange-400',
    bg: 'bg-orange-500/20',
  },
  {
    number: '12',
    title: 'Responsible Consumption',
    description: 'Ensure sustainable consumption and production patterns across campus facilities.',
    icon: Globe,
    color: 'from-yellow-500/20 to-yellow-600/5',
    border: 'border-yellow-500/20',
    iconColor: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
  },
  {
    number: '13',
    title: 'Climate Action',
    description: 'Take urgent action to combat climate change through data-driven campus management.',
    icon: Sun,
    color: 'from-green-500/20 to-green-600/5',
    border: 'border-green-500/20',
    iconColor: 'text-green-400',
    bg: 'bg-green-500/20',
  },
];

const features = [
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'AI detects and categorizes water waste complaints instantly.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/20',
  },
  {
    icon: Zap,
    title: 'Energy Efficiency',
    description: 'Track and resolve energy wastage issues with smart insights.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
  },
  {
    icon: Trash2,
    title: 'Waste Management',
    description: 'Monitor waste-related complaints and measure improvement.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/20',
  },
  {
    icon: Leaf,
    title: 'Green Analytics',
    description: 'Beautiful dashboards quantifying your campus\'s environmental impact.',
    color: 'text-green-400',
    bg: 'bg-green-500/20',
  },
];

// Simplex 2D noise implementation for shader
const simplexNoiseShader = `
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec4(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw), 0.0), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;

const MycelialBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      ${simplexNoiseShader}

      void main() {
          vec2 uv = v_texCoord;
          vec2 mouse = u_mouse / u_resolution;
          
          // Organic mycelial flow
          float n1 = snoise(uv * 3.0 + u_time * 0.08);
          float n2 = snoise(uv * 6.0 - u_time * 0.04 + n1);
          
          // Filament pulse
          float filaments = smoothstep(0.4, 0.5, n2) * smoothstep(0.6, 0.5, n2);
          filaments *= (0.4 + 0.6 * sin(u_time * 1.5 + uv.x * 8.0));
          
          // Theme color system: Deep forest base mixed with green-cyan accents
          vec3 baseColor = vec3(0.008, 0.024, 0.016); // Deep forest green
          vec3 pulseColor = vec3(0.133, 0.772, 0.368); // Glowing green (#22c55e)
          vec3 secondaryAccent = vec3(0.0, 0.588, 0.823); // Dynamic cyan/blue (#0ea5e9)
          
          // Dynamic color mix shifting over time
          vec3 mixColor = mix(pulseColor, secondaryAccent, 0.35 + 0.35 * sin(u_time * 0.4));
          
          // Mouse proximity glow
          float dist = distance(uv, mouse);
          float mouseGlow = smoothstep(0.35, 0.0, dist) * 0.5;
          
          vec3 finalColor = mix(baseColor, mixColor, filaments * 0.25);
          finalColor += mixColor * mouseGlow * filaments;
          
          // Micro-particles
          float dust = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
          if (dust > 0.993) finalColor += vec3(0.08, 0.18, 0.1);
          
          gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const createShader = (type, src) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, createShader(gl.VERTEX_SHADER, vs));
    gl.attachShader(program, createShader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(program);
    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const posAttr = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height;
      mouseX = nx * width;
      mouseY = ny * height;
    };

    const handleResize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let animationFrameId;
    const render = (time) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, time * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full opacity-70 pointer-events-none z-0" />;
};

const ThreeNerveCore = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Outer wireframe core - emerald green
    const geometry = new THREE.IcosahedronGeometry(1.4, 4);
    const material = new THREE.MeshPhongMaterial({
      color: 0x10b981, // Emerald green
      emissive: 0x042f2e,
      shininess: 90,
      transparent: true,
      opacity: 0.6,
      wireframe: true,
    });

    const core = new THREE.Mesh(geometry, material);
    scene.add(core);

    // Inner solid core - Glowing cyan/blue
    const innerGeom = new THREE.IcosahedronGeometry(0.85, 2);
    const innerMat = new THREE.MeshPhongMaterial({
      color: 0x0ea5e9, // Glowing sky blue
      emissive: 0x0369a1,
      transparent: true,
      opacity: 0.35,
      wireframe: false,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    scene.add(innerCore);

    // Dynamic colored lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x22c55e, 2.5, 12);
    pointLight.position.set(2, 3, 2);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x0ea5e9, 2.0, 10);
    pointLight2.position.set(-2, -3, 1);
    scene.add(pointLight2);

    // Orbits group
    const nodeGroup = new THREE.Group();
    const nodes = [];

    // Create 4 color satellites: Yellow, Purple, Blue, Green
    const colors = [0xeab308, 0xa855f7, 0x3b82f6, 0x10b981];
    for (let i = 0; i < 4; i++) {
      const nodeGeom = new THREE.SphereGeometry(0.12, 16, 16);
      const nodeMat = new THREE.MeshPhongMaterial({
        color: colors[i],
        emissive: 0x022c22,
        shininess: 100,
      });
      const node = new THREE.Mesh(nodeGeom, nodeMat);

      const angle = (i / 4) * Math.PI * 2;
      node.position.x = Math.cos(angle) * 2.2;
      node.position.y = Math.sin(angle) * 2.2;

      nodeGroup.add(node);
      nodes.push(node);
    }
    scene.add(nodeGroup);

    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Breathing scale effect
      const scale = 1.0 + Math.sin(elapsedTime * 1.2) * 0.08;
      core.scale.set(scale, scale, scale);
      core.rotation.y = elapsedTime * 0.15;
      core.rotation.x = elapsedTime * 0.08;

      innerCore.scale.set(scale * 0.9, scale * 0.9, scale * 0.9);
      innerCore.rotation.y = -elapsedTime * 0.25;

      // Orbit rotation
      nodeGroup.rotation.z = elapsedTime * 0.12;

      // Maintain node positions
      nodes.forEach((node, i) => {
        node.rotation.y = elapsedTime * 1.5;
        node.rotation.z = -nodeGroup.rotation.z;
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      innerGeom.dispose();
      innerMat.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

const Home = () => {
  const navigate = useNavigate();
  const coreContainerRef = useRef(null);
  const heroTitleRef = useRef(null);
  const [zoomingNode, setZoomingNode] = useState(null);
  const [showScrollPrompt, setShowScrollPrompt] = useState(true);

  const handleMouseMove = (e) => {
    const heroTitle = heroTitleRef.current;
    const coreContainer = coreContainerRef.current;
    if (!heroTitle || !coreContainer) return;

    const x = e.clientX;
    const y = e.clientY;

    // Parallax text shift
    const moveX = (x - window.innerWidth / 2) / 35;
    const moveY = (y - window.innerHeight / 2) / 35;
    heroTitle.style.transform = `translate(${moveX}px, ${moveY}px)`;

    // Core box tilting
    const tiltX = (y - window.innerHeight / 2) / 25;
    const tiltY = (x - window.innerWidth / 2) / 25;
    coreContainer.style.transform = `perspective(1000px) rotateX(${-tiltX}deg) rotateY(${tiltY}deg)`;
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    // Hide scroll prompt after 2 seconds
    const timer = setTimeout(() => {
      setShowScrollPrompt(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleZoom = (type, path) => {
    setZoomingNode(type);
    toast.info(`Syncing neural data for: ${type.toUpperCase()}...`);
    
    // Zoom scale trigger
    setTimeout(() => {
      navigate(path);
    }, 1100);
  };

  return (
    <div className="relative min-h-screen bg-[#07110B] text-[#e2f4e8]">
      {/* Dynamic Background Shader */}
      <MycelialBackground />

      <AnimatePresence>
        {zoomingNode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 3.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
            className="fixed inset-0 bg-[#07110B] z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="w-48 h-48 rounded-full bg-green-500/20 blur-3xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section 1: Nerve Core Hero (Full Viewport) */}
      <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Parallax Hero Title Watermark (Centered behind Globe) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0 overflow-hidden select-none">
          <h1
            ref={heroTitleRef}
            className="parallax-text font-display-lg text-[60px] sm:text-[100px] md:text-[140px] font-black text-green-500/[0.04] uppercase tracking-widest text-center leading-none transition-transform duration-200 ease-out"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            GREEN CAMPUS<br />AI
          </h1>
        </div>

        {/* Dynamic HUD Data overlay (Left) */}
        <div className="absolute left-10 bottom-10 font-data-mono text-[11px] text-green-400/40 space-y-1.5 pointer-events-none hidden lg:block tracking-widest">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
            <span>SYSTEM_VITALITY: 99.1%</span>
          </div>
          <div>BIOLOGICAL_LATENCY: 18ms</div>
          <div>NERVE_NETWORK: ONLINE</div>
        </div>

        {/* Dynamic HUD Data overlay (Right) */}
        <div className="absolute right-10 bottom-10 font-data-mono text-[11px] text-green-400/40 space-y-1.5 pointer-events-none hidden lg:block tracking-widest text-right">
          <div>CO2_REDUCTION: 4.8 TONNES</div>
          <div>ENERGY_EFFICIENCY: +12.4%</div>
          <div>ECO_SDG_COMPLIANCE: LEVEL_A</div>
        </div>

        {/* Three.js Interactive Core Hub */}
        <div
          ref={coreContainerRef}
          className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] md:w-[500px] md:h-[500px] flex items-center justify-center transition-transform duration-300 ease-out z-20"
        >
          {/* Canvas Component */}
          <div className="absolute inset-0 z-0">
            <ThreeNerveCore />
          </div>

          {/* SVG Filament Connector Lines */}
          <svg viewBox="0 0 600 600" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10">
            {/* Energy line - Glowing Yellow */}
            <path
              className="fill-none stroke-yellow-500/20"
              d="M 300 300 Q 200 100 100 50"
              style={{ strokeWidth: '1.5px', strokeDasharray: '4', strokeDashoffset: '0' }}
            />
            {/* Waste line - Glowing Purple */}
            <path
              className="fill-none stroke-purple-500/20"
              d="M 300 300 Q 400 100 500 50"
              style={{ strokeWidth: '1.5px', strokeDasharray: '4', strokeDashoffset: '0' }}
            />
            {/* Water line - Glowing Blue */}
            <path
              className="fill-none stroke-blue-500/20"
              d="M 300 300 Q 150 500 50 550"
              style={{ strokeWidth: '1.5px', strokeDasharray: '4', strokeDashoffset: '0' }}
            />
            {/* Growth line - Glowing Emerald */}
            <path
              className="fill-none stroke-emerald-500/20"
              d="M 300 300 Q 450 500 550 550"
              style={{ strokeWidth: '1.5px', strokeDasharray: '4', strokeDashoffset: '0' }}
            />
          </svg>

          {/* Satellite Orbit Interaction Buttons (Color Coded Categories) */}
          {/* 1. Energy Node - Yellow */}
          <button
            onClick={() => handleZoom('energy', '/submit?category=energy')}
            className="absolute orbit-item group flex flex-col items-center gap-1.5 p-3 rounded-2xl hover:bg-yellow-500/5 transition-all duration-300 hover:scale-110 z-30"
            style={{ top: '5%', left: '10%' }}
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.4)] group-hover:border-yellow-400 transition-all duration-300">
              <Zap size={22} className="animate-pulse" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-yellow-100/50 group-hover:text-yellow-300 transition-colors uppercase">
              ENERGY
            </span>
          </button>

          {/* 2. Waste Node - Purple */}
          <button
            onClick={() => handleZoom('waste', '/submit?category=waste')}
            className="absolute orbit-item group flex flex-col items-center gap-1.5 p-3 rounded-2xl hover:bg-purple-500/5 transition-all duration-300 hover:scale-110 z-30"
            style={{ top: '5%', right: '10%' }}
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:border-purple-400 transition-all duration-300">
              <Trash2 size={22} className="animate-pulse" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-purple-100/50 group-hover:text-purple-300 transition-colors uppercase">
              WASTE
            </span>
          </button>

          {/* 3. Water Node - Blue */}
          <button
            onClick={() => handleZoom('water', '/submit?category=water')}
            className="absolute orbit-item group flex flex-col items-center gap-1.5 p-3 rounded-2xl hover:bg-blue-500/5 transition-all duration-300 hover:scale-110 z-30"
            style={{ bottom: '5%', left: '3.3%' }}
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] group-hover:border-blue-400 transition-all duration-300">
              <Droplets size={22} className="animate-pulse" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-blue-100/50 group-hover:text-blue-300 transition-colors uppercase">
              WATER
            </span>
          </button>

          {/* 4. Growth Node - Emerald */}
          <button
            onClick={() => handleZoom('sustainability', '/insights')}
            className="absolute orbit-item group flex flex-col items-center gap-1.5 p-3 rounded-2xl hover:bg-emerald-500/5 transition-all duration-300 hover:scale-110 z-30"
            style={{ bottom: '5%', right: '3.3%' }}
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] group-hover:border-emerald-400 transition-all duration-300">
              <Leaf size={22} className="animate-pulse" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-100/50 group-hover:text-emerald-300 transition-colors uppercase">
              GROWTH
            </span>
          </button>
        </div>

        {/* Dynamic Bouncing Scroll Indicator (displays for 2 seconds on mount) */}
        <AnimatePresence>
          {showScrollPrompt && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute bottom-6 flex flex-col items-center gap-1 z-20 pointer-events-none text-green-400/80 font-medium text-xs tracking-wider"
            >
              <span className="animate-pulse">Scroll down to report issue</span>
              <ChevronDown className="animate-bounce" size={16} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Section 2: Informational Panels (Below the Fold) */}
      <div className="relative z-10 bg-[#07110B]/85 backdrop-blur-xl border-t border-green-500/10">
        
        {/* How it Works Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.03) 0%, transparent 70%)', filter: 'blur(30px)' }} />
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-3">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-white">How It Works</h2>
              <p className="text-green-500/70 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
                Submit campus issues easily. Our advanced environmental AI identifies categories and offers insights.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, i) => (
                <div key={i} className="glass-card-hover p-6 text-center group bg-gradient-to-b from-green-500/[0.04] to-transparent border border-green-500/10 rounded-[2rem]">
                  <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    <feature.icon size={24} className={feature.color} />
                  </div>
                  <h3 className="text-green-100 font-bold text-sm mb-2">{feature.title}</h3>
                  <p className="text-green-500/60 text-xs leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supporting the SDGs Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.03) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-3">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-white">Supporting the SDGs</h2>
              <p className="text-green-500/70 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
                GreenCampus AI directly contributes to the United Nations Sustainable Development Goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sdgCards.map((sdg) => (
                <div
                  key={sdg.number}
                  className={`glass-card-hover p-8 bg-gradient-to-br ${sdg.color} border ${sdg.border} rounded-[2rem] flex flex-col justify-between`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl ${sdg.bg} flex items-center justify-center shadow-md`}>
                        <sdg.icon size={24} className={sdg.iconColor} />
                      </div>
                      <div>
                        <p className="text-[10px] text-green-500/70 uppercase tracking-widest font-semibold">SDG Goal</p>
                        <p className={`text-2xl font-black ${sdg.iconColor}`}>{sdg.number}</p>
                      </div>
                    </div>
                    <h3 className="text-green-100 font-bold text-base">{sdg.title}</h3>
                    <p className="text-green-400/60 text-xs leading-relaxed">{sdg.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Report Banner */}
        <section className="py-24 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="glass-card p-12 text-center bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-[2.5rem] relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none opacity-50"
                style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)' }} />
              
              <div className="w-16 h-16 rounded-3xl bg-green-500/10 border border-green-500/25 flex items-center justify-center text-green-400 mx-auto mb-6 shadow-lg">
                <Leaf size={32} className="animate-pulse" />
              </div>
              <h2 className="text-3xl font-black font-heading text-green-100 mb-3 leading-tight">
                Make Your Campus Greener
              </h2>
              <p className="text-green-400/70 text-xs md:text-sm mb-10 max-w-md mx-auto leading-relaxed">
                Every report triggers an AI carbon and sustainability impact audit. Join the movement to create a smart campus.
              </p>
              <Link
                to="/submit"
                id="cta-report-btn"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-[#07110B] font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:scale-[1.03]"
              >
                <span>Report an Issue Now</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
