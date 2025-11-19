import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export function Synthroad(props) {
  const { nodes, materials } = useGLTF('/models/synthwave__80s_retro_style_foreground.glb')
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Floor_Material001_0.geometry}
        material={materials['Material.001']}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={100}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Wireframe_Material_0.geometry}
        material={materials.Material}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={100}
      />
    </group>
  )
}

useGLTF.preload('/models/synthwave__80s_retro_style_foreground.glb')
