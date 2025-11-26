/* 
  GUÍA VISUAL DE ESTILOS MEJORADOS
  ================================
  
  Este archivo documenta los cambios visuales realizados en la aplicación
*/

// ============================================
// 1. PANTALLA PRINCIPAL (index.tsx)
// ============================================
/*
ANTES:
  - Fondo gris claro (#f8f9fa)
  - Sin encabezado personalizado
  - FAB azul (#007AFF) sin texto descriptivo

DESPUÉS:
  - Fondo dinámico según tema
  - Encabezado "Mis Notas" con tipografía mejorada
  - FAB con color primario (#6366F1) y sombra moderna
  - Mejor espaciado entre elementos
*/

// ============================================
// 2. TARJETA DE NOTA (NoteCard.tsx)
// ============================================
/*
ANTES:
  - Card blanca simple
  - Miniatura 80x80
  - Bordes redondeados 10px
  - Sombra básica

DESPUÉS:
  - Card con borde sutil dinámico
  - Miniatura 100x100
  - Bordes redondeados 12px con sistema
  - Indicador › mostrando navegación
  - Feedback visual al presionar
  - Sombra mejorada (md)
  - Soporte completo Dark Mode
*/

// ============================================
// 3. FORMULARIOS (create.tsx, edit/[id].tsx)
// ============================================
/*
ANTES:
  - Campos sin encabezado
  - Bordes 1px simples (#ddd)
  - Sin feedback visual
  - Botones básicos

DESPUÉS:
  - Encabezado "Nueva Nota" / "Editar Nota"
  - Campos con bordes dinámicos y redondeados
  - Labels mejorados con uppercase y tracking
  - Botones con sombra y feedback de presión
  - Colores dinámicos según tema
  - Mejor espaciado vertical (xl entre secciones)
  - PhotoCapture mejorado
*/

// ============================================
// 4. PANTALLA DE DETALLE (note/[id].tsx)
// ============================================
/*
ANTES:
  - Layout simple
  - Botones con colores fijos (#007AFF, #FF3B30)
  - Sin feedback visual

DESPUÉS:
  - Card de contenido con sombra
  - Botones dinámicos con iconos (✎, 🗑)
  - Feedback visual de presión
  - Colores adaptativos según tema
  - Mejor contraste de texto
*/

// ============================================
// 5. COMPONENTE PHOTO CAPTURE (PhotoCapture.tsx)
// ============================================
/*
ANTES:
  - Container simple
  - Botones básicos
  - Placeholder gris simple

DESPUÉS:
  - Container card con sombra
  - Botones con iconos (📷, 🖼)
  - Botón primario lleno, secundario outline
  - Placeholder mejorado con ícono
  - Responsive y con tema dinámico
*/

// ============================================
// PALETA DE COLORES ACTUALIZADA
// ============================================

const NUEVA_PALETA = {
  PRIMARIO: "#6366F1",      // Indigo vibrante
  ACENTO: "#EC4899",        // Pink
  ÉXITO: "#10B981",         // Verde esmeralda
  ERROR: "#EF4444",         // Rojo moderno
  
  LIGHT_MODE: {
    TEXTO: "#1F2937",       // Gris oscuro
    TEXTO_SEC: "#6B7280",   // Gris medio
    FONDO: "#F9FAFB",       // Casi blanco
    SUPERFICIE: "#FFFFFF",  // Blanco
    BORDE: "#E5E7EB"        // Gris claro
  },
  
  DARK_MODE: {
    TEXTO: "#F3F4F6",       // Casi blanco
    TEXTO_SEC: "#D1D5DB",   // Gris claro
    FONDO: "#111827",       // Negro azulado
    SUPERFICIE: "#1F2937",  // Gris oscuro
    BORDE: "#374151"        // Gris más oscuro
  }
};

// ============================================
// SISTEMA DE ESPACIADO
// ============================================

const ESPACIADO = {
  xs: 4,      // Muy pequeño
  sm: 8,      // Pequeño
  md: 12,     // Medio
  lg: 16,     // Grande (más usado)
  xl: 24,     // Muy grande
  xxl: 32     // Extra grande
};

// ============================================
// SISTEMA DE BORDER RADIUS
// ============================================

const BORDES = {
  sm: 4,      // Muy sutiles
  md: 8,      // Botones pequeños
  lg: 12,     // Componentes principales
  xl: 16,     // Cards grandes
  full: 9999  // Circular
};

// ============================================
// SISTEMA DE SOMBRAS
// ============================================

const SOMBRAS = {
  sm: {        // Sombra sutil
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2
  },
  
  md: {        // Sombra media (más usada)
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4
  },
  
  lg: {        // Sombra grande
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8
  }
};

// ============================================
// TIPOGRAFÍA MEJORADA
// ============================================

const TIPOGRAFÍA = {
  TITLE: {
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 40
  },
  
  SUBTITLE: {
    fontSize: 20,
    fontWeight: "700"
  },
  
  DEFAULT: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24
  },
  
  DEFAULT_SEMIBOLD: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 24
  },
  
  SMALL: {
    fontSize: 14,
    fontWeight: "600"
  },
  
  LABEL: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5
  }
};

// ============================================
// EJEMPLOS DE USO EN COMPONENTES
// ============================================

/*
// En cualquier componente:

import { Colors, Spacing, BorderRadius, Shadow } from '../constants/theme';
import { useColorScheme } from 'react-native';

function MiComponente() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;
  
  return (
    <View style={{
      backgroundColor: colors.surface,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.lg,
      borderColor: colors.border,
      borderWidth: 1,
      ...Shadow.md
    }}>
      <Text style={{
        color: colors.text,
        fontSize: 16,
        fontWeight: '600'
      }}>
        Contenido
      </Text>
    </View>
  );
}
*/

// ============================================
// CAMBIOS DE COMPORTAMIENTO
// ============================================

/*
ANTES vs DESPUÉS:

1. BOTONES
   ANTES: Colores fijos, sin feedback
   DESPUÉS: Dinámicos, feedback de presión, iconos

2. CAMPOS INPUT
   ANTES: Bordes grises simples
   DESPUÉS: Bordes dinámicos, mejor contrast

3. CONTAINERS
   ANTES: Sin elevation
   DESPUÉS: Sombras con profundidad

4. TIPOGRAFÍA
   ANTES: Pesos inconsistentes
   DESPUÉS: Sistema de pesos predefinidos

5. ESPACIADO
   ANTES: Valores hardcodeados
   DESPUÉS: Sistema consistente reutilizable

6. TEMAS
   ANTES: Soporte básico
   DESPUÉS: Dark Mode completo en toda la app
*/

// ============================================
// VENTAJAS DEL NUEVO SISTEMA
// ============================================

/*
✓ CONSISTENCIA: Todos los componentes siguen las mismas reglas
✓ MANTENIMIENTO: Cambios globales desde theme.ts
✓ DARK MODE: Soporte nativo automático
✓ ACCESIBILIDAD: Mejor contraste y legibilidad
✓ RENDIMIENTO: Estilos reutilizables
✓ ESCALABILIDAD: Fácil agregar nuevos temas
✓ UX MODERNO: Diseño profesional con feedback visual
✓ DOCUMENTACIÓN: Sistema claro y documentado
*/

export { };

