# 🫒 La Solana — aceitunaSimulator

Juego incremental en 2D, ambientado en **Torredelcampo (Jaén)**, sobre la vida de un jornalero durante la campaña de la aceituna. Llegas desde Ceuta con 23 años y una maleta, consigues trabajo en la finca **La Solana** y, campaña a campaña, te ganas un sitio en el pueblo.

Está hecho con **HTML, CSS y JavaScript puro**: sin dependencias, sin librerías y sin necesidad de compilar nada. El mapa se dibuja en un `<canvas>`.

> Juego desarrollado por Pablo Jaén.

---

## ▶️ Cómo jugar

1. Descarga o clona el repositorio.
2. Abre `index.html` en tu navegador (doble clic). No hace falta servidor.
3. Pulsa **NUEVA PARTIDA**.

> Las fuentes (*VT323* y *Nunito*) se cargan desde Google Fonts, así que necesitas conexión a internet para verlas tal cual; sin conexión el juego funciona igual con fuentes del sistema.

### Controles

| Tecla | Acción |
|---|---|
| `W` `A` `S` `D` / flechas | Moverte |
| `E` / `Enter` | Hablar, entrar a edificios, avanzar diálogos |
| `Espacio` | Varear el olivo, descargar en el remolque, interactuar |

Los botones del panel lateral (**Dormir**, **Tienda del pueblo**, **Entregar campaña**) también funcionan con el ratón.

---

## 🎯 Objetivo

Completar **4 campañas** recogiendo la cantidad de aceituna que pide cada una. Con lo que ganas mejoras tus herramientas para rendir más en la siguiente.

| Campaña | Objetivo | Precio/kg | Días orientativos |
|---|---|---|---|
| 1 · El primer día | 120 kg | 0,55 € | 6 |
| 2 · Cogiendo el ritmo | 260 kg | 0,60 € | 7 |
| 3 · Temporada buena | 480 kg | 0,68 € | 8 |
| 4 · La decisión | 750 kg | 0,75 € | 9 |

Si te pasas de los días orientativos no pasa nada: Jesús te deja echar días extra para rematar la campaña.

---

## 🕹️ Mecánicas

- **Recoger aceituna:** acércate a un olivo en la finca y pulsa `Espacio`. Cada golpe suma kilos al saco y gasta energía.
- **Capacidad del saco:** cuando se llena, hay que llevarlo al **remolque** y descargarlo con `E`/`Espacio`. Solo los kilos descargados cuentan para el objetivo.
- **Energía ⚡:** se gasta al varear (menos cuanto mejor es la herramienta). A 0 no puedes seguir y toca dormir.
- **Salud ❤️:** a veces una rama te hace un rasguño. Con la salud baja no puedes varear hasta que te cures.
- **Dormir 🌙:** en el **Cortijo Los Rasillos** o en tu casa del pueblo. Recupera la energía, algo de salud y pasa al día siguiente. Los olivos recuperan parte de su aceituna.
- **Centro de Salud 🩺:** en la plaza, te cura del todo y te devuelve energía.
- **Equipo:** Pablo y Adrián (los hijos de Jesús) te ayudan en la finca, pero cada día pueden faltar.
- **Bar El Macizo 🍺:** una cerveza cuesta 2 €, da un poco de energía… y si abusas, vas contentillo (la pantalla se tambalea). Dormir o ir al centro de salud lo arregla.
- **Entregar campaña 🏁:** al llegar al objetivo, pulsa el botón en la finca para cobrar y ver la escena de cierre.

### 🛠️ Tienda del pueblo

Empiezas con la **Vara de olivo**. Cada herramienta mejora la potencia de cada golpe y/o la capacidad del saco.

| Herramienta | Coste | Potencia | Capacidad |
|---|---|---|---|
| 🥢 Vara de olivo | gratis | 2 | 12 kg |
| 🧺 Saco grande | 120 € | 2 | 28 kg |
| 🪮 Rastrillo | 220 € | 3 | 28 kg |
| ⚡ Vareador eléctrico | 480 € | 5 | 35 kg |
| 🛒 Carretilla | 750 € | 5 | 60 kg |

Se aplica la mejor potencia y la mayor capacidad entre las herramientas que tengas.

---

## 🗺️ Escenarios

| Lugar | Qué hay |
|---|---|
| **Plaza de Torredelcampo** | Punto de partida. Jesús, Javi El Ratón (el alcalde), el Centro de Salud y tu casa |
| **Fuente Nueva** | Enlace entre la plaza, el bar y el camino a la finca |
| **Bar El Macizo** | Cervezas y charla con Pablo y Adrián |
| **Centro de Salud** | Curarse y recuperar energía |
| **Tu casa (pueblo)** | Cama para dormir |
| **Finca La Solana** | Olivos, remolque y zona de trabajo |
| **Cortijo Los Rasillos** | Casa de la finca: cama y descanso |

Para empezar, habla con **Jesús** en la plaza para que te contrate; después baja por la Fuente Nueva hasta la finca.

---

## 📁 Estructura del proyecto

```
aceitunaSimulator/
├── index.html        # Estructura de pantallas: título, intro, juego y final
├── style.css         # Estilos (paleta oliva/tierra), HUD, paneles y overlays
├── game.js           # Toda la lógica: estado, escenas, diálogos, tienda, render en canvas
├── game.backup.js    # Copia de seguridad de una versión anterior de game.js
└── README.md
```

### Cómo está organizado `game.js`

- `CAMPAIGNS` y `TOOLS`: datos de campañas (objetivos, precios, diálogos) y herramientas.
- `state`: estado global de la partida (dinero, energía, salud, día, herramientas, NPCs…).
- Escenas y NPCs: `setupScene`, `makeNpcsForScene`, `enterScene`.
- Interacción y diálogos: `interact`, `talkToNpc`, `showDialogue`.
- Acciones: `tryHarvest`, `tryDeposit`, `sleepAction`, `healAtHealthCenter`, `tryDrinkBeer`.
- Progresión: `openCampaignEnd`, `openShop`, `buyTool`, `triggerEnding`.
- Bucle principal con `requestAnimationFrame` (`update` + `render`).

---

## 🔧 Personalizar el juego

Casi todo el equilibrio está al principio de `game.js`:

- **Dificultad:** cambia `goalKg`, `pricePerKg` y `days` en `CAMPAIGNS`.
- **Herramientas:** edita `cost`, `power` y `capacity` en `TOOLS`.
- **Dinero inicial:** `state.money` (y su copia en `startNewGame`).
- **Historia y diálogos:** los textos de cada campaña están en `intro` y `outro`.

---

## 📝 Notas

- No hay sistema de guardado: la partida se reinicia al recargar la página.
- Los personajes y lugares están inspirados en Torredelcampo y su entorno, con humor y cariño.
