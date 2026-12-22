# RehabPro 180 · Rehabilitación de Cadera, Rodilla y Marcha

> **Aviso clínico:** Esta aplicación es una guía educativa y de acompañamiento de ejercicio terapéutico. **No sustituye la valoración ni el seguimiento de un profesional sanitario.** Ante dolor agudo o punzante, pinzamiento inguinal, bloqueo articular, inflamación o dolor nocturno, detén la sesión y consulta con tu médico o fisioterapeuta.

PWA profesional, moderna, futurista y 100% responsive en español, diseñada para el perfil de **Rubén Araico** (`Araico77`), orientada a un programa progresivo de **6 meses (24 semanas / 180 días)** de rehabilitación de cadera y rodilla derechas, fortalecimiento funcional y reeducación de la marcha.

---

## Características principales

- **1.305 ejercicios clínicos únicos** (`src/data/exercises.js` + `src/data/importedExercisesRaw.js`), integrando la base clínica de 522 variantes + el pack completo de **783 ejercicios** de Rubén Araico (0 duplicados, validado con `npm run validate:data`).
- **Generador de sesiones estructuradas de 20 minutos** (`src/lib/sessionGenerator.js` + pestaña **20 Min**): crea al instante rutinas calibradas a ~20:00 min en **4 bloques fisioterapéuticos** (Movilidad → Activación → Fuerza → Vuelta a la Calma), con 6 enfoques clínicos, filtro de material, intercambio individual de ejercicios y lanzamiento directo en el Entrenador en Vivo.
- **Ilustraciones anatómicas explicativas** (`src/components/ExerciseDiagramSVG.jsx`): dibujos anatómicos con volumen muscular, pierna activa resaltada, silueta inicial punteada, flechas curvas de trayectoria, equipamiento visible (TRX, miniband, pelota de tenis/cacahuete, toalla, silla, libro/escalón) y pie técnico en español.
- **Plan progresivo de 180 días** (`src/data/plan.js`):
  - **Fase 1 (Meses 1–2 · Días 1–60):** Alivio y activación.
  - **Fase 2 (Meses 3–4 · Días 61–120):** Estabilidad y fuerza base (gomas, minibands y TRX).
  - **Fase 3 (Meses 5–6 · Días 121–180):** Potencia funcional y marcha eficiente (TRX avanzado, lastres ligeros, CARs, bisagra de cadera, toalla deslizante, zigzag).
  - Incluye descansos activos semanales y **6 evaluaciones mensuales** (días 30, 60, 90, 120, 150 y 180).
- **Check-in de dolor EVA (0–10)** pre y post sesión en cadera y rodilla derechas:
  - `0–3` Verde: continuar con el plan.
  - `4–5` Ámbar: modo adaptado automático (-25% a -30% rango/carga y sugerencia de regresión).
  - `6–10` Rojo: descansar y consultar.
  - **Regla de progresión semanal:** solo recomienda avanzar cuando el EVA medio semanal es ≤ 3.
- **Entrenador en Vivo (Workout Player):**
  - Cronómetro total + temporizador de serie y descanso con botones grandes (`+15 s`, `Pausar`, `Reiniciar`, `Anterior`, `Siguiente`).
  - **Modo bilateral automático:** `Pierna derecha → transición 5 s → Pierna izquierda` (con opción de invertir a `Lado sano primero: Izq → Der`).
  - **Audio 100% Web Audio API** sin archivos externos (`Clásico gimnasio`, `Campana de boxeo`, `Silenciar`), volumen y prueba de sonido.
  - **Voz en español (`es-ES`)** mediante Web Speech API.
  - Indicador animado de tempo y respiración, **Wake Lock API** (pantalla activa) y **modo pantalla completa**.
- **Reeducación de la marcha** (`src/data/gait.js`): 5 pilares posturales con diagramas técnicos SVG y 4 mini-rutinas guiadas.
- **PWA offline + Respaldo local:** instalable en móvil/escritorio, datos aislados en `localStorage` (`src/lib/storage.js`) con exportación e importación en JSON.
- **Accesibilidad WCAG 2.2 AA:** alto contraste, modo oscuro por defecto + modo claro, foco visible, navegación por teclado, atributos ARIA y respeto de `prefers-reduced-motion`.

---

## Estructura del proyecto

```text
rehab-cadera-rodilla/
├── .github/workflows/deploy.yml     # Despliegue automático a GitHub Pages
├── public/
│   ├── favicon.svg
│   ├── 404.html                     # Fallback SPA para GitHub Pages
│   └── icons/                       # Iconos PWA (192, 512, maskable)
├── scripts/
│   └── validate-data.mjs            # Validación automática de IDs, campos y 180 días
├── src/
│   ├── components/
│   │   ├── ClinicalDisclaimer.jsx
│   │   ├── ConfettiBurst.jsx
│   │   ├── EvaChart.jsx
│   │   ├── EvaCheckInModal.jsx
│   │   ├── ExerciseDetailModal.jsx
│   │   ├── ExerciseDiagramSVG.jsx   # Diagramas SVG técnicos por paso
│   │   ├── GaitDiagramSVG.jsx       # Diagramas SVG biomecánicos de marcha
│   │   ├── Layout.jsx
│   │   ├── ProgressRing.jsx
│   │   └── WorkoutPlayer.jsx
│   ├── data/
│   │   ├── exercises.js             # 522 ejercicios clínicos únicos
│   │   ├── gait.js                  # Reeducación de la marcha + mini-rutinas
│   │   └── plan.js                  # Plan de 180 días y evaluaciones mensuales
│   ├── hooks/
│   │   ├── useAppState.js
│   │   ├── useInstallPrompt.js
│   │   └── useWakeLock.js
│   ├── lib/
│   │   ├── audio.js                 # Sintetizador Web Audio API
│   │   ├── progression.js           # Semáforo EVA, progresión, XP e insignias
│   │   ├── speech.js                # Voz es-ES (Web Speech API)
│   │   └── storage.js               # Capa aislada localStorage + JSON
│   ├── pages/
│   │   ├── CalendarPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── GaitPage.jsx
│   │   ├── LibraryPage.jsx
│   │   ├── ProgressPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── WorkoutPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── PROMPTS_IMAGENES.md              # Prompts de fotografías opcionales
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Ejecución en local

Requisitos: **Node.js 20+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Validar la base de datos clínica (522 ejercicios + 180 días + 0 duplicados)
npm run validate:data

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Compilar versión de producción (puedes sobrescribir VITE_BASE si cambias el nombre del repo)
npm run build
npm run preview
```

---

## Despliegue paso a paso en GitHub Pages (`Araico77`)

1. **Repositorio en GitHub**
   - Cuenta: `https://github.com/Araico77`
   - Repositorio: `https://github.com/Araico77/rehab-cadera-rodilla`

2. **Inicializar Git y subir el código a la rama `main`**
   Ejecuta en la carpeta raíz del proyecto:

   ```bash
   git init
   git add .
   git commit -m "feat: RehabPro 180 PWA completa para Rubén Araico"
   git branch -M main
   git remote add origin https://github.com/Araico77/rehab-cadera-rodilla.git
   git push -u origin main
   ```

3. **Activar GitHub Pages con GitHub Actions**
   - En tu repositorio de GitHub ve a **Settings → Pages**.
   - En **Build and deployment → Source**, selecciona **GitHub Actions**.
   - En la pestaña **Actions** se ejecuta automáticamente **Deploy RehabPro 180 to GitHub Pages** (instala dependencias, ejecuta `npm run validate:data`, compila con `VITE_BASE=/rehab-cadera-rodilla/` y despliega).

4. **URL final publicada**
   ```text
   https://araico77.github.io/rehab-cadera-rodilla/
   ```

5. **Instalar como app en el móvil**
   - Abre la URL en Chrome (Android) o Safari (iOS).
   - Pulsa el botón **Instalar app** en la barra superior (Android/Desktop) o **Compartir → Añadir a pantalla de inicio** (iOS). Funcionará incluso sin conexión.

---

## Solución de problemas frecuentes

### 1. Pantalla en blanco tras desplegar en GitHub Pages
- **Causa:** El valor `base` de Vite no coincide con el nombre del repositorio (`/nombre-repo/`).
- **Solución:**
  - En GitHub Actions, `.github/workflows/deploy.yml` inyecta automáticamente `VITE_BASE: /${{ github.event.repository.name }}/`.
  - Si compilas a mano para otro nombre de repo, ejecuta:
    - En PowerShell: `$env:VITE_BASE="/tu-repo/"; npm run build`
    - En Linux/macOS: `VITE_BASE=/tu-repo/ npm run build`
  - O edita el valor por defecto en `vite.config.js`.

### 2. Errores 404 al recargar rutas
- **Solución ya integrada:** La navegación de RehabPro 180 utiliza rutas basadas en hash (`#/workout`, `#/calendar`, `#/library`, `#/gait`, `#/progress`), que nunca producen 404 en GitHub Pages al recargar. Además se incluye `public/404.html` como red de seguridad.

### 3. No veo una actualización reciente (caché del Service Worker)
- Cierra completamente las pestañas de la PWA y vuelve a abrirla, o pulsa recarga forzada (`Ctrl + Shift + R`). El plugin `vite-plugin-pwa` está configurado con `registerType: 'autoUpdate'` para actualizar en segundo plano.

### 4. Sin sonido en el móvil al iniciar el temporizador
- Los navegadores móviles bloquean Web Audio hasta la primera interacción táctil. Pulsa **Probar sonido** o **Comenzar sesión ahora** y verifica que el interruptor de silencio físico del móvil esté desactivado.
