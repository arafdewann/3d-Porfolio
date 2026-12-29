import { Box3, DirectionalLight, Group, PMREMGenerator, Vector3 } from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { calm } from "../dom.ts";
import { Stage } from "./stage.ts";

/** Loads a .glb file, centres it and lets people turn it. */
export async function showModel(box: HTMLElement, url: string): Promise<void> {
  const { scene: model } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url);
  const bounds = new Box3().setFromObject(model);
  const size = bounds.getSize(new Vector3());
  model.position.sub(bounds.getCenter(new Vector3()));
  const holder = new Group();
  holder.scale.setScalar(2.6 / Math.max(size.x, size.y, size.z));
  holder.add(model);

  const stage = new Stage(box, () => controls.update(), (aspect) => {
    stage.camera.position.setLength(aspect < 1 ? 6.2 : 5.4);
  });
  stage.camera.position.set(3.4, 1.9, -2.6);
  const controls = new OrbitControls(stage.camera, stage.renderer.domElement);
  controls.enableDamping = true;
  controls.enableZoom = false; // the wheel should scroll the page
  controls.enablePan = false;
  controls.maxPolarAngle = Math.PI * 0.52;
  controls.autoRotate = !calm.matches;
  controls.autoRotateSpeed = 1.1;
  stage.renderer.domElement.style.touchAction = "pan-y"; // up and down still scrolls on phones

  const sun = new DirectionalLight("#fff1e6", 2);
  sun.position.set(3, 5, 4);
  stage.scene.add(holder, sun);
  const light = new PMREMGenerator(stage.renderer);
  stage.scene.environment = light.fromScene(new RoomEnvironment(), 0.04).texture;
  light.dispose();
  stage.start();
}
