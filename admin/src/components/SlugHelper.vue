<template>
  <v-card variant="outlined" class="mt-2">
    <v-card-text class="py-2">
      <div class="d-flex align-center justify-space-between">
        <div class="text-body-2 text-medium-emphasis">
          <strong>Slug Format:</strong> lowercase letters, numbers, and hyphens only
        </div>
        <v-btn
          v-if="title"
          size="small"
          variant="text"
          color="primary"
          @click="generateFromTitle"
          :disabled="!title.trim()"
        >
          <v-icon start>mdi-auto-fix</v-icon>
          Generate from title
        </v-btn>
      </div>

      <div class="mt-2">
        <div class="text-caption text-medium-emphasis mb-1">Examples:</div>
        <div class="d-flex flex-wrap gap-1">
          <v-chip
            v-for="example in examples"
            :key="example"
            size="x-small"
            variant="outlined"
            color="primary"
            @click="$emit('use-example', example)"
            class="cursor-pointer"
          >
            {{ example }}
          </v-chip>
        </div>
      </div>

      <div v-if="showCommonMistakes" class="mt-2">
        <div class="text-caption text-error mb-1">Common mistakes:</div>
        <div class="text-caption text-medium-emphasis">
          ❌ "My Project" → ✅ "my-project"<br>
          ❌ "project_2024" → ✅ "project-2024"<br>
          ❌ "project--2024" → ✅ "project-2024"
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getSlugExamples, generateSlug } from '../utils/slugValidation'

interface Props {
  context?: 'service' | 'usecase' | 'general'
  title?: string
  showCommonMistakes?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  context: 'general',
  showCommonMistakes: true
})

const emit = defineEmits<{
  'use-example': [example: string]
  'generate-slug': [slug: string]
}>()

const examples = computed(() => getSlugExamples(props.context))

const generateFromTitle = () => {
  if (props.title) {
    const generatedSlug = generateSlug(props.title)
    emit('generate-slug', generatedSlug)
  }
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
</style>
