import React, {Suspense, useEffect, useState}from "react";
import { useLoader } from "@react-three/fiber";
import { Physics, RigidBody } from "@react-three/rapier";
import { Preload, Environment, useProgress } from "@react-three/drei";
import { TextureLoader } from "three";


import { Staticmodels } from "./components/Staticmodels";
import { DynamicModels } from "./components/Dynamicmodels";
import { Tablet } from "./components/Tablet";
import { SmartImage } from "./components/Smartimage";
import { Player } from "./components/Player";
import { LoadingScreen } from "./components/LoadingScreen";

function AssetPreloader({ onComplete }) {
  const { loaded, total } = useProgress();
  
  useEffect(() => {
    if (loaded === total && total > 0) {
      onComplete?.();
    }
  }, [loaded, total, onComplete]);

  return null;
}

// SOLS ET ROOFS

//  Sol Physique (Plane)
const Plane = () => {
  return (
    <RigidBody type="fixed" >
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2000, 2000]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </RigidBody>
  );
};


// Main floor
const Mainfloor = ({ position, size, rotation = [0, 0, 0] }) => {
  const [colorMap, displacementMap, normalMapDX, roughnessMap] = useLoader(TextureLoader, [
   '/textures/rock/Rock029_2K-JPG_Color.jpg',
   '/textures/rock/Rock029_2K-JPG_Displacement.jpg',
   '/textures/rock/Rock029_2K-JPG_NormalDX.jpg',
   '/textures/rock/Rock029_2K-JPG_Roughness.jpg'
 ]);
 return (
   <mesh position={position} >
     <boxGeometry args={[size[0], 0.05, size[1]]} />
     <meshStandardMaterial 
     map={colorMap}
     displacementMap={displacementMap}
     normalMap={normalMapDX}
     roughnessMap={roughnessMap}
     />
   </mesh>
 );
};

//Main roof
const MainRoof = ({ position, size, rotation = [0, 0, 0] }) => {
  const [colorMap, displacementMap, normalMapDX, roughnessMap, aoMap] = useLoader(TextureLoader, [
    '/textures/sand/Bricks084_2K-JPG_Color.jpg',
    '/textures/sand/Bricks084_2K-JPG_Displacement.jpg',
    '/textures/sand/Bricks084_2K-JPG_NormalDX.jpg',
    '/textures/sand/Bricks084_2K-JPG_Roughness.jpg',
    '/textures/sand/Bricks084_2K-JPG_AmbientOcclusion.jpg'
 ]);
 return (
   <mesh position={position}>
     <boxGeometry args={[size[0], 0.05, size[1]]} />
     <meshStandardMaterial 
     map={colorMap}
     displacementMap={displacementMap}
     normalMap={normalMapDX}
     roughnessMap={roughnessMap}
     aoMap={aoMap}
     />
   </mesh>
 );
};
// Sol déco Legacy
const LegacyPlane = ({ position, size }) => {
   const [colorMap, displacementMap, normalMapDX, opacityMap, roughnessMap] = useLoader(TextureLoader, [
    '/textures/marble/Marble002_2K-JPG_Color.jpg',
    '/textures/marble/Marble002_2K-JPG_Displacement.jpg',
    '/textures/marble/Marble002_2K-JPG_NormalDX.jpg',
    '/textures/marble/Marble002_2K-JPG_Opacity.jpg',
    '/textures/marble/Marble002_2K-JPG_Roughness.jpg'
  ]);
  return (
      <mesh position={position} >
        <boxGeometry args={[size[0], 0.05, size[1]]} />
        <meshStandardMaterial 
        map={colorMap}
        displacementMap={displacementMap}
        normalMap={normalMapDX}
        roughnessMap={roughnessMap}
        opacityMap={opacityMap}
        />
      </mesh>
  );
};

// Roof Legacy
const LegacyRoof = ({ position, size }) => {
  const [colorMap, displacementMap, normalMapDX, roughnessMap] = useLoader(TextureLoader, [
   '/textures/onyx/Onyx015_2K-JPG_Color.jpg',
   '/textures/onyx/Onyx015_2K-JPG_Displacement.jpg',
   '/textures/onyx/Onyx015_2K-JPG_NormalDX.jpg',
   '/textures/onyx/Onyx015_2K-JPG_Roughness.jpg'
 ]);
 return (
   <mesh position={position} >
     <boxGeometry args={[size[0], 0.05, size[1]]}  />
     <meshStandardMaterial 
     map={colorMap}
     displacementMap={displacementMap}
     normalMap={normalMapDX}
     roughnessMap={roughnessMap}
     />
   </mesh>
 );
};

//LES MURS

//  Murs (collision statique)
const SandWall = ({ position, size }) => {
  const [colorMap, displacementMap, normalMapDX, roughnessMap, aoMap] = useLoader(TextureLoader, [
    '/textures/sand/Bricks084_2K-JPG_Color.jpg',
    '/textures/sand/Bricks084_2K-JPG_Displacement.jpg',
    '/textures/sand/Bricks084_2K-JPG_NormalDX.jpg',
    '/textures/sand/Bricks084_2K-JPG_Roughness.jpg',
    '/textures/sand/Bricks084_2K-JPG_AmbientOcclusion.jpg'
  ]);
  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial 
         map={colorMap}
         displacementMap={displacementMap}
         normalMap={normalMapDX}
         roughnessMap={roughnessMap}
         aoMap={aoMap}
         displacementScale={0.001}
         />
      </mesh>
    </RigidBody>
  );
};

const LegacyWall = ({ position, size }) => {
  const [colorMap, displacementMap, normalMapDX, roughnessMap] = useLoader(TextureLoader, [
    '/textures/onyx/Onyx015_2K-JPG_Color.jpg',
    '/textures/onyx/Onyx015_2K-JPG_Displacement.jpg',
    '/textures/onyx/Onyx015_2K-JPG_NormalDX.jpg',
    '/textures/onyx/Onyx015_2K-JPG_Roughness.jpg'
  ]);
  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh>
        <boxGeometry args={size} flatShading={true}/>
        <meshStandardMaterial  
         map={colorMap}
         displacementMap={displacementMap}
         normalMap={normalMapDX}
         roughnessMap={roughnessMap}
         displacementScale={0.001}       
        />
      </mesh>
    </RigidBody>
  );
};

const InvisibleWall = ({ position, size }) => {
  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh>
        <boxGeometry args={size} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </RigidBody>
  );
};

const SynthWall = ({ position, size }) => {
  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color="black" metalness={1} roughness={0.3} />
      </mesh>
    </RigidBody>
  );
};

//  Scène principale
const Scene = () => {
  
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
    {isLoading && <LoadingScreen />}
    <Suspense fallback={null}>
    <AssetPreloader onComplete={() => setIsLoading(false)} />
    <Environment files="/textures/hdr/NightSkyHDRI008_4K-HDR.exr" background />
    <Physics {...{ gravity: [0, -9.81, 0] }}  >

      {/* Sol */}
      <Plane />

      {/* Joueur */}
      <Player />

      {/* MAIN */}
      {/*Sol*/}
      <Mainfloor position={[0, -0.85, 0]} size={[60.2, 60]}/>
      <MainRoof  position={[0, 27.8, 0]} size={[60.2, 60]}/>
      {/* Murs pièce principale */}
      
      <SandWall position={[-30, 25, -25]} size={[3, 50, 30]} />{" "}{/* Murs ouest */}
      <SandWall position={[-30, 25, 25]} size={[3, 50, 30]} /> {/* Murs ouest */}
      <SandWall position={[30, 2, -25]} size={[3, 50, 30]} /> {/* Murs est */}
      <SandWall position={[30, 2, 25]} size={[3, 50, 30]} /> {/* Murs est */}
      <SandWall position={[25, 2, -30]} size={[30, 50, 3]} /> {/* Murs nord */}
      <SandWall position={[-25, 25, -30]} size={[30, 50, 3]} /> {/* Murs nord */}
      <SandWall position={[25, 2, 30]} size={[30, 50, 3]} /> {/* Murs sud */}
      <SandWall position={[-25, 25, 30]} size={[30, 50, 3]} /> {/* Murs sud */}

      {/* AUTEL */}
      {/*Mur Autel*/}
      <SandWall position={[0, 2, -90]} size={[50, 50, 2]} /> {/*nord*/}
      <SandWall position={[-25, 2, -60]} size={[2, 50, 60]} /> {/*ouest*/}
      <SandWall position={[25, 2, -60]} size={[2, 50, 60]} /> {/*est*/}

      {/* Props*/}
      <Staticmodels
        modelPath="/models/main/github.glb"
        position={[-16.5, 10, -87]}
        scale={2}
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/main/linkedin.glb"
        position={[16.5, 10, -87]}
        scale={2}
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/main/the_door.glb"
        position={[0, 0, 29]}
        scale={8}
        hasHitbox
        rotation={[0, -Math.PI/1, 0]}
      />
      {/* Videos*/}
      <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[48, 30, 0]}
      position={[0, 12.5, -88.7]}
      />
      <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[0, 30, 60]}
      position={[-23.8, 12.5, -60]}
      />
      <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[0, 30, 60]}
      position={[23.8, 12.5, -60]}
      />
      <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[0, 60, 90]}
      position={[0, 0, -75]}
      rotation={[0, 0, Math.PI/2]}
      isStatic
      />
       <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[20, 30, 0]}
      position={[20, 12.5, -31.51]}
      />
       <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[20, 30, 0]}
      position={[-20, 12.5, -31.51]}
      />
      <Tablet 
      videoUrl='/videos/fond_prez.mp4'
      size={[0, 60, 90]}
      position={[0, 27, -75]}
      rotation={[0, 0, Math.PI/2]}
      />
      <Tablet 
      videoUrl='/videos/reel_fond.mp4'
      size={[17, 17, 0]}
      position={[0, 13, -88.6]}
      />
      <Tablet 
      videoUrl='/videos/black_smoke.mp4'
      size={[16, 30, 0]}
      position={[0, 15, 29.5]}
      />
      <SmartImage 
      imagePath='/images/Try2.jpg'
      scale={[15, 15]}
      position={[0, 13, -88.5]}
      />

      {/* LEGACY HALL */}
      {/* Sol */}
      <LegacyPlane position={[-195, -1, 0]} size={[330, 222]} />
      <LegacyRoof position={[-195, 49, 0]} size={[330, 223]} />
      {/* Main */}
      {/* Murs */}
      <LegacyWall position={[-40, 25, 69]} size={[3, 50, 80]} />
      <LegacyWall position={[-40, 25, -69]} size={[3, 50, 80]} />
      <LegacyWall position={[-80, 25, -110]} size={[80, 50, 3]} />
      <LegacyWall position={[-200, 25, -110]} size={[80, 50, 3]} />
      <LegacyWall position={[-320, 25, -110]} size={[80, 50, 3]} />
      <LegacyWall position={[-80, 25, 110]} size={[80, 50, 3]} />
      <LegacyWall position={[-200, 25, 110]} size={[80, 50, 3]} />
      <LegacyWall position={[-320, 25, 110]} size={[80, 50, 3]} />
      <LegacyWall position={[-360, 25, 69]} size={[3, 50, 80]} />
      <LegacyWall position={[-360, 25, -69]} size={[3, 50, 80]} />

      {/* Props */}

      {/* Columns */}
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-115, 0, 35]}
        scale={0.063}
        clone
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-115, 0, -35]}
        scale={0.063}
        clone
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-165, 0, -35]}
        scale={0.063}
        clone
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-165, 0, 35]}
        scale={0.063}
        clone
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-235, 0, 35]}
        scale={0.063}
        clone
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-235, 0, -35]}
        scale={0.063}
        clone
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-285, 0, 35]}
        scale={0.063}
        clone
        hasHitbox
      />{" "}
      <Staticmodels
        modelPath="/models/crystal_column.glb"
        position={[-285, 0, -35]}
        scale={0.063}
        clone
        hasHitbox
      />
    

      {/* Salle 1 */}
      {/* Sol */}
      <LegacyPlane position={[-140, -1, 150]}size={[120, 80]} />

      {/* Murs */}
      <LegacyWall position={[-200, 25, 150]} size={[3, 50, 80]} />
      <LegacyWall position={[-80, 25, 150]} size={[3, 50, 80]} />
      

      {/*Props*/}
      <Staticmodels 
      modelPath='/models/egypt/egyptian_temple.glb'
      position={[-140, -0.5, 318]}
      scale={8.2}
      hasHitbox
      rotation={[0, -Math.PI/ 1, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/egyptian_column_with_painting.glb'
      position={[-120, 0, 130]}
      scale={17.5}
      hasHitbox
      rotation={[0, Math.PI/ 1.5, 0]}
      clone
      />
      <Staticmodels
      modelPath= '/models/egypt/egyptian_column_with_painting.glb'
      position={[-160, 0, 130]}
      scale={17.5}
      hasHitbox
      rotation={[0, Math.PI/ 5, 0]}
      clone
      />
      <Staticmodels
      modelPath= '/models/egypt/egyptian_tomb.glb'
      position={[-191, 0, 160]}
      scale={0.1}
      hasHitbox
      rotation={[0, Math.PI/ 2, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/pokemon_rse_-_pokemon_center.glb'
      position={[-191.1, 13.9, 160]}
      scale={9}
      hasHitbox
      rotation={[0, Math.PI/ 2, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/pokemon_arcade.glb'
      position={[-185, 0, 125]}
      scale={4}
      hasHitbox
      rotation={[0, Math.PI/ 4, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/statue_of_ramesses_iii.glb'
      position={[-57, 15, 165]}
      scale={3}
      hasHitbox
      rotation={[0, -Math.PI/ 2, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/pokemon_frlg_-_loreleis_arena.glb'
      position={[-94, 16, 164.5]}
      scale={60}
      hasHitbox
      rotation={[0, -Math.PI/ 2, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/gengar-pixel.glb'
      position={[-63, 14.5, 152]}
      scale={35}
      hasHitbox
      rotation={[0, 0, 0]}
      />
      <Staticmodels
      modelPath= '/models/egypt/egyptian_coffin.glb'
      position={[-92, 0, 135]}
      scale={2}
      hasHitbox
      rotation={[0, -Math.PI/ 2, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/egyptian_tech_chest.glb'
      position={[-140, 0, 170]}
      scale={20}
      hasHitbox
      rotation={[0, -Math.PI/ 2, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/html_logo_3d_model.glb'
      position={[-140.5, 8, 170]}
      scale={0.05}
      hasHitbox
      rotation={[0, -Math.PI/ 1, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/css_logo_3d_model.glb'
      position={[-148, 17, 170]}
      scale={0.05}
      hasHitbox
      rotation={[0, -Math.PI/ 1, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/javascript_1.glb'
      position={[-135, 30, 169]}
      scale={0.5}
      hasHitbox
      rotation={[-Math.PI/ 2, -Math.PI/ 2, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/environment_pack_-_egypt_map.glb'
      position={[-140, 7, 268]}
      scale={1}
      hasHitbox
      rotation={[0, -Math.PI/ 1, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/egyptian_pedestal.glb'
      position={[-140, 3.5, 270]}
      scale={0.07}
      hasHitbox
      rotation={[0, -Math.PI/ 1, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/lucario.glb'
      position={[-139, 0.6, 251]}
      scale={7}
      hasHitbox
      rotation={[0, Math.PI/ 4, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/mew_pha.glb'
      position={[-140, 1.8, 382]}
      scale={2}
      hasHitbox
      rotation={[0, -Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/egypt/mewtwo.glb'
      position={[-140, 0.3, 415]}
      scale={100}
      hasHitbox
      rotation={[0, -Math.PI, 0]}
      />


      {/* Dynamic Props */}
      {/* <DynamicModels
      modelPath='/models/egypt/pokemon_basic_pokeball.glb'
      position={[-92, 20, 135]}
      scale={0.2}
      hasHitbox
      mass={1}
      clone
      />
      <DynamicModels
      modelPath='/models/egypt/pokemon_basic_pokeball.glb'
      position={[-92, 20, 140]}
      scale={0.2}
      hasHitbox
      mass={1}
      clone
      />
      <DynamicModels
      modelPath='/models/egypt/pokemon_basic_pokeball.glb'
      position={[-94, 25, 135]}
      scale={0.2}
      hasHitbox
      mass={1}
      clone
      />
      <DynamicModels
      modelPath='/models/egypt/pokemon_basic_pokeball.glb'
      position={[-97, 30, 125]}
      scale={0.2}
      hasHitbox
      mass={1}
      clone
      />
      <DynamicModels
      modelPath='/models/egypt/pokemon_basic_pokeball.glb'
      position={[-90, 30, 138]}
      scale={0.2}
      hasHitbox
      mass={1}
      clone
      />
      <DynamicModels
      modelPath='/models/egypt/pokemon_basic_pokeball.glb'
      position={[-189, 17, 170.7]}
      scale={0.2}
      hasHitbox
      mass={1}
      clone
      rotation={[0, -Math.PI, 0]}
      /> */}

      {/* Video */}
      <Tablet 
      videoUrl='/videos/Poke.mp4'
      size={[46.22, 26, 0]}
      position={[-140, 17, 400]}
      />
      <Tablet 
      videoUrl='/videos/redcode.mp4'
      size={[0, 21.33, 8]}
      position={[-106, 11.5, 263]}
      />
      <Tablet 
      videoUrl='/videos/coding_blur.mp4'
      size={[0, 25, 43]}
      position={[-174, 11.5, 263]}
      />



      {/* Salle 2*/}
      {/* Sol */}
      <LegacyPlane position={[-260, -1, 150]}size={[120, 80]} />
      
      {/* Murs */}
      <LegacyWall position={[-320, 25, 150]} size={[3, 50, 80]} />
      <InvisibleWall position={[-260, 25, 190]} size={[120, 50, 3]} />

      {/* Props */}
      {/* <Staticmodels 
      modelPath='/models/moviz/greek_way.glb'
      position={[-277.5, -4, 258]}
      scale={15}
      hasHitbox
      rotation={[0, -Math.PI/1, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/romangreek_temple.glb'
      position={[-262, 0, 421]}
      scale={8}
      hasHitbox
      rotation={[0, -Math.PI/2, 0]}
      />
       <Staticmodels 
      modelPath='/models/moviz/node_js.glb'
      position={[-260, 40, 258]}
      scale={7}
      hasHitbox
      rotation={[0, -Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/guardians.glb'
      position={[-243, 16, 265]}
      scale={0.07}
      hasHitbox
      rotation={[0, 2, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/griffiths_helmet.glb'
      position={[-227, 17, 290]}
      scale={1}
      hasHitbox
      rotation={[0, 4, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/poseidon_temple_door.glb'
      position={[-317.5, 2, 152]}
      scale={5}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/jack.glb'
      position={[-305, 2, 150]}
      scale={0.1}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/greek_pot.glb'
      position={[-295, 0, 182]}
      scale={0.1}
      hasHitbox
      rotation={[0, 3, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/pot.glb'
      position={[-233, 6, 205]}
      scale={10}
      hasHitbox
      rotation={[0, 3, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/berserk_armor.glb'
      position={[-225, 4, 152]}
      scale={15}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/pedestal.glb'
      position={[-220, 0, 151]}
      scale={0.3}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/movie_rack.glb'
      position={[-260, 0, 165]}
      scale={10}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/grandmas_tv.glb'
      position={[-287, 5, 234]}
      scale={0.05}
      hasHitbox
      rotation={[0, 5.5, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/leda_and_the_swan.glb'
      position={[-210, 5, 120]}
      scale={1}
      hasHitbox
      rotation={[0, -Math.PI/3, 0]}
      />
      <Staticmodels 
      modelPath='/models/moviz/time_tunnel.glb'
      position={[-261, 34, 316.5]}
      scale={10}
      hasHitbox
      rotation={[0, 0, Math.PI/2]}
      /> */}

      {/* Video */}
      <Tablet 
      videoUrl='/videos/moviz.mp4'
      size={[100, 56.25, 0]}
      position={[-260, 70, 388]}
      />

      {/* Salle 3*/}
      {/* Sol */}
      <LegacyPlane position={[-200, -1, -170]}size={[240, 120]} />
        
      {/* Murs */}
      <LegacyWall position={[-80, 25, -170]} size={[3, 50, 120]} />
      <LegacyWall position={[-320, 25, -170]} size={[3, 50, 120]} />      

      {/*Props*/}
      {/* <Staticmodels 
      modelPath='/models/mayan/mayan_temple.glb'
      position={[-195, -388, -700]}
      scale={20}
      hasHitbox
      rotation={[0, -Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/hot_sun.glb'
      position={[-200, 400, -900]}
      scale={80}
      hasHitbox
      rotation={[7, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/aztec_temple.glb'
      position={[-200, 8, -1245]}
      scale={0.1}
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/phoenix_bird.glb'
      position={[-180, 170, -1350]}
      scale={0.4}
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/mayan_relic.glb'
      position={[-260, -2, -280]}
      scale={0.5}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/mayan_relic.glb'
      position={[-140, -2, -280]}
      scale={0.5}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/yaxchilan.glb'
      position={[-100, 23, -75]}
      scale={1.2}
      hasHitbox
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/tribal_pillar.glb'
      position={[-170, 24, -170]}
      scale={1.4}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/tribal_pillar.glb'
      position={[-230, 24, -170]}
      scale={1.4}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/aztec_treasure_trap.glb'
      position={[-200, 10.8, -340]}
      scale={10}
      hasHitbox
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/zaculeu.glb'
      position={[-200, 13, -140]}
      scale={30}
      hasHitbox
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/scifi_terminal.glb'
      position={[-200, 0, -175]}
      scale={3}
      hasHitbox
      clone
      rotation={[0, -Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/miguel_stone.glb'
      position={[-170, 15, -83]}
      scale={2}
      hasHitbox
      clone
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/miguel_stone.glb'
      position={[-230, 15, -83]}
      scale={2}
      hasHitbox
      clone
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/maya_statuemexico.glb'
      position={[-92, 0, -170]}
      scale={4}
      hasHitbox
      rotation={[-Math.PI/2, 0, -Math.PI/2]}
      />
      <Staticmodels 
      modelPath='/models/mayan/aztec_place.glb'
      position={[-500, 0.9, -450]}
      scale={15}
      hasHitbox
      rotation={[0,Math.PI,0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/audras_sun.glb'
      position={[-300, 25, -190]}
      scale={6}
      hasHitbox
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/pac_man_pixels.glb'
      position={[-300, 25, -160]}
      scale={9}
      hasHitbox
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/treadmill_machine.glb'
      position={[-200, 84, -620]}
      scale={10}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/huiti.glb'
      position={[-200, 84, -620]}
      scale={4}
      hasHitbox
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/react_logo_circle.glb'
      position={[-320, 10, -480]}
      scale={7}
      hasHitbox
      rotation={[-Math.PI/3, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/react_logo.glb'
      position={[-80, 11, -485]}
      scale={3}
      hasHitbox
      rotation={[-Math.PI/3, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/mayan/low_poly_mobile_phone.glb'
      position={[-80, -10, -480]}
      scale={50}
      hasHitbox
      rotation={[6, 0, 0]}
      />
       */}
      

      {/* Video */}
      <Tablet 
      videoUrl='/videos/red_wall.mp4'
      size={[0, 50, 120]}
      position={[-318.35, 25, -170]}
      />
      <Tablet 
      videoUrl='/videos/green_wall.mp4'
      size={[0, 50, 120]}
      position={[-81.65, 25, -170]}
      />
      <Tablet 
      videoUrl='/videos/goodmorning.mp4'
      size={[120, 67.5, 0.5]}
      position={[-320, 50, -500]}
      />
      <Tablet 
      videoUrl='/videos/loca.mp4'
      size={[31.16, 67.5, 0.5]}
      position={[-40, 50, -500]}
      />
      <Tablet 
      videoUrl='/videos/snapi.mp4'
      size={[31.16, 67.5, 0.5]}
      position={[-120, 50, -500]}
      />
       

      {/* Salle E-TEN*/}
      <LegacyWall position={[-480, 25, -110]} size={[240, 50, 3]} />
      <LegacyWall position={[-480, 25, 110]} size={[240, 50, 3]} />
      <InvisibleWall position={[-480, 25, 0]} size={[3, 50, 180]}/>

      {/* Props */}
      {/* <Staticmodels 
      modelPath='/models/eten/scifi_platform_end.glb'
      position={[-360, -16, 0]}
      scale={0.2}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platform.glb'
      position={[-449, -8, 0]}
      scale={0.1}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platform.glb'
      position={[-509, -8, 0]}
      scale={0.1}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platform.glb'
      position={[-569, -8, 0]}
      scale={0.1}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_corridor_1.glb'
      position={[-624, 2, 0]}
      scale={22}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platform.glb'
      position={[-1060, -8, 0]}
      scale={0.1}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platform.glb'
      position={[-1120, -8, 0]}
      scale={0.1}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platform.glb'
      position={[-1180, -8, 0]}
      scale={0.1}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/scifi_platforms.glb'
      position={[-1430, -111, -5]}
      scale={0.5}
      hasHitbox
      rotation={[0, Math.PI/4, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/uxrzone_column.glb'
      position={[-408, 25, -22]}
      scale={0.08}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/uxrzone_column.glb'
      position={[-408, 25, 74]}
      scale={0.08}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/uxrzone_column.glb'
      position={[-450, 25, -1.5]}
      scale={0.08}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/uxrzone_column.glb'
      position={[-450, 25, 53]}
      scale={0.08}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/uxrzone_column.glb'
      position={[-570, 25, -1.5]}
      scale={0.08}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/uxrzone_column.glb'
      position={[-570, 25, 53]}
      scale={0.08}
      hasHitbox
      clone
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/running_dude.glb'
      position={[-460, -0, -70]}
      scale={10}
      rotation={[0, Math.PI/5, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/skull_cloud.glb'
      position={[-525, -145, 118]}
      scale={100}
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/skull.glb'
      position={[-480.5, 28, 70]}
      scale={0.12}
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/angel.glb'
      position={[-540, 0, 70]}
      scale={1500}
      rotation={[0, Math.PI, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/ion.glb'
      position={[-708.5, 30, 45]}
      scale={10}
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/a_windy_day.glb'
      position={[-778.5, 31, -45]}
      scale={15}
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/abstract_core.glb'
      position={[-849, 29, 45]}
      scale={0.2}
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/partyjello.glb'
      position={[-918.5, 31, -45]}
      scale={11}
      rotation={[0, 0, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/blackhole.glb'
      position={[-1800, 100, 0]}
      scale={100}
      rotation={[Math.PI/2, 0, -Math.PI/2]}
      />
      <Staticmodels 
      modelPath='/models/eten/toon_strawberry.glb'
      position={[-1600, 8, 80]}
      scale={0.2}
      hasHitbox
      rotation={[0, -Math.PI/4, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/banana_dancing.glb'
      position={[-1550, 8, 100]}
      scale={20}
      hasHitbox
      rotation={[0, -Math.PI/2, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/cartoon_apple.glb'
      position={[-1600, 8, -80]}
      scale={100}
      hasHitbox
      rotation={[0, Math.PI/4, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/radish_character.glb'
      position={[-1550, 8, -120]}
      scale={15}
      hasHitbox
      rotation={[0, Math.PI/4, 0]}
      />
      <Staticmodels 
      modelPath='/models/eten/hololive.glb'
      position={[-1230, 7, 40]}
      scale={0.5}
      hasHitbox
      rotation={[0, Math.PI/2, 0]}
      /> */}

      


      {/* Video */}
      <Tablet 
      videoUrl='/videos/kalei.mp4'
      size={[52, 29.25, 0]}
      position={[-920, 31, 31]}
      />
      <Tablet 
      videoUrl='/videos/multi.mp4'
      size={[52, 29.25, 0]}
      position={[-779, 31, 31]}
      />
      <Tablet 
      videoUrl='/videos/soft_white.mp4'
      size={[52, 29.25, 0]}
      position={[-638, 31, 31]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/whitecode.mp4'
      size={[52, 29.25, 0]}
      position={[-638, 31, -31]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/geometry.mp4'
      size={[52, 29.25, 0]}
      position={[-708.5, 31, -31]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/real_end1.mp4'
      size={[52, 29.25, 0]}
      position={[-990.5, 31, -31]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/real_end2.mp4'
      size={[52, 29.25, 0]}
      position={[-990.5, 31, 31]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/light.mp4'
      size={[52, 29.25, 0]}
      position={[-849.5, 31, -31]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/slide.mp4'
      size={[224, 126, 0]}
      position={[-1440, 100, 220]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/code.mp4'
      size={[224, 126, 0]}
      position={[-1440, 100, -220]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/eten.mp4'
      size={[0, 198, 91.377]}
      position={[-1650, 140, -0]}
      rotation={[0, 0, 0]}
      />
      <Tablet 
      videoUrl='/videos/low_digit_adn.mp4'
      size={[0, 198, 91.377]}
      position={[-1272, 200, -165]}
      rotation={[0, Math.PI/4, 0]}
      />
      <Tablet 
      videoUrl='/videos/low_digit_adn.mp4'
      size={[0, 198, 91.377]}
      position={[-1272, 200, 165]}
      rotation={[0, -Math.PI/4, 0]}
      />

      {/*SYNTROAD*/}
      {/* Murs */}
      <SynthWall position={[59, 2, 29]} size={[56, 50, 3]} />
      <SynthWall position={[59, 2, -29]} size={[56, 50, 3]} />
      <InvisibleWall position={[230, 50, -90]} size={[400, 100, 1]} />
      <InvisibleWall position={[230, 50, 90]} size={[400, 100, 1]} />
      <InvisibleWall position={[430, 50, 0]} size={[1, 100, 180]} />

      {/* Props*/}
      <Staticmodels
        modelPath="/models/synthroad/synthwave__80s_retro_style_foreground.glb"
        position={[630, -1, 0]}
        scale={2}
        rotation={[0, Math.PI / 2, 0]}
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/synthroad/cy1.glb"
        position={[450, 0, 18]}
        scale={3}
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/synthroad/flying_synthwave_bird.glb"
        position={[350, 100, 0]}
        scale={50}
        rotation={[0, Math.PI / 2, 0]}
        hasHitbox
      />
      <Staticmodels
        modelPath="/models/synthroad/eighties_vision.glb"
        position={[288, 50, 0]}
        scale={200}
      />
    </Physics>
    <Preload all />
      </Suspense>
    </>
  );
};

export default Scene;
