
cat << 'EOF' > "$MULTI_DIR/interfaces.ts"
import { Scene, Mesh, Light, Camera } from "@babylonjs/core";
import { AdvancedDynamicTexture, Button } from "@babylonjs/gui";

export interface SceneData {
  sceneData: import("@babylonjs/core").PhysicsAggregate;
  scene: Scene;
  light?: Light;
  ground?: Mesh;
  cylinder?: Mesh;
  sphere?: Mesh;
  box?: Mesh;
  torus?: Mesh;
  tube?: Mesh;
  camera?: Camera;
  [key: string]: any;
}

export interface GuiData {
  scene: Scene;
  advancedTexture?: AdvancedDynamicTexture;
  button1?: Button;
  button2?: Button;
  button3?: Button;
  button4?: Button;
  camera?: Camera;
}

