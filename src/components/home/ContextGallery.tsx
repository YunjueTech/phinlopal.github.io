import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToId } from "@/components/site/Shell";
import { CONTEXT_STORY } from "@/content/site";
import { clamp, ease, contextSequence, contextPose, makeContextLayout, contextContentOrder, contextFinalCards, contextCrestCards, contextTreatment } from "./context-layout";
import { CONTEXT_CARD_SIZE, CONTEXT_CARD_TREATMENTS, paintContextCard, type ContextMoment } from "./context-card";

/** Two people photos anchor the top of the aggregated ribbon; photoCaption is treatment 1. */
const CREST_STORIES = [2, 7];
const PHOTO_TREATMENT = 1;

export function ContextGallery() {
  const section = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = section.current, cv = canvas.current;
    if (!el || !cv) return;
    let disposed = false, raf = 0, cleanup = () => {};
    import("three").then(async (T) => {
      if (disposed) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); }
      catch { setFailed(true); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = T.SRGBColorSpace;
      const scene = new T.Scene(), camera = new T.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 5;
      const css = getComputedStyle(document.documentElement);
      renderer.setClearColor(new T.Color(css.getPropertyValue('--context-plate').trim()), 1);
      // Canvas uses the browser's color parser, including the site's OKLCH tokens.
      const images = CONTEXT_STORY.moments.map((moment) => { const image = new Image(); image.crossOrigin = "anonymous"; image.src = moment.image; return image; });
      try { await Promise.all(images.map((image) => image.decode())); } catch { renderer.dispose(); setFailed(true); return; }
      if (disposed) { renderer.dispose(); return; }
      await document.fonts.ready;
      if (disposed) { renderer.dispose(); return; }
      const textures = CONTEXT_CARD_TREATMENTS.flatMap((style) => CONTEXT_STORY.moments.map((moment, index) => {
        const size = CONTEXT_CARD_SIZE.square;
        const plate = document.createElement("canvas"); plate.width = size.width; plate.height = size.height;
        const ctx = plate.getContext("2d"), image = images[index];
        const color = index % 4 < 2 ? "context-steel" : index % 4 === 2 ? "brand-blue" : "lavender-tint";
        if (ctx && image) paintContextCard(ctx, image, { ...moment, color, shape: "square", style } as ContextMoment, css);
        // Canvas already contains display-space colors; do not decode them again.
        const texture = new T.CanvasTexture(plate);
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        return texture;
      }));
      const geometry = new T.PlaneGeometry(1, 1);
      // Frosted overlap: cards render to a target, a blurred copy is composited behind them.
      const bufferSize = new T.Vector2();
      renderer.getDrawingBufferSize(bufferSize);
      // Keep intermediate passes in display space; encode source textures once.
      const rtA = new T.WebGLRenderTarget(bufferSize.x, bufferSize.y);
      const rtB = new T.WebGLRenderTarget(bufferSize.x / 2, bufferSize.y / 2);
      const rtC = new T.WebGLRenderTarget(bufferSize.x / 2, bufferSize.y / 2);
      const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const quadScene = new T.Scene();
      const quadGeo = new T.PlaneGeometry(2, 2);
      const passVertex = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
      const blurMat = new T.ShaderMaterial({
        uniforms: { uTex: { value: null }, uDir: { value: new T.Vector2(0, 0) } },
        vertexShader: passVertex,
        fragmentShader: `uniform sampler2D uTex; uniform vec2 uDir; varying vec2 vUv;
          void main() {
            // Dense Gaussian samples avoid the separated image copies produced
            // by stretching a five-tap kernel across a large blur radius.
            vec3 c = vec3(0.0);
            float total = 0.0;
            for (int i = -8; i <= 8; i++) {
              float offset = float(i);
              float weight = exp(-0.5 * offset * offset / 9.0);
              c += texture2D(uTex, vUv + uDir * offset).rgb * weight;
              total += weight;
            }
            gl_FragColor = vec4(c / total, 1.0);
          }`,
        depthTest: false, depthWrite: false,
      });
      const copyMat = new T.ShaderMaterial({
        uniforms: { uTex: { value: null } },
        vertexShader: passVertex,
        fragmentShader: `uniform sampler2D uTex; varying vec2 vUv;
          void main() { gl_FragColor = texture2D(uTex, vUv);
          }`,
        depthTest: false, depthWrite: false,
      });
      const quad = new T.Mesh(quadGeo, copyMat); quad.frustumCulled = false; quadScene.add(quad);
      let mobile = el.clientWidth < 900;
      let layout = makeContextLayout(mobile);
      let finalCards = contextFinalCards(layout, el.clientWidth, cv.clientHeight || window.innerHeight);
      let originalStories: number[] = [];
      let crestStories = new Map<number, number>();
      const cards: { mesh: InstanceType<typeof T.Mesh>; material: InstanceType<typeof T.ShaderMaterial>; hover: number; hoverFrom: number; hoverTarget: number; hoverStart: number; rollover: number; rolloverFrom: number }[] = [];
      const build = () => {
        for (const card of cards) { scene.remove(card.mesh); card.material.dispose(); }
        cards.length = 0; layout = makeContextLayout(mobile);
        const contentOrder = contextContentOrder(layout, mobile, CONTEXT_STORY.moments.length);
        originalStories = contentOrder;
        for (const [index, slot] of layout.entries()) {
          const momentIndex = contentOrder[index] ?? 0;
          const material = new T.ShaderMaterial({
            transparent: true, depthWrite: false,
            uniforms: { uTexture: { value: textures[contextTreatment(slot.moment) * CONTEXT_STORY.moments.length + momentIndex] }, uDepth: { value: 1 }, uDimmed: { value: 0 }, uRolloverPr: { value: 0 }, uAspect: { value: 1 }, uRadius: { value: 0.07 }, uBack: { value: new T.Color(css.getPropertyValue('--context-plate').trim()) }, uDim: { value: new T.Color(css.getPropertyValue('--context-dim').trim()) }, uFrost: { value: 0 }, uBlur: { value: null }, uRes: { value: bufferSize } },
            vertexShader: `varying vec2 vUv; varying float vDepthFactor; uniform float uDepth;
              void main() { vUv = uv; vec4 worldPosition = modelMatrix * vec4(position, 1.0); vDepthFactor = smoothstep(-uDepth, -0.5, worldPosition.z); gl_Position = projectionMatrix * viewMatrix * worldPosition; }`,
            fragmentShader: `uniform sampler2D uTexture; uniform float uOpacity; uniform float uDimmed; uniform float uRolloverPr; uniform float uAspect; uniform float uRadius; uniform vec3 uBack; uniform vec3 uDim; uniform float uFrost; uniform sampler2D uBlur; uniform vec2 uRes; varying vec2 vUv; varying float vDepthFactor;
              void main() {
                // Measure corners in height units, not stretched UVs: circular
                // corner arcs and straight edges for both card aspect ratios.
                vec2 halfSize = vec2(uAspect, 1.0) * 0.5;
                vec2 q = abs((vUv - 0.5) * vec2(uAspect, 1.0)) - (halfSize - vec2(uRadius));
                float distanceToEdge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
                float mask = 1.0 - smoothstep(-0.002, 0.002, distanceToEdge);
                if (mask < 0.01) discard;
                vec4 tex = texture2D(uTexture, vUv);
                vec3 cDimmed = mix(uDim, tex.rgb, 0.5);
                vec3 cBack = mix(uBack, tex.rgb, 0.004);
                vec4 color = tex;
                color.rgb = mix(color.rgb, cDimmed, uDimmed);
                color.rgb = mix(color.rgb, tex.rgb, uRolloverPr);
                if (uFrost > 0.5) {
                  vec3 blur = texture2D(uBlur, gl_FragCoord.xy / uRes).rgb;
                  color.rgb = mix(blur, color.rgb, tex.a);
                }
                color.a = max(tex.a, uFrost) * mask * uOpacity;
                gl_FragColor = color;
              }`,
          });
          material.uniforms['uOpacity'] = { value: 1 };
          const mesh = new T.Mesh(geometry, material); mesh.userData['moment'] = momentIndex; scene.add(mesh); cards.push({ mesh, material, hover: 0, hoverFrom: 0, hoverTarget: 0, hoverStart: 0, rollover: 0, rolloverFrom: 0 });
        }
      };
      build();
      const resize = () => {
        const next = el.clientWidth < 900;
        if (next !== mobile) { mobile = next; build(); }
        const height = cv.clientHeight; renderer.setSize(el.clientWidth, height, false); camera.aspect = el.clientWidth / height; camera.updateProjectionMatrix();
        finalCards = contextFinalCards(layout, el.clientWidth, height);
        const taken = new Set(finalCards.map((item) => item.index));
        crestStories = new Map(contextCrestCards(layout, mobile, CREST_STORIES.length, taken).map((index, k) => [index, CREST_STORIES[k] ?? CREST_STORIES[0] ?? 0]));
        renderer.getDrawingBufferSize(bufferSize);
        rtA.setSize(bufferSize.x, bufferSize.y); rtB.setSize(bufferSize.x / 2, bufferSize.y / 2); rtC.setSize(bufferSize.x / 2, bufferSize.y / 2);
      };
      resize();
      const ro = new ResizeObserver(resize); ro.observe(cv);
      const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const pointer = new T.Vector2(-10, -10), ray = new T.Raycaster();
      let targetX = 0, targetY = 0, vx = 0, vy = 0, active = false, last = performance.now(), hovered = -1, lastScroll = 0, touch = false;
      const onMove = (event: PointerEvent) => {
        const r = cv.getBoundingClientRect(); pointer.set((event.clientX - r.left) / r.width * 2 - 1, -(event.clientY - r.top) / r.height * 2 + 1);
        touch = event.pointerType === "touch";
        if (!touch) { targetX = pointer.x * 0.25; targetY = pointer.y * 0.25; }
      };
      const onLeave = () => { pointer.set(-10, -10); targetX = 0; targetY = 0; };
      const onScroll = () => { lastScroll = performance.now(); };
      const hit = () => { ray.setFromCamera(pointer, camera); return ray.intersectObjects(cards.filter((card) => card.mesh.visible && Number(card.material.uniforms['uOpacity']?.value ?? 0) > .5).map((c) => c.mesh))[0]; };
      const onClick = (event: MouseEvent) => { onMove(event as unknown as PointerEvent); const picked = hit(); if (picked && active) setSelected(Number(picked.object.userData['moment'])); };
      cv.addEventListener("pointermove", onMove); cv.addEventListener("pointerleave", onLeave); cv.addEventListener("click", onClick); window.addEventListener("scroll", onScroll, { passive: true });
      const frame = (now: number) => {
        if (disposed) return;
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        const r = el.getBoundingClientRect(), visible = r.top < window.innerHeight && r.bottom > 0;
        const reduced = reducedQuery.matches;
        const progress = clamp(-r.top / Math.max(1, el.offsetHeight - cv.clientHeight));
        const timeline = contextSequence(reduced ? 1 : progress);
        const framing = ease(((reduced ? 1 : progress) - .50) / .40);
        const scrolling = now - lastScroll < 150;
        active = timeline.settled;
        el.dataset['sceneProgress'] = progress.toFixed(3);
        el.dataset['scattered'] = String(timeline.heading > 0.95);
        if (heading.current) {
          heading.current.style.opacity = String(timeline.heading);
          heading.current.style.transform = `translateY(${(1 - timeline.heading) * 24}px)`;
          const button = heading.current.querySelector('button');
          if (button) { button.style.visibility = timeline.heading > 0.95 ? 'visible' : 'hidden'; button.disabled = !active; }
        }
        if (intro.current) intro.current.style.opacity = String(timeline.intro);
        if (visible) {
          const tx = active && !touch ? targetX * 0.3 : 0, ty = active && !touch ? targetY * 0.3 : 0;
          vx += (-100 * (camera.position.x - tx) - 30 * vx) * dt; vy += (-100 * (camera.position.y - ty) - 30 * vy) * dt;
          if (!reduced) { camera.position.x += vx * dt; camera.position.y += vy * dt; }
          camera.position.z = 5;
          hovered = active && !reduced && !scrolling ? Number(hit()?.object.id ?? -1) : -1;
          cv.style.cursor = hovered >= 0 ? "pointer" : "default";
          cards.forEach((card, j) => {
            const slot = layout[j]; if (!slot) return;
            const pose = contextPose(slot, mobile, timeline.time, 0);
            const final = finalCards.find((item) => item.index === j);
            const opacity = 1 + ((final?.opacity ?? 0) - 1) * framing;
            const opacityUniform = card.material.uniforms['uOpacity'];
            if (opacityUniform) opacityUniform.value = opacity;
            const crest = final ? undefined : crestStories.get(j);
            const story = final ? final.story : crest ?? (originalStories[j] ?? 0);
            const treatment = final ? final.treatment : crest === undefined ? contextTreatment(slot.moment) : PHOTO_TREATMENT;
            const textureUniform = card.material.uniforms['uTexture'];
            if (textureUniform) textureUniform.value = textures[treatment * CONTEXT_STORY.moments.length + story];
            card.mesh.userData['moment'] = story;
            // Fixed paint order for target cards avoids a pop when their depths cross mid-flight.
            card.mesh.userData['order'] = final ? 100 + final.z : pose.z;
            card.mesh.position.set(
              pose.x + ((final?.x ?? pose.x) - pose.x) * framing,
              pose.y + ((final?.y ?? pose.y) - pose.y) * framing,
              pose.z + ((final?.z ?? pose.z) - pose.z) * framing,
            );
            const hoverTarget = card.mesh.id === hovered ? 1 : 0;
            if (hoverTarget !== card.hoverTarget) { card.hoverFrom = card.hover; card.rolloverFrom = card.rollover; card.hoverTarget = hoverTarget; card.hoverStart = now; }
            const hoverEase = 1 - (1 - clamp((now - card.hoverStart) / 500)) ** 2;
            const rollEase = 1 - (1 - clamp((now - card.hoverStart) / 200)) ** 2;
            card.hover = card.hoverFrom + (card.hoverTarget - card.hoverFrom) * hoverEase;
            card.rollover = card.rolloverFrom + (card.hoverTarget - card.rolloverFrom) * rollEase;
            const size = (pose.scale + ((final?.scale ?? pose.scale) - pose.scale) * framing) * (1 + card.hover * 0.1);
            card.mesh.scale.setScalar(size); card.mesh.visible = size > 0.001;
            const dimUniform = card.material.uniforms['uDimmed'], rolloverUniform = card.material.uniforms['uRolloverPr'];
            if (dimUniform) dimUniform.value = 0;
            if (rolloverUniform) rolloverUniform.value = card.rollover;
            card.mesh.renderOrder = card.hoverTarget ? 1 : 0; card.material.depthTest = !card.hoverTarget;
          });
          // Composite back-to-front. Frost samples only the layers BEHIND a card,
          // never a blurred copy of the card itself or a second alpha-blended draw.
          const blurTexture = blurMat.uniforms['uTex'], blurDirection = blurMat.uniforms['uDir'];
          const copyTexture = copyMat.uniforms['uTex'];
          if (!blurTexture || !blurDirection || !copyTexture) return;
          renderer.setRenderTarget(rtA); renderer.clear();
          const autoClear = renderer.autoClear;
          camera.updateMatrixWorld();
          const visibleCards = cards.filter((card) => {
            const projected = card.mesh.position.clone().project(camera);
            const margin = card.mesh.scale.x / (5 - card.mesh.position.z) * 3;
            return Number(card.material.uniforms['uOpacity']?.value ?? 0) > .001 && card.mesh.scale.x > 0.001 && Math.abs(projected.x) < 1 + margin && Math.abs(projected.y) < 1 + margin;
          }).sort((a, b) => Number(a.mesh.userData['order']) - Number(b.mesh.userData['order']) || a.mesh.renderOrder - b.mesh.renderOrder);
          cards.forEach((card) => { card.mesh.visible = false; });
          for (const current of visibleCards) {
            quad.material = blurMat;
            blurTexture.value = rtA.texture;
            (blurDirection.value as InstanceType<typeof T.Vector2>).set(1.5 * renderer.getPixelRatio() / rtB.width, 0);
            renderer.setRenderTarget(rtB); renderer.render(quadScene, quadCam);
            blurTexture.value = rtB.texture;
            (blurDirection.value as InstanceType<typeof T.Vector2>).set(0, 1.5 * renderer.getPixelRatio() / rtC.height);
            renderer.setRenderTarget(rtC); renderer.render(quadScene, quadCam);
              current.mesh.visible = true;
              const frost = current.material.uniforms['uFrost'], blur = current.material.uniforms['uBlur'];
              if (frost && blur) { frost.value = 1; blur.value = rtC.texture; }
            renderer.setRenderTarget(rtA); renderer.autoClear = false; renderer.clearDepth();
            renderer.render(scene, camera);
            current.mesh.visible = false;
            renderer.autoClear = autoClear;
          }
          cards.forEach((card) => { card.mesh.visible = card.mesh.scale.x > 0.001 && Number(card.material.uniforms['uOpacity']?.value ?? 0) > .001; });
          renderer.setRenderTarget(null);
          quad.material = copyMat; copyTexture.value = rtA.texture;
          renderer.render(quadScene, quadCam);
          el.dataset['sceneReady'] = "true";
        }
        raf = requestAnimationFrame(frame);
      };
      cleanup = () => { ro.disconnect(); cv.removeEventListener("pointermove", onMove); cv.removeEventListener("pointerleave", onLeave); cv.removeEventListener("click", onClick); window.removeEventListener("scroll", onScroll); geometry.dispose(); quadGeo.dispose(); blurMat.dispose(); copyMat.dispose(); rtA.dispose(); rtB.dispose(); rtC.dispose(); cards.forEach((c) => c.material.dispose()); textures.forEach((tex) => tex.dispose()); renderer.dispose(); };
      raf = requestAnimationFrame(frame);
    }).catch(() => { if (!disposed) setFailed(true); });
    return () => { disposed = true; cancelAnimationFrame(raf); cleanup(); };
  }, []);
  useEffect(() => {
    // On release the dark stage narrows into a rounded block as it scrolls away.
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tick = () => {
      const track = section.current, stage = stageRef.current;
      if (track && stage) {
        const vh = window.innerHeight;
        const post = Math.max(0, vh - track.getBoundingClientRect().bottom);
        const k = reduce.matches ? 0 : Math.min(1, post / (vh * 0.7));
        const e = 1 - Math.pow(1 - k, 2);
        stage.style.transform = e > 0 ? `scale(${(1 - e * 0.12).toFixed(4)})` : "";
        stage.style.borderRadius = e > 0 ? `0 0 ${Math.round(e * 48)}px ${Math.round(e * 48)}px` : "";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const moment = selected === null ? null : CONTEXT_STORY.moments[selected];
  return (
    <section ref={section} id="life-context" className="context-track" aria-label="Everyday life, overlapping contexts">
      <div ref={stageRef} className="context-stage">
        <canvas ref={canvas} className="context-canvas" aria-label="Work and everyday life moments" />
        <div className="context-topline"><span className="font-hand">{CONTEXT_STORY.label}</span><span className="font-mono">WORK / LIFE / SELF-DISCOVERY</span></div>
        <div ref={intro} className="context-intro" aria-hidden><span>{CONTEXT_STORY.intro[0]}</span><span>{CONTEXT_STORY.intro[1]}</span></div>
        <div ref={heading} className={`context-heading ${failed ? "context-fallback-heading" : ""}`}>
          <p className="font-mono context-eyebrow">{CONTEXT_STORY.eyebrow}</p>
          <h2>{CONTEXT_STORY.headline.map((line) => <span key={line}>{line}</span>)}</h2>
          <p className="context-body">{CONTEXT_STORY.body}</p>
          <Button variant="secondary" className="context-scroll group" onClick={() => scrollToId("experience")}><span className="context-scroll-icon"><ArrowUpRight /></span><span className="context-scroll-label">{CONTEXT_STORY.next}</span></Button>
        </div>
        {failed && <div className="context-fallback"><img src={CONTEXT_STORY.moments[0]?.image} alt="Work, family, rest and personal moments" width={1536} height={1024} loading="lazy" /></div>}
        {moment && <div className="context-detail" role="dialog" aria-label={moment.title} aria-live="polite"><img className="context-detail-photo" src={moment.image} alt={moment.title} /><div><p className="font-mono text-xs">{moment.category}</p><h3>{moment.title}</h3><p>{moment.detail}</p></div><Button variant="ghost" size="icon" aria-label="Close moment" onClick={() => setSelected(null)}><X /></Button></div>}
        <div className="context-bottom"><span>{CONTEXT_STORY.footer}</span><div className="context-moment-links">{CONTEXT_STORY.moments.map((m, i) => <Button key={m.title} variant="ghost" size="icon" aria-label={`Explore ${m.category.toLowerCase()} moment`} title={m.title} onClick={() => setSelected(i)}>{i + 1}</Button>)}</div></div>
      </div>
    </section>
  );
}