<script setup lang="ts">
import { ref, computed } from 'vue'
import { CheckCircle2, Eye, EyeOff, X } from 'lucide-vue-next'
import type { ActiveSide, HiddenMission } from '@/types/game'

interface Props {
  open: boolean
  mission: HiddenMission
  activeSide: ActiveSide
  isCompleted: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  complete: [mission: HiddenMission]
}>()

const revealed = ref(false)

const roleLabel = computed(() => (props.activeSide === 'he' ? 'Только для него' : 'Только для неё'))

function closeSheet() {
  revealed.value = false
  emit('close')
}

function confirmComplete() {
  emit('complete', props.mission)
  revealed.value = false
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Скрытая миссия"
      @click.self="closeSheet"
    >
      <div
        class="safe-pb w-full max-w-[460px] rounded-t-[28px] border border-amber-kurazh/30 bg-surface p-6 shadow-floating sm:rounded-[28px]"
      >
        <div class="mb-4 flex items-start justify-between gap-3">
          <div>
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-bright">
              {{ roleLabel }} · секретно
            </span>
            <h2 class="mt-1 font-display text-lg font-bold text-ink-primary">
              Скрытая миссия
            </h2>
          </div>
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary hover:text-ink-primary"
            aria-label="Закрыть миссию"
            @click="closeSheet"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <p class="text-xs text-ink-secondary">
          Отверни экран от партнёра и открой задание. Второй игрок почувствует эффект, но не узнает
          правило.
        </p>

        <!-- Private reveal box -->
        <div
          class="mt-5 rounded-2xl border p-5 transition-all"
          :class="
            revealed
              ? 'border-amber-kurazh/40 bg-black/45'
              : 'border-white/10 bg-black/60 text-center'
          "
        >
          <template v-if="revealed">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display text-base font-bold text-ink-primary">
                {{ mission.title }}
              </span>
              <span class="font-mono text-xs text-amber-bright">
                +{{ mission.rewardPoints }}
              </span>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-ink-primary/95">
              {{ mission.objective }}
            </p>
          </template>
          <template v-else>
            <EyeOff class="mx-auto h-7 w-7 text-amber-kurazh" />
            <p class="mt-2 font-mono text-xs text-ink-secondary">
              Текст скрыт от случайного взгляда
            </p>
          </template>
        </div>

        <div class="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            class="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-amber-kurazh/45 bg-amber-kurazh/15 text-sm font-semibold text-amber-bright transition-colors hover:bg-amber-kurazh/25"
            @click="revealed = !revealed"
          >
            <EyeOff v-if="revealed" class="h-4 w-4" />
            <Eye v-else class="h-4 w-4" />
            <span>{{ revealed ? 'Скрыть задание' : 'Показать миссию' }}</span>
          </button>

          <button
            v-if="revealed && !isCompleted"
            type="button"
            class="btn-crimson inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full text-sm font-semibold"
            @click="confirmComplete"
          >
            <CheckCircle2 class="h-4 w-4" />
            <span>Выполнено (+{{ mission.rewardPoints }} к куражу)</span>
          </button>

          <div
            v-else-if="isCompleted"
            class="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] font-mono text-xs text-amber-bright"
          >
            <CheckCircle2 class="h-4 w-4" />
            <span>Миссия уже засчитана</span>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
