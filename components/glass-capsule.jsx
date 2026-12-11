"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// A single, locally rendered object. No models, textures or tracking requests.
export function GlassCapsule() {
  const mount = useRef(null);
  const paused = useRef(false);
  const updatePlayback = useRef(() => {});
  const [isPaused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let disposed = false,
      renderer,
      scene,
      frame = 0,
      observer,
      resize,
      environment;
    let visible = true;
    let removeListeners = () => {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 767px)");
    const host = mount.current;
    async function create() {
      try {
        const T = await import("three");
        const { RoomEnvironment } =
          await import("three/examples/jsm/environments/RoomEnvironment.js");
        if (disposed || !host) return;
        renderer = new T.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.45;
        renderer.outputColorSpace = T.SRGBColorSpace;
        scene = new T.Scene();
        const room = new RoomEnvironment();
        const pmrem = new T.PMREMGenerator(renderer);
        environment = pmrem.fromScene(room, 0.04);
        scene.environment = environment.texture;
        room.dispose();
        pmrem.dispose();
        const camera = new T.PerspectiveCamera(33, 1, 0.1, 30);
        camera.position.set(0, 0.08, 6.4);
        const capsule = new T.Group();
        scene.add(capsule);
        const points = [
          new T.Vector2(0, 0),
          new T.Vector2(0.58, 0),
          new T.Vector2(0.58, 0.72),
        ];
        for (let i = 1; i <= 24; i++) {
          const angle = ((i / 24) * Math.PI) / 2;
          points.push(
            new T.Vector2(
              0.58 * Math.cos(angle),
              0.72 + 0.58 * Math.sin(angle),
            ),
          );
        }
        const geometry = new T.LatheGeometry(points, 80);
        const top = new T.MeshPhysicalMaterial({
          color: "#72cefa",
          metalness: 0.08,
          roughness: 0.12,
          transmission: 0.94,
          thickness: 0.85,
          ior: 1.46,
          clearcoat: 1,
          attenuationColor: "#2a94db",
          attenuationDistance: 2,
        });
        const bottom = top.clone();
        bottom.color.set("#1a72c0");
        bottom.transmission = 0.84;
        capsule.add(new T.Mesh(geometry, top));
        const lower = new T.Mesh(geometry, bottom);
        lower.rotation.z = Math.PI;
        capsule.add(lower);
        const seam = new T.Mesh(
          new T.TorusGeometry(0.577, 0.012, 12, 80),
          new T.MeshStandardMaterial({
            color: "#91daf9",
            metalness: 0.6,
            roughness: 0.2,
          }),
        );
        seam.rotation.x = Math.PI / 2;
        capsule.add(seam);
        const core = new T.Mesh(
          new T.CapsuleGeometry(0.25, 1.25, 12, 32),
          new T.MeshPhysicalMaterial({
            color: "#e4f9ff",
            roughness: 0.25,
            metalness: 0.15,
            transparent: true,
            opacity: 0.5,
          }),
        );
        capsule.add(core);
        capsule.rotation.set(0.12, 0.35, -0.32);
        host.appendChild(renderer.domElement);
        renderer.domElement.setAttribute("aria-hidden", "true");
        const draw = () => {
          if (!disposed) renderer.render(scene, camera);
        };
        resize = new ResizeObserver(() => {
          const { width, height } = host.getBoundingClientRect();
          if (!width || !height) return;
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          draw();
        });
        resize.observe(host);
        let previous = 0;
        const canAnimate = () =>
          visible &&
          !document.hidden &&
          !paused.current &&
          !reduced.matches &&
          !compact.matches;
        function tick(time) {
          frame = 0;
          if (disposed || !canAnimate()) return;
          const delta = Math.min((time - previous) / 1000, 0.04);
          previous = time;
          capsule.rotation.y += delta * 0.16;
          draw();
          frame = requestAnimationFrame(tick);
        }
        function syncPlayback() {
          cancelAnimationFrame(frame);
          frame = 0;
          if (!disposed && canAnimate()) {
            previous = performance.now();
            frame = requestAnimationFrame(tick);
          }
        }
        updatePlayback.current = syncPlayback;
        observer = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            syncPlayback();
          },
          { rootMargin: "80px" },
        );
        observer.observe(host);
        document.addEventListener("visibilitychange", syncPlayback);
        reduced.addEventListener("change", syncPlayback);
        compact.addEventListener("change", syncPlayback);
        removeListeners = () => {
          document.removeEventListener("visibilitychange", syncPlayback);
          reduced.removeEventListener("change", syncPlayback);
          compact.removeEventListener("change", syncPlayback);
          updatePlayback.current = () => {};
        };
        renderer.domElement.addEventListener("webglcontextlost", () => {
          if (!disposed) setReady(false);
        });
        draw();
        setReady(true);
        syncPlayback();
      } catch {
        if (!disposed) setReady(false);
      }
    }
    create();
    return () => {
      disposed = true;
      removeListeners();
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resize?.disconnect();
      scene?.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      environment?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);
  return (
    <div className={`capsule-visual ${ready ? "capsule-ready" : ""}`}>
      <svg className="capsule-poster" viewBox="0 0 480 580" aria-hidden="true">
        <defs>
          <linearGradient id="capsule-glass" x1="0" x2="1">
            <stop stopColor="#1673bd" />
            <stop offset=".23" stopColor="#b4edff" />
            <stop offset=".48" stopColor="#6ec9ec" stopOpacity=".55" />
            <stop offset=".8" stopColor="#1667b0" />
            <stop offset="1" stopColor="#8ce4ff" />
          </linearGradient>
          <linearGradient id="capsule-lower" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#349acb" stopOpacity=".8" />
            <stop offset=".6" stopColor="#123f89" />
            <stop offset="1" stopColor="#83deff" />
          </linearGradient>
        </defs>
        <g transform="rotate(20 240 290)">
          <rect
            x="155"
            y="85"
            width="170"
            height="410"
            rx="85"
            fill="url(#capsule-glass)"
            stroke="#73bee4"
          />
          <path
            d="M155 290h170v120a85 85 0 0 1-170 0Z"
            fill="url(#capsule-lower)"
          />
          <path
            d="M174 270V175q0-58 40-65"
            fill="none"
            stroke="white"
            strokeOpacity=".85"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M315 310v100q0 48-38 66"
            fill="none"
            stroke="#b8f2ff"
            strokeWidth="4"
          />
          <path d="M156 290h168" stroke="#c8efff" strokeWidth="3" />
          <path
            d="M193 301v104q0 34 25 50"
            fill="none"
            stroke="#58b4e2"
            strokeOpacity=".8"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <div ref={mount} className="capsule-canvas" aria-hidden="true" />
      {ready && (
        <button
          className="capsule-pause icon-button"
          aria-label={
            isPaused ? "Play capsule animation" : "Pause capsule animation"
          }
          onClick={() => {
            paused.current = !paused.current;
            setPaused(paused.current);
            updatePlayback.current();
          }}
        >
          {isPaused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </div>
  );
}
