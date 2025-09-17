<template>
  <form @submit.prevent="handleSubmit" class="mt-3">
    <div class="mb-3">
      <label class="form-label">Book Title</label>
      <input type="text" v-model="title" class="form-control" required>
      <div v-if="!title && submitted" class="text-danger">Title is required.</div>
    </div>

    <button type="submit" class="btn btn-success">Search</button>
  </form>

  <p v-if="errorMsg" class="text-danger mt-2">{{ errorMsg }}</p>

  <div v-if="books.length" class="row mt-4">
    <div v-for="b in books" :key="b.key" class="col-md-4 mb-3">
      <div class="card">
        <div class="card-body">
          <h5>{{ b.title }}</h5>
          <p v-if="b.author_name">by {{ b.author_name[0] }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('')
const books = ref([])
const submitted = ref(false)
const errorMsg = ref('')

async function handleSubmit() {
  submitted.value = true
  if (!title.value) return

  try {
    const res = await fetch(https://openlibrary.org/search.json?title=${title.value})
    const data = await res.json()
    books.value = data.docs.slice(0, 6)
    if (!books.value.length) {
      errorMsg.value = 'No results found.'
    } else {
      errorMsg.value = ''
    }
  } catch (err) {
    errorMsg.value = 'Something went wrong.'
  }
}
</script>