import React from "react";
import Temple from "./Temple";
import { Canvas } from "@react-three/fiber";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <p>sa mere sa plante</p>
    }
    return this.props.children
  }
}

const App = () => {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ErrorBoundary>
        <Canvas 
        shadows
        dpr={[1, 2]} 
        id="canvas-container-temple"
        >
          <ambientLight intensity={1} />
          <directionalLight
            position={[50, 100, 50]}
            intensity={3}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-far={500}
          />
          <Temple />
        </Canvas>
      </ErrorBoundary>
    </div>
    
  );
};

export default App;
