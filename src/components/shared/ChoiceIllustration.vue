<script setup lang="ts">
import { computed } from 'vue'
import {
  Clock,
  Coffee,
  Compass,
  Flame,
  Footprints,
  Gift,
  HeartHandshake,
  Laugh,
  MessageCircle,
  Moon,
  Mountain,
  Music,
  Sparkles,
  Sun,
  Sunset,
  Car,
  Waves,
  Wine,
  Zap,
} from 'lucide-vue-next'
import type { ChoiceIconKey } from '@/types/game'

const props = defineProps<{
  name: ChoiceIconKey
}>()

const ICON_MAP = {
  champagne: Wine,
  coffee: Coffee,
  sea: Waves,
  mountains: Mountain,
  heels: Sparkles,
  sneakers: Footprints,
  honey: HeartHandshake,
  chili: Flame,
  panther: Zap,
  bunny: Compass,
  sunrise: Sun,
  sunset: Sunset,
  bar: Wine,
  rooftop: Moon,
  spark: Sparkles,
  moon: Moon,
  walk: Footprints,
  taxi: Car,
  whisper: MessageCircle,
  laugh: Laugh,
  dance: Music,
  gift: Gift,
} as const

const COLOR_MAP: Record<ChoiceIconKey, string> = {
  champagne: 'text-sims-gold',
  coffee: 'text-sims-amber',
  sea: 'text-sims-cyan',
  mountains: 'text-sims-emerald',
  heels: 'text-sims-amber',
  sneakers: 'text-sims-cyan',
  honey: 'text-sims-gold',
  chili: 'text-sims-amber',
  panther: 'text-sims-cyan',
  bunny: 'text-sims-emerald',
  sunrise: 'text-sims-gold',
  sunset: 'text-sims-amber',
  bar: 'text-sims-cyan',
  rooftop: 'text-sims-emerald',
  spark: 'text-sims-cyan',
  moon: 'text-sims-cyan',
  walk: 'text-sims-emerald',
  taxi: 'text-sims-gold',
  whisper: 'text-sims-amber',
  laugh: 'text-sims-emerald',
  dance: 'text-sims-cyan',
  gift: 'text-sims-amber',
}

const iconComp = computed(() => ICON_MAP[props.name] ?? Clock)
const iconColor = computed(() => COLOR_MAP[props.name] ?? 'text-sims-cyan')
</script>

<template>
  <component :is="iconComp" :class="iconColor" :stroke-width="1.9" />
</template>
