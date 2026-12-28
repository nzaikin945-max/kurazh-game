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

const props = defineProps<{ name: ChoiceIconKey }>()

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

const iconComp = computed(() => ICON_MAP[props.name] ?? Clock)
</script>

<template>
  <component :is="iconComp" class="text-sims-green" :stroke-width="1.8" />
</template>
