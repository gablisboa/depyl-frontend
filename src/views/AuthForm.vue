<template>
  <section class="flex h-screen w-full items-center justify-center overflow-clip p-2">
    <div
      class="flex h-full w-full max-w-[640px] flex-col items-center justify-center rounded-2xl p-4 pt-10 0 md:h-fit md:p-10"
    >
      <div class="min-w-sm flex w-full max-w-xl flex-col justify-center gap-6">
        <span class="flex w-full flex-col gap-3">
          <h1 class="text-2xl">Acessar a plataforma</h1>
          <p class="text-sm text-muted-color">Bom ver você aqui. Autentique com seus dados</p>
        </span>

        <form class="flex w-full flex-col" @submit.prevent="onSubmit">
          <fieldset class="flex w-full flex-col gap-5">
            <div class="flex flex-col gap-2">
              <label class="text-sm text-muted-color" for="email">E-mail</label>
              <InputText
                id="email"
                v-model="email"
                type="email"
                name="email"
                placeholder="Digite seu e-mail"
                autocomplete="email"
                :invalid="Boolean(errors.email)"
                @blur="validate"
              />
              <InlineMessage v-if="errors.email" severity="error" class="mt-1 text-xs">
                {{ errors.email }}
              </InlineMessage>
            </div>
            <div class="flex flex-col gap-2">
              <label class="text-sm text-muted-color" for="password">Senha</label>
              <Password
                id="password"
                v-model="password"
                name="password"
                toggleMask
                :feedback="false"
                placeholder="Digite sua senha"
                autocomplete="current-password"
                class="w-full"
                input-class="w-full"
                :invalid="Boolean(errors.password)"
                @blur="validate"
              />
              <InlineMessage v-if="errors.password" severity="error" class="mt-1 text-xs">
                {{ errors.password }}
              </InlineMessage>
            </div>
          </fieldset>
          <div class="mt-3 flex flex-wrap justify-center">
            <Button label="Esqueceu sua senha?" text type="button" @click="goToForgotPassword" />
          </div>
        </form>

        <div class="flex w-full flex-col items-center justify-center gap-4">
          <Button
            class="w-full"
            label="Acessar"
            :disabled="submitStatus.disabled"
            :loading="submitStatus.loading"
            type="submit"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import Button from 'primevue/button'
import InlineMessage from 'primevue/inlinemessage'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'

const email = ref('')
const password = ref('')
const errors = ref({ email: '', password: '' })
const isLoadingSubmit = ref(false)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = () => {
  const nextErrors = { email: '', password: '' }

  if (!email.value.trim()) {
    nextErrors.email = 'E-mail é obrigatório'
  } else if (!emailPattern.test(email.value.trim())) {
    nextErrors.email = 'E-mail inválido'
  }

  if (!password.value.trim()) {
    nextErrors.password = 'Senha é obrigatório'
  }

  errors.value = nextErrors
  return !nextErrors.email && !nextErrors.password
}

const isFormValid = computed(() => {
  return (
    email.value.trim() !== '' &&
    password.value.trim() !== '' &&
    emailPattern.test(email.value.trim())
  )
})

const submitStatus = computed(() => {
  return {
    disabled: !isFormValid.value || isLoadingSubmit.value,
    loading: isLoadingSubmit.value,
  }
})

const onSubmit = async () => {
  if (!validate()) {
    return
  }

  isLoadingSubmit.value = true
  setTimeout(() => {
    isLoadingSubmit.value = false
  }, 800)
}
</script>
