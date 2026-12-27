<script setup lang="ts">
import type { ChoiceIconKey } from '@/types/game'

defineProps<{
  name: ChoiceIconKey
}>()
</script>

<template>
  <svg viewBox="0 0 64 64" class="h-11 w-11 shrink-0" fill="none" aria-hidden="true">
    <!-- Champagne -->
    <template v-if="name === 'champagne'">
      <path d="M22 14L27 32C27.5 34.5 25.5 37 22 37C18.5 37 16.5 34.5 17 32L22 14Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M42 14L47 32C47.5 34.5 45.5 37 42 37C38.5 37 36.5 34.5 37 32L42 14Z" fill="#FBCFE8" stroke="#D81B60" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M22 37V50M16 50H28M42 37V50M36 50H48" stroke="#9D7A8A" stroke-width="2" stroke-linecap="round" />
      <circle cx="32" cy="11" r="2.2" fill="#F59E0B" />
      <circle cx="29" cy="17" r="1.5" fill="#EC4899" />
      <circle cx="35" cy="15" r="1.4" fill="#F59E0B" />
    </template>

    <!-- Coffee -->
    <template v-else-if="name === 'coffee'">
      <path d="M16 26H43V39C43 45.627 37.627 51 31 51H28C21.373 51 16 45.627 16 39V26Z" fill="#FFF1E6" stroke="#854D27" stroke-width="2" />
      <path d="M43 29H46C49.314 29 52 31.686 52 35C52 38.314 49.314 41 46 41H43" stroke="#854D27" stroke-width="2" stroke-linecap="round" />
      <path d="M23 19C23 16 25 14 25 12M30 19C30 16 32 14 32 12M37 19C37 16 39 14 39 12" stroke="#D81B60" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.7" />
      <rect x="13" y="51" width="33" height="3.5" rx="1.75" fill="#E9D5C9" />
    </template>

    <!-- Sea -->
    <template v-else-if="name === 'sea'">
      <rect x="10" y="14" width="44" height="36" rx="12" fill="#E0F2FE" />
      <path d="M12 37C17 31 24 31 29 37C34 43 41 43 46 37C49 33.5 51.5 33 54 34V42C54 46.4 50.4 50 46 50H18C13.6 50 10 46.4 10 42V38L12 37Z" fill="#38BDF8" />
      <path d="M14 42C20 38 25 38 31 42C37 46 43 46 50 42" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />
      <circle cx="44" cy="23" r="5" fill="#FDE68A" />
    </template>

    <!-- Mountains -->
    <template v-else-if="name === 'mountains'">
      <rect x="10" y="14" width="44" height="36" rx="12" fill="#EEF2FF" />
      <path d="M12 46L26 24L36 39L43 29L52 46H12Z" fill="#6366F1" fill-opacity="0.82" stroke="#4338CA" stroke-width="1.6" stroke-linejoin="round" />
      <path d="M22.5 29.5L26 24L29.5 29.5L27.5 30.8L26 29.2L24.5 30.8L22.5 29.5Z" fill="#FFFFFF" />
      <circle cx="44" cy="22" r="3.5" fill="#FBCFE8" />
    </template>

    <!-- Heels -->
    <template v-else-if="name === 'heels'">
      <path d="M14 44L17 20C21 20 26 28 33 34C40 40 50 40 52 44C52 46.5 49 48 45 48H33C27 48 24 41 20 38V48H15V44H14Z" fill="#E11D64" stroke="#9F1239" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M17 24C21 25 25 30 29 34" stroke="#FFCBD9" stroke-width="1.8" stroke-linecap="round" />
    </template>

    <!-- Sneakers -->
    <template v-else-if="name === 'sneakers'">
      <path d="M12 40L16 24H25L31 31L46 34C50.5 35 53 38 53 42V45H12V40Z" fill="#FFFFFF" stroke="#475569" stroke-width="2" stroke-linejoin="round" />
      <rect x="11" y="43" width="43" height="5" rx="2.5" fill="#E2E8F0" stroke="#475569" stroke-width="1.6" />
      <path d="M24 29L27 26M29 32L32 29M34 34L36 31" stroke="#D81B60" stroke-width="1.8" stroke-linecap="round" />
    </template>

    <!-- Honey -->
    <template v-else-if="name === 'honey'">
      <rect x="19" y="23" width="26" height="27" rx="10" fill="#FCD34D" stroke="#B45309" stroke-width="2" />
      <rect x="21" y="16" width="22" height="7" rx="3" fill="#FFF8E7" stroke="#B45309" stroke-width="1.8" />
      <path d="M24 29C27 33 37 33 40 29" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" />
      <circle cx="26" cy="39" r="2.2" fill="#FEF3C7" />
    </template>

    <!-- Chili -->
    <template v-else-if="name === 'chili'">
      <path d="M20 46C34 49 48 39 49 23C43 22 39 24 37 28C34 34 27 40 16 42C14 42.5 15 45 20 46Z" fill="#E11D48" stroke="#9F1239" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M44 23C45 18 48 15 51 14" stroke="#16A34A" stroke-width="2.5" stroke-linecap="round" />
      <path d="M39 31C36 35 32 39 27 41" stroke="#FDA4AF" stroke-width="1.6" stroke-linecap="round" />
    </template>

    <!-- Panther -->
    <template v-else-if="name === 'panther'">
      <circle cx="32" cy="34" r="16" fill="#2D1B30" stroke="#1B1018" stroke-width="1.8" />
      <path d="M19 23L16 14L26 19M45 23L48 14L38 19" fill="#2D1B30" stroke="#1B1018" stroke-width="1.6" stroke-linejoin="round" />
      <ellipse cx="26" cy="32" rx="3" ry="2.1" fill="#FDE047" />
      <ellipse cx="38" cy="32" rx="3" ry="2.1" fill="#FDE047" />
      <path d="M29 40L32 38L35 40L32 42L29 40Z" fill="#F472B6" />
    </template>

    <!-- Bunny -->
    <template v-else-if="name === 'bunny'">
      <ellipse cx="24" cy="19" rx="4.5" ry="10" fill="#FFF0F5" stroke="#EC4899" stroke-width="1.8" />
      <ellipse cx="40" cy="19" rx="4.5" ry="10" fill="#FFF0F5" stroke="#EC4899" stroke-width="1.8" />
      <circle cx="32" cy="37" r="14" fill="#FFFFFF" stroke="#F472B6" stroke-width="1.8" />
      <circle cx="27" cy="36" r="2" fill="#1B1018" />
      <circle cx="37" cy="36" r="2" fill="#1B1018" />
      <circle cx="32" cy="40" r="2.2" fill="#EC4899" />
    </template>

    <!-- Sunrise / Sunset -->
    <template v-else-if="name === 'sunrise' || name === 'sunset'">
      <rect x="10" y="14" width="44" height="36" rx="12" :fill="name === 'sunrise' ? '#FEF3C7' : '#FCE7F3'" />
      <path d="M10 38H54V42C54 46.4 50.4 50 46 50H18C13.6 50 10 46.4 10 42V38Z" :fill="name === 'sunrise' ? '#FDBA74' : '#DB2777'" />
      <path d="M21 38A11 11 0 0 1 43 38" :fill="name === 'sunrise' ? '#F59E0B' : '#FB7185'" />
      <path d="M32 19V23M21 24L23.5 26.5M43 24L40.5 26.5" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" />
    </template>

    <!-- Bar / Cocktail -->
    <template v-else-if="name === 'bar'">
      <path d="M16 16H48L32 34L16 16Z" fill="#FCE7F3" stroke="#D81B60" stroke-width="2" stroke-linejoin="round" />
      <path d="M32 34V49M24 49H40" stroke="#9D174D" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="37" cy="22" r="3" fill="#E11D64" />
      <path d="M37 22L44 12" stroke="#16A34A" stroke-width="1.8" stroke-linecap="round" />
    </template>

    <!-- Rooftop -->
    <template v-else-if="name === 'rooftop'">
      <rect x="10" y="14" width="44" height="36" rx="12" fill="#1E1020" />
      <rect x="16" y="31" width="8" height="19" rx="1.5" fill="#4A2B52" />
      <rect x="27" y="24" width="10" height="26" rx="1.5" fill="#6D2856" />
      <rect x="40" y="33" width="8" height="17" rx="1.5" fill="#4A2B52" />
      <circle cx="44" cy="22" r="3.5" fill="#FDE68A" />
      <circle cx="21" cy="21" r="1.4" fill="#FBCFE8" />
    </template>

    <!-- Spark -->
    <template v-else-if="name === 'spark'">
      <path d="M32 10L37.5 26.5L54 32L37.5 37.5L32 54L26.5 37.5L10 32L26.5 26.5L32 10Z" fill="#FCE4EC" stroke="#D81B60" stroke-width="2" stroke-linejoin="round" />
      <circle cx="32" cy="32" r="4" fill="#D81B60" />
    </template>

    <!-- Moon -->
    <template v-else-if="name === 'moon'">
      <path d="M40 16A16 16 0 1 0 48 42A13 13 0 1 1 40 16Z" fill="#FDE68A" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round" />
      <circle cx="45" cy="20" r="2" fill="#EC4899" />
    </template>

    <!-- Walk -->
    <template v-else-if="name === 'walk'">
      <circle cx="24" cy="28" r="10" fill="#FCE7F3" stroke="#D81B60" stroke-width="1.8" />
      <circle cx="40" cy="28" r="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8" />
      <path d="M22 44C26 49 38 49 42 44" stroke="#D81B60" stroke-width="2" stroke-linecap="round" />
    </template>

    <!-- Taxi -->
    <template v-else-if="name === 'taxi'">
      <rect x="12" y="29" width="40" height="15" rx="6" fill="#FCD34D" stroke="#B45309" stroke-width="1.8" />
      <path d="M20 29L24 20H40L44 29" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round" />
      <circle cx="21" cy="45" r="4.5" fill="#1B1018" />
      <circle cx="43" cy="45" r="4.5" fill="#1B1018" />
    </template>

    <!-- Whisper -->
    <template v-else-if="name === 'whisper'">
      <rect x="12" y="16" width="40" height="26" rx="12" fill="#FFF0F5" stroke="#D81B60" stroke-width="2" />
      <path d="M24 42L20 50L31 42" fill="#FFF0F5" stroke="#D81B60" stroke-width="2" stroke-linejoin="round" />
      <circle cx="25" cy="29" r="2.2" fill="#D81B60" />
      <circle cx="32" cy="29" r="2.2" fill="#EC4899" />
      <circle cx="39" cy="29" r="2.2" fill="#F472B6" />
    </template>

    <!-- Laugh -->
    <template v-else-if="name === 'laugh'">
      <circle cx="32" cy="32" r="20" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8" />
      <path d="M21 34C23.5 41 40.5 41 43 34H21Z" fill="#D81B60" />
      <path d="M22 25L26 27L22 29M42 25L38 27L42 29" stroke="#5C3D0E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </template>

    <!-- Dance -->
    <template v-else-if="name === 'dance'">
      <path d="M24 40V20L46 15V35" stroke="#D81B60" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="19" cy="42" r="5.5" fill="#FBCFE8" stroke="#D81B60" stroke-width="2" />
      <circle cx="41" cy="37" r="5.5" fill="#FBCFE8" stroke="#D81B60" stroke-width="2" />
    </template>

    <!-- Gift -->
    <template v-else>
      <rect x="14" y="25" width="36" height="25" rx="6" fill="#FFF0F5" stroke="#D81B60" stroke-width="2" />
      <rect x="11" y="19" width="42" height="8" rx="3" fill="#FCE4EC" stroke="#D81B60" stroke-width="1.8" />
      <path d="M32 19V50" stroke="#D81B60" stroke-width="2.4" />
      <path d="M32 19C28 11 21 12 22 17C23 19 28 19 32 19ZM32 19C36 11 43 12 42 17C41 19 36 19 32 19Z" fill="#EC4899" />
    </template>
  </svg>
</template>
