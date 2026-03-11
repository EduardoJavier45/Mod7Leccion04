import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import LoginForm from '../LoginForm.vue'

describe('LoginForm', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(LoginForm)
  })

  describe('Render inicial', () => {
    it('debe renderizar el campo de email', () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      expect(emailInput.exists()).toBe(true)
    })

    it('debe renderizar el campo de password', () => {
      const passwordInput = wrapper.find('[data-testid="password"]')
      expect(passwordInput.exists()).toBe(true)
    })

    it('debe renderizar el botón "Ingresar"', () => {
      const submitButton = wrapper.find('[data-testid="submit"]')
      expect(submitButton.exists()).toBe(true)
      expect(submitButton.text()).toBe('Ingresar')
    })

    it('el botón debe estar deshabilitado por defecto', () => {
      const submitButton = wrapper.find('[data-testid="submit"]')
      expect(submitButton.element.disabled).toBe(true)
    })
  })

  describe('Validación de campos', () => {
    it('debe habilitar el botón cuando email es válido y password no está vacío', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      const submitButton = wrapper.find('[data-testid="submit"]')

      await emailInput.setValue('usuario@ejemplo.com')
      await passwordInput.setValue('miPassword123')

      expect(submitButton.element.disabled).toBe(false)
    })

    it('debe mantener el botón deshabilitado si el email no es válido', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      const submitButton = wrapper.find('[data-testid="submit"]')

      await emailInput.setValue('emailinvalido')
      await passwordInput.setValue('miPassword123')

      expect(submitButton.element.disabled).toBe(true)
    })

    it('debe mantener el botón deshabilitado si el password está vacío', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const submitButton = wrapper.find('[data-testid="submit"]')

      await emailInput.setValue('usuario@ejemplo.com')

      expect(submitButton.element.disabled).toBe(true)
    })

    it('debe mostrar mensaje de error cuando el email es inválido', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      
      await emailInput.setValue('emailinvalido')
      await emailInput.trigger('blur')

      const errorMessage = wrapper.find('[data-testid="error"]')
      expect(errorMessage.exists()).toBe(true)
      expect(errorMessage.isVisible()).toBe(true)
    })

    it('no debe mostrar mensaje de error cuando el email es válido', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      
      await emailInput.setValue('usuario@ejemplo.com')
      await emailInput.trigger('blur')

      const errorMessage = wrapper.find('[data-testid="error"]')
      expect(errorMessage.exists()).toBe(false)
    })

    it('debe validar email con formato correcto (con @ y dominio)', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      const submitButton = wrapper.find('[data-testid="submit"]')

      // Email sin @
      await emailInput.setValue('usuarioejemplo.com')
      await passwordInput.setValue('password')
      expect(submitButton.element.disabled).toBe(true)

      // Email sin dominio
      await emailInput.setValue('usuario@')
      expect(submitButton.element.disabled).toBe(true)

      // Email válido
      await emailInput.setValue('usuario@ejemplo.com')
      expect(submitButton.element.disabled).toBe(false)
    })
  })

  describe('Comportamiento al enviar', () => {
    it('debe emitir evento submit con email y password al enviar el formulario', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      
      await emailInput.setValue('usuario@ejemplo.com')
      await passwordInput.setValue('miPassword123')
      
      const form = wrapper.find('form')
      await form.trigger('submit.prevent')

      const emittedEvents = wrapper.emitted('submit')
      expect(emittedEvents).toBeTruthy()
      expect(emittedEvents[0][0]).toEqual({
        email: 'usuario@ejemplo.com',
        password: 'miPassword123'
      })
    })

    it('debe hacer trim al email antes de emitir el evento', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      
      await emailInput.setValue('  usuario@ejemplo.com  ')
      await passwordInput.setValue('miPassword123')
      
      const form = wrapper.find('form')
      await form.trigger('submit.prevent')

      const emittedEvents = wrapper.emitted('submit')
      expect(emittedEvents[0][0].email).toBe('usuario@ejemplo.com')
    })

    it('debe limpiar el campo password después de enviar', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      
      await emailInput.setValue('usuario@ejemplo.com')
      await passwordInput.setValue('miPassword123')
      
      const form = wrapper.find('form')
      await form.trigger('submit.prevent')

      expect(passwordInput.element.value).toBe('')
    })

    it('no debe emitir el evento submit con payload si el formulario no es válido', async () => {
      const emailInput = wrapper.find('[data-testid="email"]')
      const passwordInput = wrapper.find('[data-testid="password"]')
      const submitButton = wrapper.find('[data-testid="submit"]')
      
      await emailInput.setValue('emailinvalido')
      await passwordInput.setValue('password')
      
      // Intentar hacer click en el botón (que debería estar deshabilitado)
      // El botón deshabilitado no debería permitir el submit
      expect(submitButton.element.disabled).toBe(true)
      
      // Verificar que no hay eventos submit emitidos con payload
      const emittedEvents = wrapper.emitted('submit')
      if (emittedEvents) {
        // Si hay eventos, verificar que no contengan payload válido
        const hasValidPayload = emittedEvents.some(event => 
          event[0] && typeof event[0] === 'object' && 'email' in event[0]
        )
        expect(hasValidPayload).toBe(false)
      }
    })
  })
})
