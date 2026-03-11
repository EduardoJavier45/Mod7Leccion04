# Mod7Leccion04 - Pruebas en Vue (Unit + TDD)

## Objetivo
Aplicar TDD para construir y probar un componente de formulario sencillo usando Vue Test Utils y Vitest.

## Requisitos Implementados
- ✅ Proyecto Vue 3 con Vitest configurado
- ✅ Vue Test Utils instalado
- ✅ Componente LoginForm con validaciones
- ✅ Suite completa de pruebas unitarias

## Instalación

```bash
npm install
```

## Ejecutar pruebas

```bash
npm run test:unit
```

## Ejecutar aplicación en desarrollo

```bash
npm run dev
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── LoginForm.vue          # Componente principal del formulario
│   └── __tests__/
│       └── LoginForm.spec.js  # Pruebas unitarias
├── App.vue                     # Componente raíz
└── main.js                     # Punto de entrada
```

## Características del LoginForm

### Campos
- Email (con validación de formato)
- Password (con validación de no vacío)

### Validaciones
- El botón "Ingresar" se habilita solo si:
  - El email tiene formato válido (contiene @ y dominio)
  - El password no está vacío
- Muestra mensaje de error si el email es inválido

### Comportamiento
- Al hacer submit con datos válidos:
  - Emite evento `submit` con `{ email: email.trim(), password }`
  - Limpia el campo de password después del envío

## Pruebas Implementadas

1. ✅ Render inicial (inputs y botón deshabilitado)
2. ✅ Habilitación del botón con datos válidos
3. ✅ Mensaje de error con email inválido
4. ✅ Emisión del evento submit con payload correcto
5. ✅ Limpieza del password después del envío
