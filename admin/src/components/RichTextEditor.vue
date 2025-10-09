<template>
  <div class="rich-text-editor">
    <v-card variant="outlined">
      <!-- Toolbar -->
      <v-card-title class="pa-2 bg-grey-lighten-4">
        <div class="d-flex flex-wrap gap-1">
          <v-btn-group density="compact" variant="outlined">
            <v-btn
              v-if="enabledButtons.includes('bold')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('bold') }"
              icon="mdi-format-bold"
              size="small"
              @click="editor?.chain().focus().toggleBold().run()"
            />
            <v-btn
              v-if="enabledButtons.includes('italic')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('italic') }"
              icon="mdi-format-italic"
              size="small"
              @click="editor?.chain().focus().toggleItalic().run()"
            />
            <v-btn
              v-if="enabledButtons.includes('underline')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('underline') }"
              icon="mdi-format-underline"
              size="small"
              @click="editor?.chain().focus().toggleUnderline().run()"
            />
            <v-btn
              v-if="enabledButtons.includes('strike')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('strike') }"
              icon="mdi-format-strikethrough"
              size="small"
              @click="editor?.chain().focus().toggleStrike().run()"
            />
          </v-btn-group>

          <v-btn-group v-if="enabledButtons.some(b => ['heading', 'h1', 'h2', 'h3'].includes(b))" density="compact" variant="outlined">
            <v-btn
              v-if="enabledButtons.includes('heading') || enabledButtons.includes('h1')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('heading', { level: 1 }) }"
              size="small"
              @click="editor?.chain().focus().toggleHeading({ level: 1 }).run()"
            >
              H1
            </v-btn>
            <v-btn
              v-if="enabledButtons.includes('heading') || enabledButtons.includes('h2')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('heading', { level: 2 }) }"
              size="small"
              @click="editor?.chain().focus().toggleHeading({ level: 2 }).run()"
            >
              H2
            </v-btn>
            <v-btn
              v-if="enabledButtons.includes('heading') || enabledButtons.includes('h3')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('heading', { level: 3 }) }"
              size="small"
              @click="editor?.chain().focus().toggleHeading({ level: 3 }).run()"
            >
              H3
            </v-btn>
          </v-btn-group>

          <v-btn-group density="compact" variant="outlined">
            <v-btn
              v-if="enabledButtons.includes('bulletList')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('bulletList') }"
              icon="mdi-format-list-bulleted"
              size="small"
              @click="editor?.chain().focus().toggleBulletList().run()"
            />
            <v-btn
              v-if="enabledButtons.includes('orderedList')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('orderedList') }"
              icon="mdi-format-list-numbered"
              size="small"
              @click="editor?.chain().focus().toggleOrderedList().run()"
            />
          </v-btn-group>

          <v-btn-group density="compact" variant="outlined">
            <v-btn
              v-if="enabledButtons.includes('link')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('link') }"
              icon="mdi-link"
              size="small"
              @click="setLink"
            />
            <v-btn
              v-if="enabledButtons.includes('image')"
              :disabled="!editable"
              icon="mdi-image"
              size="small"
              @click="addImage"
            />
          </v-btn-group>

          <v-btn-group density="compact" variant="outlined">
            <v-btn
              v-if="enabledButtons.includes('code')"
              :disabled="!editable"
              :class="{ 'bg-primary': editor?.isActive('code') }"
              icon="mdi-code-tags"
              size="small"
              @click="editor?.chain().focus().toggleCode().run()"
            />
            <v-btn
              v-if="enabledButtons.includes('horizontalRule')"
              :disabled="!editable"
              icon="mdi-minus"
              size="small"
              @click="editor?.chain().focus().setHorizontalRule().run()"
            />
          </v-btn-group>

          <v-btn-group v-if="enabledButtons.includes('undo') || enabledButtons.includes('redo')" density="compact" variant="outlined">
            <v-btn
              v-if="enabledButtons.includes('undo')"
              :disabled="!editable"
              icon="mdi-undo"
              size="small"
              @click="editor?.chain().focus().undo().run()"
            />
            <v-btn
              v-if="enabledButtons.includes('redo')"
              :disabled="!editable"
              icon="mdi-redo"
              size="small"
              @click="editor?.chain().focus().redo().run()"
            />
          </v-btn-group>
        </div>
      </v-card-title>

      <!-- Editor Content -->
      <v-card-text class="pa-4">
        <editor-content :editor="editor" />
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    editable?: boolean
    toolbar?: string[]
  }>(),
  {
    modelValue: '',
    placeholder: 'Start typing...',
    editable: true,
    toolbar: () => ['bold', 'italic', 'heading', 'bulletList', 'orderedList', 'link', 'undo', 'redo'],
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const enabledButtons = ref(props.toolbar)

const editor = useEditor({
  content: props.modelValue,
  editable: props.editable,
  extensions: [
    StarterKit,
    Underline,
    Link.configure({
      openOnClick: false,
      HTMLAttributes: {
        target: '_blank',
        rel: 'noopener noreferrer',
      },
    }),
    Image.configure({
      HTMLAttributes: {
        class: 'editor-image',
      },
    }),
  ],
  editorProps: {
    attributes: {
      class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none min-h-[200px]',
    },
  },
  onUpdate: ({ editor }) => {
    emit('update:modelValue', editor.getHTML())
  },
})

// Watch for external model value changes
watch(
  () => props.modelValue,
  (value) => {
    const isSame = editor.value?.getHTML() === value
    if (!isSame && editor.value) {
      editor.value.commands.setContent(value, false)
    }
  }
)

// Watch for editable changes
watch(
  () => props.editable,
  (value) => {
    if (editor.value) {
      editor.value.setEditable(value)
    }
  }
)

const setLink = () => {
  const previousUrl = editor.value?.getAttributes('link').href
  const url = window.prompt('Enter URL:', previousUrl)

  // Cancelled
  if (url === null) {
    return
  }

  // Empty
  if (url === '') {
    editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()
    return
  }

  // Update link
  editor.value?.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
}

const addImage = () => {
  const url = window.prompt('Enter image URL:')

  if (url) {
    editor.value?.chain().focus().setImage({ src: url }).run()
  }
}

onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<style scoped>
.rich-text-editor :deep(.ProseMirror) {
  min-height: 200px;
  padding: 12px;
  outline: none;
}

.rich-text-editor :deep(.ProseMirror:focus) {
  outline: none;
}

.rich-text-editor :deep(.ProseMirror p) {
  margin-bottom: 12px;
}

.rich-text-editor :deep(.ProseMirror h1) {
  font-size: 2em;
  font-weight: bold;
  margin-top: 16px;
  margin-bottom: 8px;
}

.rich-text-editor :deep(.ProseMirror h2) {
  font-size: 1.5em;
  font-weight: bold;
  margin-top: 14px;
  margin-bottom: 6px;
}

.rich-text-editor :deep(.ProseMirror h3) {
  font-size: 1.25em;
  font-weight: bold;
  margin-top: 12px;
  margin-bottom: 4px;
}

.rich-text-editor :deep(.ProseMirror ul),
.rich-text-editor :deep(.ProseMirror ol) {
  padding-left: 24px;
  margin-bottom: 12px;
}

.rich-text-editor :deep(.ProseMirror code) {
  background-color: #f5f5f5;
  padding: 2px 4px;
  border-radius: 3px;
  font-family: monospace;
}

.rich-text-editor :deep(.ProseMirror a) {
  color: #1976d2;
  text-decoration: underline;
  cursor: pointer;
}

.rich-text-editor :deep(.ProseMirror hr) {
  margin: 16px 0;
  border: none;
  border-top: 2px solid #e0e0e0;
}

.rich-text-editor :deep(.editor-image) {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 12px 0;
}

.gap-1 {
  gap: 4px;
}
</style>

