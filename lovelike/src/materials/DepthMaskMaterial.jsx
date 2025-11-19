import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

// shaderMaterial crée une classe. On l’exporte directement.
const DepthMaskMaterial = shaderMaterial(
  {},

  // Vertex shader
  `
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,

  // Fragment shader
  `
    void main() {
      discard;
    }
  `
);

// Pas de extend ici si tu veux éviter le bug lié à ES Modules
export default DepthMaskMaterial;
