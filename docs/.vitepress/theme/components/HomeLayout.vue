<script setup lang="ts">
import { useData } from 'vitepress'

const { frontmatter } = useData()
const hero = frontmatter.value.hero as
  | {
      name?: string
      text?: string
      tagline?: string
      actions?: Array<{ theme?: string; text: string; link: string }>
    }
  | undefined
const features = (frontmatter.value.features ?? []) as Array<{
  icon?: string
  title?: string
  details?: string
  link?: string
  linkText?: string
}>
</script>

<template>
  <div class="home-layout">
    <section class="home-hero">
      <div class="hero-grid" aria-hidden="true"></div>

      <div class="hero-inner">
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="kicker-dot" aria-hidden="true"></span>
            PERSONAL TECH BLOG / 2026
          </p>
          <h1 class="hero-name">{{ hero?.name }}</h1>
          <p class="hero-text">{{ hero?.text }}</p>
          <p class="hero-tagline">{{ hero?.tagline }}</p>

          <div class="hero-actions">
            <a
              v-for="action in hero?.actions"
              :key="action.link"
              class="hero-action"
              :class="action.theme"
              :href="action.link"
            >
              <span>{{ action.text }}</span>
              <span class="action-mark" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <figure class="hero-portrait">
          <div class="portrait-frame">
            <img src="/avatar.jpg" alt="我的头像" />
            <span class="portrait-index" aria-hidden="true">01</span>
          </div>
          <figcaption class="portrait-caption">
            <span>PROFILE</span>
            <span>LFYU778</span>
          </figcaption>
        </figure>
      </div>

      <div class="hero-foot" aria-hidden="true">
        <span>01 / HOME</span>
        <span>02 / INDEX</span>
        <span>03 / POSTS</span>
      </div>
    </section>

    <section class="home-index">
      <div class="section-heading">
        <span class="section-number">02</span>
        <span class="section-caption">INDEX</span>
        <span class="section-line" aria-hidden="true"></span>
      </div>

      <div class="feature-grid">
        <a
          v-for="(feature, index) in features"
          :key="feature.title"
          class="feature-card"
          :href="feature.link"
        >
          <div class="feature-top">
            <span class="feature-number">{{
              String(index + 1).padStart(2, '0')
            }}</span>
            <span class="feature-icon" aria-hidden="true">{{ feature.icon }}</span>
          </div>
          <h2 class="feature-title">{{ feature.title }}</h2>
          <p class="feature-details">{{ feature.details }}</p>
          <span class="feature-link">
            <span>{{ feature.linkText }}</span>
            <span class="feature-arrow" aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>

    <div class="vp-doc home-content">
      <Content />
    </div>
  </div>
</template>

<style scoped>
.home-hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--blog-line);
  background: var(--blog-bg);
}

.hero-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.5;
  background-image:
    linear-gradient(var(--blog-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--blog-line) 1px, transparent 1px);
  background-size: 96px 96px;
  mask-image: linear-gradient(to bottom, black 0%, transparent 78%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  max-width: 1184px;
  margin: 0 auto;
  padding: 72px 24px 56px;
}

.hero-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 24px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--blog-accent);
}

.kicker-dot {
  width: 8px;
  height: 8px;
  background: var(--blog-accent);
}

.hero-name {
  margin: 0;
  font-family: var(--vp-font-family-heading);
  font-size: clamp(2.6rem, 7vw, 5.2rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: 0;
  color: var(--blog-ink);
}

.hero-text {
  margin: 20px 0 0;
  font-family: var(--vp-font-family-heading);
  font-size: clamp(1.35rem, 3vw, 2rem);
  font-weight: 600;
  color: var(--blog-accent-ink);
}

.hero-tagline {
  max-width: 620px;
  margin: 18px 0 0;
  font-size: 1rem;
  line-height: 1.9;
  color: var(--blog-muted);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 36px;
}

.hero-action {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  min-height: 46px;
  padding: 0 20px;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--blog-line-strong);
  color: var(--blog-ink);
  background: var(--blog-surface);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}

.hero-action:hover {
  transform: translateY(-2px);
}

.hero-action.brand {
  border-color: var(--blog-accent);
  color: var(--blog-paper);
  background: var(--blog-accent);
}

.hero-action.brand:hover {
  background: var(--blog-accent-ink);
}

.hero-action.alt:hover {
  border-color: var(--blog-accent);
  color: var(--blog-accent-ink);
}

.action-mark {
  font-family: var(--vp-font-family-mono);
  font-size: 1.05rem;
  line-height: 1;
}

.hero-portrait {
  align-self: center;
  justify-self: start;
  margin: 0;
}

.portrait-frame {
  position: relative;
  width: min(280px, 78vw);
  aspect-ratio: 4 / 4.6;
  border: 1px solid var(--blog-line-strong);
  background: var(--blog-surface);
}

.portrait-frame::before {
  position: absolute;
  inset: 14px -14px -14px 14px;
  z-index: -1;
  border: 1px solid var(--blog-line);
  content: '';
}

.portrait-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.82) contrast(1.02);
}

.portrait-index {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 4px 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.7rem;
  color: var(--blog-paper);
  background: var(--blog-ink);
}

.portrait-caption {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  color: var(--blog-faint);
}

.hero-foot {
  position: relative;
  z-index: 1;
  display: flex;
  max-width: 1184px;
  margin: 0 auto;
  padding: 0 24px 22px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  color: var(--blog-faint);
}

.hero-foot span {
  padding-right: 24px;
  margin-right: 24px;
  border-right: 1px solid var(--blog-line);
}

.hero-foot span:last-child {
  border-right: 0;
}

.home-index {
  max-width: 1184px;
  margin: 0 auto;
  padding: 72px 24px 80px;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.section-number {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  color: var(--blog-accent);
}

.section-caption {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--blog-ink);
}

.section-line {
  flex: 1;
  height: 1px;
  background: var(--blog-line);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--blog-line-strong);
  background: var(--blog-line-strong);
}

.feature-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 248px;
  padding: 28px;
  background: var(--blog-surface);
  text-decoration: none;
  transition: background 0.2s ease;
}

.feature-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 0;
  background: var(--blog-accent);
  content: '';
  transition: height 0.24s ease;
}

.feature-card:hover {
  background: var(--blog-bg-alt);
}

.feature-card:hover::after {
  height: 100%;
}

.feature-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.feature-number {
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
  color: var(--blog-faint);
}

.feature-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--blog-line);
  font-size: 1.15rem;
  background: var(--blog-bg);
}

.feature-title {
  margin: 0;
  font-family: var(--vp-font-family-heading);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--blog-ink);
}

.feature-details {
  margin: 12px 0 24px;
  font-size: 0.92rem;
  line-height: 1.75;
  color: var(--blog-muted);
}

.feature-link {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--blog-accent-ink);
}

.feature-arrow {
  transition: transform 0.2s ease;
}

.feature-card:hover .feature-arrow {
  transform: translateX(4px);
}

.home-content {
  max-width: 1184px;
  margin: 0 auto;
  padding: 0 0 96px;
}

@media (min-width: 960px) {
  .hero-inner {
    grid-template-columns: minmax(0, 1.45fr) minmax(280px, 0.55fr);
    align-items: center;
    gap: 72px;
    padding-top: 104px;
    padding-bottom: 72px;
  }

  .hero-portrait {
    justify-self: end;
  }
}

@media (max-width: 640px) {
  .hero-inner {
    padding-top: 56px;
    gap: 36px;
  }

  .hero-foot span {
    padding-right: 14px;
    margin-right: 14px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .feature-card {
    min-height: 220px;
  }
}
</style>
