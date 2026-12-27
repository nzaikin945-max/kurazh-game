<script setup lang="ts">
import { computed, ref } from 'vue'
import { Eye, EyeOff, RefreshCw, X } from 'lucide-vue-next'
import { getMissionsByRole } from '@/data/cards'
import type { ActiveSide } from '@/types/game'

const props = defineProps<{
  open: boolean
  activeSide: ActiveSide
}>()

const emit = defineEmits<{
  close: []
}>()

const revealed = ref(false)
const idx = ref(0)

const pool = computed(() => getMissionsByRole(props.activeSide))
const current = computed(() => pool.value[idx.value % pool.value.length])
const roleLabel = computed(() => (props.activeSide === 'he' ? 'Только для него' : 'Только для неё'))

function nextMission() {
  idx.value = (idx.value + 1) % pool.value.length
  revealed.value = true
}

function close() {
  revealed.value = false
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-end justify-center bg-plum-night/50 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Секретное задание"
      @click.self="close"
    >
      <div class="safe-pb w-full max-w-[440px] rounded-t-[28px] border border-blush-border bg-white p-6 shadow-berry sm:rounded-[28px]">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-berry">
              {{ roleLabel }}
            </p>
            <h2 class="mt-1 text-lg font-extrabold text-plum-ink">
              Секретное задание
            </h2>
          </div>
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blush-border text-plum-secondary hover:text-plum-ink"
            aria-label="Закрыть"
            @click="close"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="mt-5 rounded-2xl border border-tip-border bg-tip-bg p-5">
          <template v-if="revealed && current">
            <p class="text-sm font-bold text-tip-ink">{{ current.title }}</p>
            <p class="mt-1.5 text-sm leading-relaxed text-tip-ink/90">
              {{ current.objective }}
            </p>
          </template>
          <p v-else class="py-4 text-center text-xs text-tip-ink/80">
            Отверните экран от партнёра и нажмите «Показать».
          </p>
        </div>

        <div class="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            class="btn-berry inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full text-sm font-bold"
            @click="revealed = !revealed"
          >
            <EyeOff v-if="revealed" class="h-4 w-4" />
            <Eye v-else class="h-4 w-4" />
            <span>{{ revealed ? 'Скрыть' : 'Показать' }}</span>
          </button>
          <button
            type="button"
            class="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full border border-blush-border bg-white text-plum-secondary hover:text-berry"
            aria-label="Другое задание"
            @click="nextMission"
          >
            <RefreshCw class="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
