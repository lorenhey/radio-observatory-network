# radio-observatory-network

[Español](#español) · [English](#english)

---

## Español

Software de coordinación, emparejamiento de capacidades y planificación *store-and-forward* para observatorios radioastronómicos independientes. No es un correlador ni un interferómetro; cada estación evalúa localmente las propuestas según sus límites operativos y políticas antes de ejecutar.

### Estructura

- `src/radio_observatory_network/core/`: modelos de datos (`models.py`), emparejamiento de capacidades (`matcher.py`) y planificador (`scheduler.py`).
- `src/radio_observatory_network/node/`: interfaz de adaptadores de instrumentos (`adapter.py`) y agente local (`agent.py`).
- `src/radio_observatory_network/coordinator/`: API HTTP en FastAPI (`app.py`).
- `src/radio_observatory_network/cli.py`, `simulator.py`: CLI con Typer y simulación sintética de tres estaciones.
- `js/network-engine.js`, `tests/test_network_engine.js`: motor de cálculo posicional/coordinación en JavaScript y suite de pruebas.
- `index.html`, `css/style.css`, `js/app.js`: interfaz web estática local (bilingüe `ES / EN`, sin dependencias externas).

### Requisitos

- Python 3.12 o superior (`uv` o `pip`)
- Node.js (para ejecutar las pruebas de `js/network-engine.js`)

### Uso

Ejecutar la simulación sintética desde CLI:

```bash
uv run python -m radio_observatory_network.cli demo
```

Levantar la API del coordinador localmente:

```bash
uv run uvicorn radio_observatory_network.coordinator.app:app --reload
```

Ejecutar las pruebas del motor JavaScript:

```bash
node tests/test_network_engine.js
```

### Licencia

La obra original de este repositorio está dedicada al dominio público bajo [CC0 1.0 Universal](LICENSE). Las dependencias de Python declaradas en `pyproject.toml` conservan sus licencias originales.

---

## English

Coordination, capability matching, and store-and-forward scheduling software for independent radio observatories. It is neither a correlator nor an interferometer; each station evaluates proposals locally against its own operational limits and policies before executing.

### Structure

- `src/radio_observatory_network/core/`: data models (`models.py`), capability matcher (`matcher.py`), and scheduler (`scheduler.py`).
- `src/radio_observatory_network/node/`: instrument adapter interface (`adapter.py`) and local node agent (`agent.py`).
- `src/radio_observatory_network/coordinator/`: FastAPI HTTP API (`app.py`).
- `src/radio_observatory_network/cli.py`, `simulator.py`: Typer CLI and three-station synthetic simulation.
- `js/network-engine.js`, `tests/test_network_engine.js`: JavaScript positional astrometry and coordination engine with test suite.
- `index.html`, `css/style.css`, `js/app.js`: local static web interface (bilingual `ES / EN`, zero external dependencies).

### Requirements

- Python 3.12 or higher (`uv` or `pip`)
- Node.js (to run the `js/network-engine.js` test suite)

### Usage

Run the synthetic network simulation from the CLI:

```bash
uv run python -m radio_observatory_network.cli demo
```

Start the coordinator API locally:

```bash
uv run uvicorn radio_observatory_network.coordinator.app:app --reload
```

Run the JavaScript engine test suite:

```bash
node tests/test_network_engine.js
```

### License

The original work in this repository is dedicated to the public domain under [CC0 1.0 Universal](LICENSE). Python dependencies declared in `pyproject.toml` retain their original licenses.
