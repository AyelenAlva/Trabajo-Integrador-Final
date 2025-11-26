# 📐 Guía de Mantenimiento de Estilos

## Cómo mantener la consistencia de estilos en la aplicación

---

## ✅ Checklist al crear un nuevo componente

Cuando crees un nuevo componente, asegúrate de:

- [ ] Importar `Colors`, `Spacing`, `BorderRadius`, `Shadow` desde `constants/theme`
- [ ] Usar `useColorScheme()` para obtener el tema actual
- [ ] Aplicar colores dinámicos: `colors = colorScheme === 'dark' ? Colors.dark : Colors.light`
- [ ] Usar variables de espaciado en lugar de números hardcodeados
- [ ] Aplicar bordes redondeados del sistema
- [ ] Usar sombras predefinidas para componentes elevados
- [ ] Verificar que funciona en ambos modos (claro y oscuro)

---

## 📝 Template para nuevo componente

```typescript
import { StyleSheet, View, Text, useColorScheme } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadow } from '../constants/theme';

interface MiComponenteProps {
  // Tus props aquí
}

export function MiComponente(props: MiComponenteProps) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        Contenido
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadow.md,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
```

---

## 🎨 Referencia de colores por propósito

### Para fondos
- `backgroundColor: colors.background` - Fondo principal de la pantalla
- `backgroundColor: colors.surface` - Superficies (cards, inputs)
- `backgroundColor: colors.primary` - Botones principales

### Para texto
- `color: colors.text` - Texto principal (alto contraste)
- `color: colors.textSecondary` - Texto secundario, hints
- `color: colors.error` - Mensajes de error

### Para bordes
- `borderColor: colors.border` - Divisores, separadores

---

## 📏 Referencia de espaciado

```
Horizontal (paddingHorizontal)
├─ Sm: 8px  (campos, inputs)
├─ Md: 12px (espacios medio)
└─ Lg: 16px (márgenes principales) ← MÁS USADO

Vertical (paddingVertical)
├─ Sm: 8px  (padding pequeño)
├─ Md: 12px (padding normal)
├─ Lg: 16px (padding generoso)
├─ Xl: 24px (separación secciones)
└─ Xxl: 32px (espacios grandes)

marginBottom (para separar elementos)
├─ Sm: 8px
├─ Md: 12px
├─ Lg: 16px
└─ Xl: 24px
```

---

## 🔘 Referencias de componentes

### Botones
```typescript
<TouchableOpacity 
  style={[
    styles.button, 
    { backgroundColor: colors.primary }
  ]}
>
  <Text style={styles.buttonText}>Acción</Text>
</TouchableOpacity>

// Estilos
button: {
  paddingVertical: Spacing.lg,
  paddingHorizontal: Spacing.xl,
  borderRadius: BorderRadius.lg,
  ...Shadow.md,
  alignItems: 'center',
}
```

### Cards
```typescript
<View style={[
  styles.card,
  { 
    backgroundColor: colors.surface,
    borderColor: colors.border 
  }
]}>
  {/* Contenido */}
</View>

// Estilos
card: {
  paddingHorizontal: Spacing.lg,
  paddingVertical: Spacing.md,
  borderRadius: BorderRadius.lg,
  borderWidth: 1,
  ...Shadow.md,
}
```

### Inputs/TextInput
```typescript
<TextInput
  style={[
    styles.input,
    {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      color: colors.text,
    }
  ]}
  placeholderTextColor={colors.textSecondary}
/>

// Estilos
input: {
  paddingHorizontal: Spacing.lg,
  paddingVertical: Spacing.lg,
  borderRadius: BorderRadius.lg,
  borderWidth: 1,
  fontSize: 16,
}
```

---

## 🌙 Testing en Dark Mode

### En iOS/Android:
1. Settings → Appearance → Dark
2. O en Expo: Reinicia con `npx expo start`

### En Web:
1. Abre Developer Tools (F12)
2. Cmd+Shift+P → Search "Rendering"
3. Selecciona "prefers-color-scheme" y cambia a "dark"

---

## 🔄 Cambiar el tema global

Si necesitas cambiar el color primario o secundario:

1. Abre `constants/theme.ts`
2. Modifica la variable `primaryColor` o `accentColor` al inicio
3. Todos los componentes se actualizarán automáticamente

Ejemplo:
```typescript
// Cambiar primario de #6366F1 a tu color
const primaryColor = '#YOUR_COLOR';
```

---

## ⚠️ Errores comunes a evitar

❌ **NO hagas esto:**
```typescript
// Hardcodear colores
backgroundColor: '#007AFF'

// Valores mágicos de espaciado
padding: 15

// Bordes inconsistentes
borderRadius: 10

// Ignorar Dark Mode
color: '#333333'
```

✅ **Haz esto:**
```typescript
// Usar tema dinámico
backgroundColor: colors.primary

// Usar variables de espaciado
paddingHorizontal: Spacing.lg

// Usar sistema de bordes
borderRadius: BorderRadius.lg

// Colores dinámicos
color: colors.text
```

---

## 📊 Resumen de constantes útiles

| Variable | Valor | Uso |
|----------|-------|-----|
| `Colors.light.primary` | #6366F1 | Botones principales |
| `Colors.light.error` | #EF4444 | Botones destructivos |
| `Spacing.lg` | 16px | Espaciado más común |
| `BorderRadius.lg` | 12px | Componentes principales |
| `Shadow.md` | Objeto | Elevación de cards |

---

## 🚀 Para futuras mejoras

Considera agregar:
- [ ] Animaciones de transición
- [ ] Variantes de botones (outline, ghost)
- [ ] Tamaños de componentes (sm, md, lg)
- [ ] Temas personalizables por usuario
- [ ] Modo alto contraste para accesibilidad

---

*Última actualización: Noviembre 25, 2025*
