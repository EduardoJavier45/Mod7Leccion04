<template>
  <div class="login-form-container">
    <form @submit.prevent="handleSubmit" class="login-form">
      <h2>Iniciar Sesión</h2>
      
      <div class="form-group">
        <label for="email">Email:</label>
        <input
          id="email"
          type="email"
          v-model="email"
          @blur="validateEmail"
          data-testid="email"
          placeholder="ejemplo@correo.com"
          class="form-input"
        />
        <span 
          v-if="showError" 
          class="error-message" 
          data-testid="error"
        >
          Por favor, ingresa un email válido (debe contener @ y dominio)
        </span>
      </div>

      <div class="form-group">
        <label for="password">Password:</label>
        <input
          id="password"
          type="password"
          v-model="password"
          data-testid="password"
          placeholder="Ingresa tu contraseña"
          class="form-input"
        />
      </div>

      <button
        type="submit"
        :disabled="!isFormValid"
        data-testid="submit"
        class="submit-button"
      >
        Ingresar
      </button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  data() {
    return {
      email: '',
      password: '',
      showError: false
    }
  },
  computed: {
    isEmailValid() {
      return this.isValidEmail(this.email)
    },
    isPasswordValid() {
      return this.password.trim() !== ''
    },
    isFormValid() {
      return this.isEmailValid && this.isPasswordValid
    }
  },
  methods: {
    isValidEmail(email) {
      // Valida que el email contenga @ y un dominio después del @
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    },
    validateEmail() {
      if (this.email && !this.isEmailValid) {
        this.showError = true
      } else {
        this.showError = false
      }
    },
    handleSubmit() {
      // Solo emitir si el formulario es válido
      if (!this.isFormValid) {
        return
      }

      // Emitir el evento submit con el payload
      this.$emit('submit', {
        email: this.email.trim(),
        password: this.password
      })

      // Limpiar el campo de password después del envío
      this.password = ''
    }
  },
  watch: {
    email() {
      // Ocultar el error cuando el usuario empieza a escribir
      if (this.showError && this.isEmailValid) {
        this.showError = false
      }
    }
  }
}
</script>

<style scoped>
.login-form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.login-form {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.login-form h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 600;
}

.form-input {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #42b983;
}

.error-message {
  display: block;
  color: #e74c3c;
  font-size: 12px;
  margin-top: 5px;
  font-weight: 500;
}

.submit-button {
  width: 100%;
  padding: 12px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-button:hover:not(:disabled) {
  background-color: #359268;
}

.submit-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
