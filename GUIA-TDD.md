# Guía de Desarrollo TDD - LoginForm

## 📚 Resumen del Proyecto

Este proyecto implementa **Test-Driven Development (TDD)** para crear un componente de formulario de login en Vue 3, utilizando Vue Test Utils y Vitest como runner de pruebas unitarias.

## ✅ Objetivos Cumplidos

1. ✅ Proyecto Vue 3 con Vitest configurado
2. ✅ Componente LoginForm con validaciones completas
3. ✅ Suite de 14 pruebas unitarias (todas pasan)
4. ✅ Enfoque TDD: pruebas primero, implementación después
5. ✅ Aislamiento de componentes usando selectores estables (data-testid)

## 🚀 Inicio Rápido

### Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar pruebas unitarias
npm run test:unit

# Iniciar servidor de desarrollo
npm run dev

# O usar los scripts BAT en Windows
.\ejecutar-tests.bat
.\iniciar-servidor.bat
```

## 🧪 Metodología TDD Aplicada

### Paso 1: Red (Escribir Test que Falla)
Se crearon primero las pruebas en `LoginForm.spec.js` definiendo el comportamiento esperado del componente.

### Paso 2: Green (Hacer que el Test Pase)
Se implementó el componente `LoginForm.vue` con la funcionalidad mínima para que las pruebas pasen.

### Paso 3: Refactor (Mejorar el Código)
Se optimizó el código manteniendo todas las pruebas pasando.

## 📋 Funcionalidades Implementadas

### Campos del Formulario
- **Email**: Input con validación de formato (debe contener @ y dominio)
- **Password**: Input tipo password (no debe estar vacío)
- **Botón Ingresar**: Se habilita solo cuando ambos campos son válidos

### Validaciones
```javascript
✓ Email válido: usuario@ejemplo.com
✗ Email inválido: usuario (sin @)
✗ Email inválido: usuario@ (sin dominio)
✓ Password válido: cualquier texto no vacío
```

### Comportamiento del Formulario
1. Botón deshabilitado por defecto
2. Validación en tiempo real
3. Mensaje de error visible si email es inválido
4. Al enviar (submit):
   - Emite evento `submit` con `{ email: email.trim(), password }`
   - Limpia el campo password después del envío
   - No emite evento si los datos son inválidos

## 🧪 Suite de Pruebas

### Render Inicial (4 tests)
- ✅ Campo email presente
- ✅ Campo password presente
- ✅ Botón "Ingresar" presente
- ✅ Botón deshabilitado por defecto

### Validación de Campos (6 tests)
- ✅ Botón se habilita con email válido + password no vacío
- ✅ Botón permanece deshabilitado con email inválido
- ✅ Botón permanece deshabilitado con password vacío
- ✅ Muestra mensaje de error con email inválido
- ✅ No muestra mensaje de error con email válido
- ✅ Valida formato correcto de email (@ y dominio)

### Comportamiento al Enviar (4 tests)
- ✅ Emite evento submit con payload correcto
- ✅ Aplica trim al email antes de emitir
- ✅ Limpia password después de enviar
- ✅ No emite evento con datos inválidos

## 📁 Estructura del Proyecto

```
Mod7Leccion04/
├── src/
│   ├── components/
│   │   ├── LoginForm.vue           # Componente principal
│   │   └── __tests__/
│   │       └── LoginForm.spec.js   # Suite de pruebas
│   ├── App.vue                      # Aplicación principal
│   └── main.js                      # Punto de entrada
├── public/
│   └── index.html
├── package.json
├── vite.config.js                   # Configuración Vite
├── vitest.config.js                 # Configuración Vitest
├── jsconfig.json
├── README.md
├── GUIA-TDD.md                      # Esta guía
├── iniciar-servidor.bat             # Script Windows
└── ejecutar-tests.bat               # Script Windows
```

## 🔧 Tecnologías Utilizadas

- **Vue 3**: Framework JavaScript progresivo
- **Vite**: Build tool rápido y moderno
- **Vitest**: Runner de tests unitarios (compatible con Vite)
- **Vue Test Utils**: Librería oficial de testing para Vue
- **jsdom**: Entorno DOM para Node.js

## 📝 Selectores Estables

Se utilizan atributos `data-testid` para hacer las pruebas más robustas:

```html
<input data-testid="email" ... />
<input data-testid="password" ... />
<button data-testid="submit">Ingresar</button>
<span data-testid="error">...</span>
```

## 🎯 Buenas Prácticas Aplicadas

1. **TDD**: Pruebas antes de implementación
2. **Aislamiento**: Componente no depende de APIs ni router
3. **Selectores estables**: Uso de data-testid
4. **Coverage completo**: Todos los casos de uso probados
5. **Clean code**: Código legible y mantenible
6. **Computed properties**: Para lógica reactiva
7. **Validación UX**: Mensajes de error claros

## 🔍 Comandos Útiles

```bash
# Ejecutar tests en modo watch
npm run test:unit

# Ejecutar tests una sola vez
npm run test:unit -- --run

# Ejecutar tests con coverage
npm run test:unit -- --coverage

# Ejecutar solo un archivo de test
npm run test:unit -- LoginForm.spec.js

# Desarrollo con hot-reload
npm run dev

# Build para producción
npm run build
```

## 📖 Conceptos TDD Aprendidos

### Red-Green-Refactor
1. **Red**: Escribir test que falla
2. **Green**: Escribir código mínimo para pasar el test
3. **Refactor**: Mejorar el código sin romper tests

### Ventajas del TDD
- ✅ Menos bugs en producción
- ✅ Código más mantenible
- ✅ Documentación viva (los tests)
- ✅ Confianza para refactorizar
- ✅ Mejor diseño de componentes

## 🤝 Helper Functions

Se implementó la función `isValidEmail()` para validación:

```javascript
isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
```

## 📚 Referencias

- [Vue Test Utils Docs](https://test-utils.vuejs.org/)
- [Vitest Docs](https://vitest.dev/)
- [Vue 3 Docs](https://vuejs.org/)
- [TDD with Vue](https://vuejs.org/guide/scaling-up/testing.html)

---

**Autor**: Desarrollado para Módulo 7 - Lección 04  
**Fecha**: Marzo 2026  
**Enfoque**: Test-Driven Development (TDD)
