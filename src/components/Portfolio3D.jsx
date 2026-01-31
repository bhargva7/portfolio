import { useState, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiSmartphone, FiMapPin, FiUser, FiArrowUp } from "react-icons/fi";

// 3D Scene Component
function Scene() {
  const { scene, animations } = useGLTF("/scene.glb");
  const { actions } = useAnimations(animations, scene);
  const vehicleRef = useRef();
  const fighter1Ref = useRef();
  const fighter2Ref = useRef();
  
  // Animate elements
  useFrame((state, delta) => {
    if (vehicleRef.current) {
      vehicleRef.current.position.x = Math.sin(state.clock.elapsedTime) * 5;
      vehicleRef.current.position.z = Math.cos(state.clock.elapsedTime) * 5;
    }
    
    if (fighter1Ref.current && fighter2Ref.current) {
      // Simple fighting animation
      fighter1Ref.current.position.x = 2 + Math.sin(state.clock.elapsedTime) * 0.5;
      fighter2Ref.current.position.x = -2 + Math.cos(state.clock.elapsedTime) * 0.5;
      
      fighter1Ref.current.rotation.y = Math.sin(state.clock.elapsedTime);
      fighter2Ref.current.rotation.y = Math.cos(state.clock.elapsedTime);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      
      {/* Vehicle */}
      <primitive 
        ref={vehicleRef} 
        object={scene.getObjectByName("vehicle")} 
        scale={[0.5, 0.5, 0.5]}
        position={[0, 0, 0]}
      />
      
      {/* Fighters */}
      <primitive 
        ref={fighter1Ref} 
        object={scene.getObjectByName("fighter1")} 
        scale={[0.4, 0.4, 0.4]}
        position={[2, 0, 0]}
      />
      <primitive 
        ref={fighter2Ref} 
        object={scene.getObjectByName("fighter2")} 
        scale={[0.4, 0.4, 0.4]}
        position={[-2, 0, 0]}
      />
      
      <OrbitControls enableZoom={false} />
    </>
  );
}

// Main Portfolio Component
function Portfolio3D() {
  const [activeSection, setActiveSection] = useState("home");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading 3D Experience...</p>
      </div>
    );
  }

  return (
    <div className="portfolio-3d">
      {/* 3D Background Canvas */}
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
          <Scene />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="content-overlay">
        <Header />
        
        <main className="main-content">
          <section id="home" className="section">
            <Hero />
          </section>
          
          <section id="about" className="section">
            <About />
          </section>
          
          <section id="skills" className="section">
            <Skills />
          </section>
          
          <section id="experience" className="section">
            <Experience />
          </section>
          
          <section id="projects" className="section">
            <Projects />
          </section>
          
          <section id="education" className="section">
            <Education />
          </section>
          
          <section id="contact" className="section">
            <Contact />
          </section>
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

// Styling
const styles = `
  .portfolio-3d {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
  }
  
  .canvas-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
  
  .content-overlay {
    position: relative;
    z-index: 2;
    pointer-events: none;
  }
  
  .content-overlay > * {
    pointer-events: auto;
  }
  
  .loading-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: #0f172a;
    color: white;
    z-index: 9999;
  }
  
  .spinner {
    width: 50px;
    height: 50px;
    border: 5px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: #6366f1;
    animation: spin 1s ease-in-out infinite;
    margin-bottom: 1rem;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  /* Additional 3D-enhanced styling for your components */
  .section {
    background: rgba(15, 23, 42, 0.8);
    backdrop-filter: blur(10px);
    border-radius: 1rem;
    margin: 2rem;
    padding: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .card {
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

// Add the styles to the document
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

export default Portfolio3D;