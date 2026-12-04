import type { SceneData } from "../interfaces";

import {
  Scene,
  ArcRotateCamera,
  Vector3,
  MeshBuilder,
  Mesh,
  StandardMaterial,
  HemisphericLight,
  PointLight,
  SpotLight,
  DirectionalLight,
  Color3,
  ShadowGenerator,
  Engine,
  Plane,
} from "@babylonjs/core";

function createBox(scene:Scene) {
  let box = MeshBuilder.CreateBox("box", {size: 1}, scene);
  box.position.y = 4;
  box.position.z = 2.5;
  return box;
}


function createPointLight(scene: Scene) {
  const light = new PointLight("light", new Vector3(-1, 1, 0), scene);
  light.position = new Vector3(5, 20, 10);
  light.intensity = 0.3;
  light.diffuse = new Color3(0.5, 1, 1);
  light.specular = new Color3(0.8, 1, 1);
  return light;
}

function createDirectionalLight(scene: Scene) {
  const light = new DirectionalLight("light", new Vector3(0.2, -1, 0.2), scene);
  light.position = new Vector3(20, 40, 20);
  light.intensity = 0.7;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  return light;
}

function createSpotLight(scene: Scene) {
  const light = new SpotLight(
    "light",
    new Vector3(1, 5, -3),
    new Vector3(0, -1, 0),
    Math.PI / 3,
    20,
    scene
  );
  light.intensity = 0.7;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  return light;
}

function createHemisphericLight(scene: Scene) {
  const light: HemisphericLight = new HemisphericLight(
    "light",
    new Vector3(1, 10, 0),
    scene
  );
  light.intensity = 0.3;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  light.groundColor = new Color3(0, 1, 0);
  return light;
}

function createShadows(light: DirectionalLight, sphere: Mesh, box: Mesh, torus: Mesh, cylinder: Mesh) {
  const shadower = new ShadowGenerator(1024, light);
  const shadowmap: any = shadower.getShadowMap();
  shadowmap.renderList.push(sphere, box, torus, cylinder);


  shadower.setDarkness(0.2);
  shadower.useBlurExponentialShadowMap = true;
  shadower.blurScale = 4;
  shadower.blurBoxOffset = 1;
  shadower.useKernelBlur = true;
  shadower.blurKernel = 64;
  shadower.bias = 0;
  return shadower;
}

function createSphere(scene: Scene) {
  let sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: 2, segments: 32 },
    scene
  );
  sphere.position.y = 1.5;
  return sphere;
}
function createCylinder1(scene: Scene) {
  let cylinder = MeshBuilder.CreateCylinder(
    "cylinder1",
    { diameter: 1, height: 4, tessellation: 32 },
    scene
  );
  cylinder.position.y = 3.5;
  cylinder.position.x = -2.5;
  return cylinder;
}

function createCylinder(scene: Scene) {
  let cylinder = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 1, height: 2, tessellation: 32,},
    scene
  );
  cylinder.position.y = 3.5;
  cylinder.position.x = -2.5;
  return cylinder;
}
function createTorus(scene: Scene) {
  let torus = MeshBuilder.CreateTorus(
    "torus",
    { diameter: 1, thickness: 0.25, tessellation: 32 },
    scene
  );
  torus.position.y = 1.5;
  torus.position.x = 2.5;
  return torus;
}


function createGround(scene: Scene) {
  let ground = MeshBuilder.CreateGround(
    "ground",
    { width: 18, height: 18 },
    scene
  );
  var groundMaterial = new StandardMaterial("groundMaterial", scene);
  groundMaterial.backFaceCulling = false;
  ground.material = groundMaterial;
  ground.receiveShadows = true;
  return ground;
}

function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 10,
    camTarget = new Vector3(0, 0, 0);
  let camera = new ArcRotateCamera(
    "camera1",
    camAlpha,
    camBeta,
    camDist,
    camTarget,
    scene
  );
  camera.attachControl(true);
  return camera;
}

export default function createStartScene(engine: Engine) {
  let scene = new Scene(engine);
  let box = createBox(scene);
  let lightBulb = createPointLight(scene);
  let lightDirectional = createDirectionalLight(scene);
  let lightSpot = createSpotLight(scene);
  let lightHemispheric = createHemisphericLight(scene);
  let sphere = createSphere(scene);
  let cylinder = createCylinder(scene);
  let ground = createGround(scene);
  let camera = createArcRotateCamera(scene);
  let torus = createTorus(scene);
  let shadowGenerator = createShadows(lightDirectional, sphere, box, torus, cylinder);

  let that: SceneData = {
    sceneData: {} as any,
    scene,
    box,
    lightBulb,
    lightSpot,
    lightDirectional,
    lightHemispheric,
    sphere,
    cylinder,
    ground,
    camera,
    shadowGenerator,
    torus,
  };
  that.scene.registerBeforeRender(() => {
  if (that.box) {
    that.box.rotation.x += 0.02;
    that.box.rotation.y += 0.03;
  }
  if (that.cylinder) {
      that.cylinder.rotation.x += 0.02;
      that.cylinder.rotation.y += 0.03;
    }
  if (that.sphere) {
      that.sphere.rotation.x += 0.02;
      that.sphere.rotation.y += 0.03;
    }
  if (that.torus) {
      that.torus.rotation.x += 0.02;
      that.torus.rotation.y += 0.03;
    }

  
});
  return that;
}