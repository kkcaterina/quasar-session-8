<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { useStudentsStore } from '../stores/students'
import { PASS_GRADE } from '../constants'

const route = useRoute()
const $q = useQuasar()
const store = useStudentsStore()

const studentId = computed(() => Number(route.params.id))
const student = computed(() =>
  store.students.find(s => s.id === studentId.value) || null)

async function onRaiseGrade() {
  if (!student.value) return
  const before = student.value.grade
  const ok = await store.raiseGrade(student.value.id)
  if (!ok) {
    if (student.value.grade >= 100) {
      $q.notify({ type: 'warning', message: 'Оценка уже максимальная (100)' })
    } else {
      $q.notify({ type: 'negative', message: store.error || 'Повторите позже' })
    }
    return
  }
  $q.notify({
    type: 'positive',
    message: `Оценка повышена: ${before} → ${student.value.grade}`
  })
}
</script>

<template>
  <q-page padding>
    <q-btn flat icon="arrow_back" label="Назад к списку" :to="{ name: 'students' }" class="q-mb-md" />
    <q-spinner v-if="store.loading" color="primary" size="40px" />
    <div v-else-if="!store.loaded">Данные ещё не загружены.</div>
    <q-card v-else-if="student" flat bordered>
      <q-card-section>
        <div class="text-h5">{{ student.name }}</div>
        <p>ID: {{ student.id }}</p>
        <p>Оценка: {{ student.grade }}</p>
        <q-badge :color="student.grade >= PASS_GRADE ? 'positive' : 'negative'">
          {{ student.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал' }}
        </q-badge>
      </q-card-section>
      <q-card-actions>
        <q-btn color="primary" icon="trending_up" label="Повысить оценку на 5" :loading="store.saving"
          :disable="store.saving || store.busy || student.grade >= 100" @click="onRaiseGrade" />
      </q-card-actions>
    </q-card>
    <q-banner v-else class="bg-negative text-white">
      Студент с ID {{ route.params.id }} не найден.
    </q-banner>
  </q-page>
</template>