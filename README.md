# radio-observatory-network

Infraestructura federada para coordinar, planificar y operar una red distribuida de observatorios radioastronómicos independientes sin borrar la autonomía local de cada estación.

Sitio estático (GitHub Pages): <https://lorenhey.github.io/radio-observatory-network/>

## Principios fundamentales

1. **El coordinador propone; el nodo decide.** Ningún coordinador remoto puede anular interlocks físicos, alertas meteorológicas, modo mantenimiento ni límites de política local.
2. **Red distribuida ≠ Interferómetro.** La coordinación de observaciones independientes en múltiples sitios no requiere coherencia de fase, oscilador compartido ni correlador VLBI. Las distancias geodésicas entre estaciones se utilizan para evaluar cobertura longitudinal y discriminación de interferencia local (RFI); la coincidencia multi-sitio aporta evidencia de origen no local, pero no demuestra automáticamente origen astronómico.
3. **Operación sin conectividad (Store-and-Forward).** Si se interrumpe Internet o cae el coordinador, las estaciones ejecutan su cola local aceptada, validan calidad (QC) localmente y sincronizan cuando recuperan enlace.
4. **Privacidad de ubicación.** Cada observatorio declara `PUBLIC_EXACT`, `PUBLIC_APPROXIMATE` o `PRIVATE`. Las exportaciones y mapas públicos omiten las coordenadas privadas y las distancias exactas que permitirían trilaterarlas.

## Componentes del repositorio

### Interfaz web estática (`index.html`, `css/style.css`, `js/network-engine.js`, `js/app.js`)

Aplicación estática sin dependencias externas ni CDN (100 % operable offline):

- **Planificador de campañas y emparejamiento explicable:** calcula Fecha Juliana (JD), GMST, LST, ángulo horario y coordenadas horizontales (Alt/Az) para cualquier época UTC y radiofuente, clasificando cada nodo como `MATCH`, `CONDITIONAL` o `NO_MATCH` con motivos explícitos.
- **Soberanía local y ciclo Store-and-Forward:** permite activar o desactivar interlocks meteorológicos, mantenimiento y pérdida de enlace de red por estación para comprobar el rechazo local y la retención en cola (`QUEUED_LOCAL`) hasta la sincronización (`PUBLISHED`).
- **Cobertura longitudinal 24 h y geografía pública:** grafica curvas de elevación de 00 a 24 h UTC para los nodos cuya banda cubre la frecuencia solicitada, muestra la distribución pública de estaciones con el terminador solar real y lista separaciones geodésicas respetando privacidad `PRIVATE`.
- **Manifiesto público JSON:** genera y descarga el manifiesto de campaña redactando coordenadas privadas y redondeando sitios aproximados.

### Núcleo Python y CLI (`src/radio_observatory_network/`)

- `core/models.py`: modelos Pydantic para `Observatory`, `Instrument`, `CapabilityProfile` versionado por época, `ObservationRequest`, `ObservationJob`, `ValidationManifest` y `Campaign`.
- `core/matcher.py`: emparejador explicable de capacidades (`MATCH`, `CONDITIONAL`, `NO_MATCH`).
- `core/scheduler.py`: planificador de cobertura máxima (`MaxCoverageScheduler`).
- `node/adapter.py` y `node/agent.py`: interfaz `InstrumentAdapter` (con `can_execute`), motor de política local (`NodePolicyEngine`) y agente `NodeAgent` con sincronización diferida.
- `coordinator/app.py`: API HTTP base en FastAPI para registro de nodos, campañas, solicitudes y sincronización de jobs.
- `simulator.py` y `cli.py`: demostración sintética de 3 estaciones y CLI con Typer.

## Ejecución y pruebas

```bash
# Pruebas unitarias del motor JavaScript
node tests/test_network_engine.js

# Demostración de la red sintética en Python
uv run python -m radio_observatory_network.cli demo
```

Para inspeccionar la interfaz web localmente sin servidor externo:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

## Licencia — Dominio público (CC0 1.0 Universal)

Toda la obra original contenida en este repositorio (código fuente Python y JavaScript, estilos, HTML, pruebas y documentación) se dedica al dominio público mediante **[CC0 1.0 Universal (CC0-1.0)](https://creativecommons.org/publicdomain/zero/1.0/)**. El texto legal completo se encuentra en [LICENSE](LICENSE).

- **Obra original del repositorio:** dedicada íntegramente a dominio público bajo CC0 1.0 Universal. La interfaz web estática no incluye ni carga bibliotecas, fuentes ni activos de terceros.
- **Dependencias externas de Python:** los paquetes declarados en [pyproject.toml](pyproject.toml) (`fastapi`, `httpx`, `pydantic`, `sqlmodel`, `typer`, `uvicorn` y el backend de compilación `uv_build`) no forman parte de esta obra y conservan sus respectivas licencias originales.
