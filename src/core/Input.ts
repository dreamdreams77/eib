// One set of intentions from three kinds of hands: keys and mouse, touch, or tap-to-walk.
export class Input {
  moveX = 0; moveY = 0; lookX = 0; lookY = 0; tap: { x: number; y: number } | null = null; act = false; enabled = true; touch = matchMedia('(pointer: coarse)').matches;
  /** Pointer position for hover, in pixels. */
  hover: { x: number; y: number } | null = null; dragging = false; sensitivity = 1; invert = false;
  private keys = new Set<string>(); private ptr = new Map<number, { x: number; y: number; sx: number; sy: number; t: number; stick: boolean; moved: boolean }>(); private stick = { x: 0, y: 0 };
  constructor(el: HTMLElement, private knob: HTMLElement) {
    addEventListener('keydown', e => { if (e.repeat || (e.target as HTMLElement)?.closest?.('input,textarea,select')) return; this.keys.add(e.code); if (this.enabled && (e.code === 'KeyE' || e.code === 'Enter' || e.code === 'Space') && !(e.target as HTMLElement)?.closest?.('button')) { this.act = true; e.preventDefault(); } });
    addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => { this.keys.clear(); this.ptr.clear(); this.stick.x = this.stick.y = 0; this.showKnob(null); });
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointerdown', e => {
      el.setPointerCapture(e.pointerId); this.touch = e.pointerType === 'touch'; document.body.classList.toggle('touch', this.touch);
      const stick = this.touch && e.clientX < innerWidth * 0.42 && e.clientY > innerHeight * 0.4 && ![...this.ptr.values()].some(p => p.stick);
      this.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), stick, moved: false });
    });
    el.addEventListener('pointermove', e => {
      this.hover = { x: e.clientX, y: e.clientY }; const p = this.ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (Math.hypot(p.x - p.sx, p.y - p.sy) > 9) p.moved = true; if (!this.enabled) return;
      if (p.stick) { if (p.moved) { const vx = p.x - p.sx, vy = p.y - p.sy, l = Math.hypot(vx, vy), k = Math.min(1, l / 52) / (l || 1); this.stick.x = vx * k; this.stick.y = -vy * k; this.showKnob(p); } }
      else if (p.moved) { this.dragging = true; const k = (this.touch ? 0.0052 : 0.0036) * this.sensitivity; this.lookX += dx * k; this.lookY += dy * k * (this.invert ? -1 : 1); }
    });
    const up = (e: PointerEvent) => { const p = this.ptr.get(e.pointerId); if (!p) return; this.ptr.delete(e.pointerId); if (p.stick) { this.stick.x = this.stick.y = 0; this.showKnob(null); } if (e.type === 'pointerup' && !p.moved && performance.now() - p.t < 450) this.tap = { x: e.clientX, y: e.clientY }; if (![...this.ptr.values()].some(q => !q.stick)) this.dragging = false; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  private showKnob(p: { x: number; y: number; sx: number; sy: number } | null) { this.knob.classList.toggle('on', !!p); if (p) { this.knob.style.left = p.sx + 'px'; this.knob.style.top = p.sy + 'px'; (this.knob.firstElementChild as HTMLElement).style.transform = `translate(${this.stick.x * 34}px, ${-this.stick.y * 34}px)`; } }
  sample(dt: number) {
    const k = this.keys, on = (...c: string[]) => (c.some(x => k.has(x)) ? 1 : 0); this.moveX = on('KeyD') - on('KeyA') + this.stick.x; this.moveY = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') + this.stick.y;
    const l = Math.hypot(this.moveX, this.moveY); if (l > 1) { this.moveX /= l; this.moveY /= l; } if (this.enabled) this.lookX -= (on('ArrowLeft') - on('ArrowRight')) * dt * -2.1 * -1; if (!this.enabled) this.moveX = this.moveY = 0;
  }
  get running() { return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'); }
  clear() { this.lookX = this.lookY = 0; this.tap = null; this.act = false; }
}
