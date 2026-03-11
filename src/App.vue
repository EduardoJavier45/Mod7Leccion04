<template>
  <div id="app">
    <h1>Pruebas TDD en Vue - LoginForm</h1>
    <LoginForm @submit="handleLogin" />
  </div>
</template>

<script>
import LoginForm from './components/LoginForm.vue'

export default {
  name: 'App',
  components: {
    LoginForm
  },
  methods: {
    handleLogin(credentials) {
      console.log('Login emitido:', credentials)
      alert(`Login exitoso!\nEmail: ${credentials.email}`)
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
