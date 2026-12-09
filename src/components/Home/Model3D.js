import React, { useEffect, useRef, useState } from "react";

function enableCursorGaze(viewer) {
  // The GLB is a single static mesh (no skeleton), so the neck turn is done
  // in the vertex shader: vertices above the neck are twisted around the
  // vertical axis, blended smoothly across the neck.
  const sceneKey = Object.getOwnPropertySymbols(viewer).find(
    (key) => key.description === "scene"
  );
  const scene = viewer[sceneKey];
  const mesh = scene?.getObjectByProperty("isMesh", true);
  const material = Array.isArray(mesh?.material) ? mesh.material[0] : mesh?.material;
  if (!scene || !material) return undefined;

  const neckUniforms = {
    uNeckYaw: { value: 0 },
    uNeckPitch: { value: 0 },
  };
  const previousHook = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    previousHook?.call(material, shader, renderer);
    Object.assign(shader.uniforms, neckUniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "void main() {",
        `uniform float uNeckYaw;
uniform float uNeckPitch;
varying vec3 vFacePos;
void main() {
  float neckW = smoothstep(0.50, 0.60, position.y);
  float yc = cos(uNeckYaw * neckW);
  float ys = sin(uNeckYaw * neckW);
  float pc = cos(uNeckPitch * neckW);
  float ps = sin(uNeckPitch * neckW);
  vFacePos = position;`
      )
      .replace(
        "#include <beginnormal_vertex>",
        `#include <beginnormal_vertex>
  objectNormal = vec3(objectNormal.x * yc + objectNormal.z * ys, objectNormal.y, -objectNormal.x * ys + objectNormal.z * yc);
  objectNormal = vec3(objectNormal.x, objectNormal.y * pc - objectNormal.z * ps, objectNormal.y * ps + objectNormal.z * pc);`
      )
      .replace(
        "#include <begin_vertex>",
        `vec3 transformed = vec3(position.x * yc + position.z * ys, position.y, -position.x * ys + position.z * yc);
  float ndy = transformed.y - 0.55;
  transformed = vec3(transformed.x, 0.55 + ndy * pc - transformed.z * ps, ndy * ps + transformed.z * pc);`
      );
  };
  material.customProgramCacheKey = () => "neck-yaw";
  material.needsUpdate = true;

  const yawScale = 0.4;
  const pitchScale = 0.16;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let previousTime = 0;
  let pointer = null;
  let headX = 0;
  let headY = 0;

  const animate = (now) => {
    frame = 0;
    const elapsed = previousTime ? Math.min(now - previousTime, 50) : 16;
    previousTime = now;
    let targetX = 0;
    let targetY = 0;
    const tracking = pointer && !reducedMotion.matches && viewer.modelIsVisible;

    if (tracking) {
      const bounds = viewer.getBoundingClientRect();
      const centerX = bounds.left + bounds.width * 0.5;
      const centerY = bounds.top + bounds.height * 0.3;
      const facing = Math.max(0, Math.cos(viewer.getCameraOrbit().theta));
      targetX = Math.tanh((pointer.x - centerX) / 600) * facing;
      targetY = Math.tanh((centerY - pointer.y) / 600) * facing;
    }

    const ease = 1 - Math.exp(-elapsed / 180);
    headX += (targetX - headX) * ease;
    headY += (targetY - headY) * ease;
    const settling = Math.max(Math.abs(headX), Math.abs(headY)) > 0.002;

    if (tracking || settling) {
      neckUniforms.uNeckYaw.value = headX * yawScale;
      neckUniforms.uNeckPitch.value = -headY * pitchScale;
      frame = requestAnimationFrame(animate);
    } else {
      neckUniforms.uNeckYaw.value = 0;
      neckUniforms.uNeckPitch.value = 0;
      headX = headY = 0;
      previousTime = 0;
    }
    scene.queueRender();
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(animate);
  };
  const reset = () => {
    pointer = null;
    schedule();
  };
  const follow = (event) => {
    if (event.pointerType !== "mouse" || event.buttons || reducedMotion.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };

  window.addEventListener("pointermove", follow, { passive: true });
  window.addEventListener("pointerdown", reset);
  window.addEventListener("pointerup", follow);
  window.addEventListener("blur", reset);
  document.documentElement.addEventListener("pointerleave", reset);
  reducedMotion.addEventListener("change", reset);
  viewer.addEventListener("model-visibility", schedule);

  return () => {
    cancelAnimationFrame(frame);
    neckUniforms.uNeckYaw.value = 0;
    neckUniforms.uNeckPitch.value = 0;
    window.removeEventListener("pointermove", follow);
    window.removeEventListener("pointerdown", reset);
    window.removeEventListener("pointerup", follow);
    window.removeEventListener("blur", reset);
    document.documentElement.removeEventListener("pointerleave", reset);
    reducedMotion.removeEventListener("change", reset);
    viewer.removeEventListener("model-visibility", schedule);
  };
}

function Model3D() {
  const viewerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!loaded || !viewerRef.current) return undefined;
    return enableCursorGaze(viewerRef.current);
  }, [loaded]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handleProgress = (event) => {
      const pct = Math.round((event.detail?.totalProgress || 0) * 100);
      setProgress(pct);
    };

    const handleLoad = () => {
      setProgress(100);
      setLoaded(true);

      requestAnimationFrame(() => {
        if (!viewer.availableAnimations?.includes("Natural Idle")) return;
        try {
          viewer.animationName = "Natural Idle";
          viewer.currentTime = 0;
          viewer.play();
        } catch (error) {
          console.warn("Could not start the avatar idle animation.", error);
        }
      });
    };

    const handlePointerDown = () => {
      setIsDragging(true);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    viewer.addEventListener("progress", handleProgress);
    viewer.addEventListener("load", handleLoad);
    viewer.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      viewer.removeEventListener("progress", handleProgress);
      viewer.removeEventListener("load", handleLoad);
      viewer.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  return (
    <div
      className={`model-3d-wrapper ${isDragging ? "is-dragging" : ""} ${
        loaded ? "is-loaded" : ""
      }`}
    >
      <div className="model-3d-glow" aria-hidden="true" />

      {!loaded && (
        <div className="model-3d-loader" role="status" aria-live="polite">
          <div className="model-3d-spinner" />
          <span className="model-3d-loader-text">
            Loading 3D Model{progress > 0 ? ` ${progress}%` : "..."}
          </span>
          <div className="model-3d-progress-track">
            <div
              className="model-3d-progress-fill"
              style={{ width: `${Math.max(progress, 6)}%` }}
            />
          </div>
        </div>
      )}

      <model-viewer
        ref={viewerRef}
        src={`${process.env.PUBLIC_URL}/Darpan-3d.glb?v=head-follow`}
        alt="Interactive 3D model of Darpan"
        camera-controls
        disable-zoom
        autoplay
        interaction-prompt="none"
        shadow-intensity="0.8"
        shadow-softness="1"
        exposure="1"
        environment-image="neutral"
        camera-orbit="0deg 78deg 82%"
        min-camera-orbit="auto 35deg auto"
        max-camera-orbit="auto 115deg auto"
        field-of-view="26deg"
        touch-action="pan-y"
        class="model-3d-viewer"
      >
        <div slot="progress-bar" />
      </model-viewer>
    </div>
  );
}

export default Model3D;
