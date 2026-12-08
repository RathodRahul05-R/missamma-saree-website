"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { inr, type Product } from "@/lib/data";

// R3F 9.8 (latest) still creates a THREE.Clock internally, which three r183+
// flags as deprecated. Drop only that notice; every other three.js message
// is passed through unchanged.
THREE.setConsoleFunction((level, message, ...params) => {
  if (typeof message === "string" && message.startsWith("THREE.Clock:")) return;
  const fn = level === "error" ? console.error : level === "warn" ? console.warn : console.log;
  fn(message, ...params);
});

const W = 512;
const H = 720;

/** Bakes photo + caption into a canvas so the 3D card needs no font loading. */
async function bake(p: Product): Promise<THREE.CanvasTexture> {
  const img = new Image();
  img.src = p.image;
  await img.decode();
  await document.fonts.ready;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const s = Math.max(W / img.width, H / img.height);
  const iw = img.width * s;
  const ih = img.height * s;
  g.drawImage(img, (W - iw) / 2, (H - ih) / 2.6, iw, ih);
  const grad = g.createLinearGradient(0, H * 0.45, 0, H);
  grad.addColorStop(0, "rgba(20,4,8,0)");
  grad.addColorStop(1, "rgba(20,4,8,.92)");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#e7c873";
  g.font = '600 20px "Inter", sans-serif';
  g.fillText(p.weave.toUpperCase(), 34, H - 150);
  if (p.occasion) {
    g.font = '600 17px "Inter", sans-serif';
    g.fillStyle = "#f2c230";
    g.fillText(`✦ FOR ${p.occasion.toUpperCase()}`, 34, H - 182);
  }
  g.fillStyle = "#faf6ef";
  g.font = '500 50px "Cormorant Garamond", serif';
  const words = p.name.split(" ");
  const l1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
  const l2 = words.slice(Math.ceil(words.length / 2)).join(" ");
  g.fillText(l1, 32, H - 96);
  g.fillText(l2, 32, H - 50);
  g.font = '600 22px "Inter", sans-serif';
  g.fillStyle = "#e7c873";
  const price = inr(p.price);
  g.fillText(price, W - 34 - g.measureText(price).width, H - 150);
  // thin gold keyline
  g.strokeStyle = "rgba(231,200,115,.55)";
  g.lineWidth = 3;
  g.strokeRect(14, 14, W - 28, H - 28);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Ring({ items, onPick }: { items: Product[]; onPick: (p: Product) => void }) {
  const group = useRef<THREE.Group>(null);
  const [tex, setTex] = useState<THREE.CanvasTexture[] | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const drag = useRef({ down: false, x: 0, v: 0, moved: 0 });
  const R = 6.2;
  const n = items.length;
  const step = (Math.PI * 2) / n;

  useEffect(() => {
    let live = true;
    Promise.all(items.map(bake)).then((t) => live && setTex(t));
    return () => {
      live = false;
    };
  }, [items]);

  // bent card geometry: a slice of the cylinder's inner wall
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(R, R, 3.3, 24, 1, true, -step * 0.44, step * 0.88);
    g.scale(-1, 1, 1); // view from inside
    return g;
  }, [step]);

  useFrame((_, dt) => {
    if (!group.current) return;
    const d = drag.current;
    if (!d.down) d.v += (-0.12 - d.v) * Math.min(1, dt * 1.5); // ease back to auto-spin
    group.current.rotation.y += d.v * dt * (hover !== null && !d.down ? 0.15 : 1);
    group.current.children.forEach((m, i) => {
      const target = hover === i ? 1.06 : 1;
      m.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
    });
  });

  // Drag (mouse or touch swipe) and sideways wheel / trackpad scroll spin the ring.
  // Listeners sit on the canvas itself so a drag keeps working over the gaps between cards.
  const gl = useThree((st) => st.gl);
  useEffect(() => {
    const el = gl.domElement;
    const down = (e: PointerEvent) => {
      drag.current = { ...drag.current, down: true, x: e.clientX, moved: 0 };
      el.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.down) return;
      const dx = e.clientX - d.x;
      d.x = e.clientX;
      d.moved += Math.abs(dx);
      if (group.current) group.current.rotation.y += dx * 0.004;
      d.v = dx * 0.25;
    };
    const up = () => (drag.current.down = false);
    const wheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return; // plain vertical wheel keeps scrolling the page
      e.preventDefault();
      e.stopPropagation();
      if (group.current) group.current.rotation.y -= dx * 0.003;
      drag.current.v = -Math.sign(dx) * Math.min(3, Math.abs(dx) * 0.03);
    };
    el.style.touchAction = "pan-y";
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
    };
  }, [gl]);

  if (!tex) return null;
  return (
    <group ref={group}>
      {items.map((p, i) => (
        <mesh
          key={p.id + i}
          geometry={geo}
          rotation={[0, i * step + Math.PI, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover(i);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHover(null);
            document.body.style.cursor = "";
          }}
          onClick={() => drag.current.moved < 6 && onPick(p)}
        >
          <meshBasicMaterial map={tex[i]} side={THREE.FrontSide} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function SignatureRing({ items, onPick }: { items: Product[]; onPick: (p: Product) => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.9, 0.01], fov: 52, near: 0.1, far: 30 }}
      onCreated={({ camera }) => camera.lookAt(0, -0.2, -6)}
      gl={{ antialias: true, alpha: true }}
    >
      <Ring items={items} onPick={onPick} />
    </Canvas>
  );
}
