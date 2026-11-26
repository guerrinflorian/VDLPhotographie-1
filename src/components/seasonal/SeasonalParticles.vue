<template>
  <canvas ref="canvas" class="seasonal-particles" aria-hidden="true"></canvas>
</template>

<script>
/**
 * Animation légère sur canvas (flocons, confettis, feuilles, pétales, cœurs).
 * - s'arrête quand la zone n'est plus visible ou que l'onglet est caché
 * - désactivée si le visiteur préfère réduire les animations
 * - densité réduite sur mobile
 */
const PALETTES = {
  snow: ['#ffffff', '#f2f6fb', '#e3eaf3'],
  confetti: ['#E9C46A', '#D4AF5A', '#F6F0E3', '#C9A227', '#ffffff'],
  leaves: ['#B8642E', '#D9A14A', '#994F20', '#C97B3A', '#8C3B1E'],
  petals: ['#F7C9D3', '#FBE3E8', '#F4B6C4', '#FFFFFF'],
  hearts: ['#E8899B', '#C25B6E', '#F2B5C0', '#FBEFF1'],
}

export default {
  name: 'SeasonalParticles',
  props: {
    type: { type: String, default: 'snow' },
    density: { type: Number, default: 1 },
    colors: { type: Array, default: null },
  },
  data: () => ({ particles: [], raf: null, visible: true, w: 0, h: 0, dpr: 1 }),
  mounted() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    this.ctx = this.$refs.canvas.getContext('2d')
    this.resize()
    this.onResize = () => this.resize()
    window.addEventListener('resize', this.onResize, { passive: true })
    this.onVisibility = () => this.toggle()
    document.addEventListener('visibilitychange', this.onVisibility)
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.toggle() })
      this.io.observe(this.$refs.canvas)
    }
    this.toggle()
  },
  beforeDestroy() {
    cancelAnimationFrame(this.raf)
    if (this.onResize) window.removeEventListener('resize', this.onResize)
    if (this.onVisibility) document.removeEventListener('visibilitychange', this.onVisibility)
    if (this.io) this.io.disconnect()
  },
  methods: {
    resize() {
      const c = this.$refs.canvas
      if (!c) return
      this.dpr = Math.min(window.devicePixelRatio || 1, 2)
      this.w = c.clientWidth
      this.h = c.clientHeight
      c.width = this.w * this.dpr
      c.height = this.h * this.dpr
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
      const base = this.w < 640 ? 28 : 70
      const count = Math.round(base * this.density * Math.min(1.4, (this.w * this.h) / (1280 * 600) + 0.4))
      this.particles = Array.from({ length: count }, () => this.spawn(true))
    },
    spawn(anywhere) {
      const palette = this.colors || PALETTES[this.type] || PALETTES.snow
      const big = this.type !== 'snow' && this.type !== 'confetti'
      const size = big ? 7 + Math.random() * 7 : this.type === 'confetti' ? 4 + Math.random() * 4 : 1.2 + Math.random() * 2.8
      return {
        x: Math.random() * this.w,
        y: anywhere ? Math.random() * this.h : -20,
        size,
        speed: (this.type === 'snow' ? 0.25 + Math.random() * 0.6 : 0.4 + Math.random() * 0.7) * (size > 3 && this.type === 'snow' ? 1.3 : 1),
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.004 + Math.random() * 0.012,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: this.type === 'snow' ? 0.55 + Math.random() * 0.45 : 0.75 + Math.random() * 0.25,
      }
    },
    toggle() {
      const run = this.visible && !document.hidden && this.ctx
      cancelAnimationFrame(this.raf)
      if (run) {
        this.last = performance.now()
        this.raf = requestAnimationFrame(this.frame)
      }
    },
    frame(now) {
      const dt = Math.min(3, (now - this.last) / 16.67)
      this.last = now
      const ctx = this.ctx
      ctx.clearRect(0, 0, this.w, this.h)
      // halo léger : rend les flocons blancs lisibles sur fond clair
      ctx.shadowColor = this.type === 'snow' ? 'rgba(90, 110, 140, 0.3)' : 'rgba(0, 0, 0, 0.12)'
      ctx.shadowBlur = this.type === 'snow' ? 3 : 2
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i]
        p.drift += p.driftSpeed * dt
        p.rot += p.rotSpeed * dt
        p.y += p.speed * dt
        p.x += Math.sin(p.drift) * (this.type === 'snow' ? 0.35 : 0.8) * dt
        if (p.y > this.h + 20 || p.x < -30 || p.x > this.w + 30) {
          this.particles[i] = this.spawn(false)
          continue
        }
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        this.draw(ctx, p)
      }
      ctx.globalAlpha = 1
      this.raf = requestAnimationFrame(this.frame)
    },
    draw(ctx, p) {
      const s = p.size
      if (this.type === 'snow') {
        ctx.beginPath()
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2)
        ctx.fill()
        return
      }
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.beginPath()
      if (this.type === 'confetti') {
        ctx.scale(1, Math.abs(Math.cos(p.drift * 2)) * 0.8 + 0.2)
        ctx.rect(-s / 2, -s, s, s * 2)
      } else if (this.type === 'hearts') {
        const k = s / 10
        ctx.moveTo(0, 3 * k)
        ctx.bezierCurveTo(-10 * k, -4 * k, -4 * k, -10 * k, 0, -5 * k)
        ctx.bezierCurveTo(4 * k, -10 * k, 10 * k, -4 * k, 0, 3 * k)
      } else if (this.type === 'leaves') {
        ctx.moveTo(0, -s)
        ctx.quadraticCurveTo(s * 0.8, -s * 0.2, 0, s)
        ctx.quadraticCurveTo(-s * 0.8, -s * 0.2, 0, -s)
      } else {
        // pétale
        ctx.ellipse(0, 0, s * 0.45, s * 0.8, 0, 0, Math.PI * 2)
      }
      ctx.fill()
      ctx.restore()
    },
  },
}
</script>

<style scoped>
.seasonal-particles {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
