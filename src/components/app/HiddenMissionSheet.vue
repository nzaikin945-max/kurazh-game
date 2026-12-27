<script setup lang="ts">
import { ref, computed } from 'vue'
import { Eye, EyeOff, RefreshCw, X } from 'lucide-vue-next'
import { getMissionsByRole } from '@/data/cards'
import type { ActiveSide } from '@/types/game'

interface Props {
  open: boolean
  activeSide: ActiveSide
}

const props = defineProps<Props>()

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
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Секретное задание"
      @click.self="close"
    >
      <div class="safe-pb w-full max-w-[440px] rounded-t-panel border border-white/10 bg-surface p-6 sm:rounded-panel">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
              {{ roleLabel }}
            </p>
            <h2 class="mt-1 text-lg font-semibold text-ink-primary">
              Секретное задание
            </h2>
          </div>
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-secondary hover:text-ink-primary"
            aria-label="Закрыть"
            @click="close"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="mt-5 rounded-2xl border border-white/[0.08] bg-[#101013] p-5">
          <template v-if="revealed && current">
            <p class="text-sm font-semibold text-ink-primary">{{ current.title }}</p>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              {{ current.objective }}
            </p>
          </template>
          <p v-else class="py-4 text-center text-xs text-ink-secondary">
            Отверните экран от партнёра и нажмите «Показать».
          </p>
        </div>

        <div class="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            class="btn-wine inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold"
            @click="revealed = !revealed"
          >
            <EyeOff v-if="revealed" class="h-4 w-4" />
            <Eye v-else class="h-4 w-4" />
            <span>{{ revealed ? 'Скрыть' : 'Показать' }}</span>
          </button>

          <button
            type="button"
            class="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-white/25 hover:text-ink-primary"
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
