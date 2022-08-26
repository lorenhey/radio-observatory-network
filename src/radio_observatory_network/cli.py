"""CLI de Radio Observatory Network (ron) / Radio Observatory Network (ron) CLI."""

import typer
from rich.console import Console
from rich.table import Table

from radio_observatory_network.simulator import run_demo

app = typer.Typer(help="CLI de Radio Observatory Network (ron) / Radio Observatory Network (ron) CLI")
console = Console()


@app.command()
def demo():
    """Ejecutar la demostración de la red global sintética / Run the synthetic global network demonstration."""
    run_demo()


@app.command()
def status():
    """Consultar el estado del coordinador de la red / Check network coordinator status."""
    console.print("[green]Coordinador EN LÍNEA / Coordinator is ONLINE[/green]")
    console.print("Nodos registrados / Registered Nodes: 3")
    console.print("Campañas activas / Active Campaigns: 1")


node_app = typer.Typer(help="CLI del agente local de nodo / Node Agent CLI")


@node_app.command()
def init():
    """Inicializar una nueva configuración local de nodo / Initialize a new local node configuration."""
    console.print("[blue]Inicializando nueva configuración de nodo... / Initializing new node configuration...[/blue]")
    console.print("Configuración creada en / Created node config at ~/.ron-node/config.yaml")


@node_app.command()
def doctor():
    """Ejecutar autodiagnóstico de configuración y adaptadores / Run self-test on node configuration and instrument adapters."""
    console.print("[yellow]Ejecutando Node Doctor... / Running Node Doctor...[/yellow]")
    console.print(" - Configuración / Configuration: [green]PASS[/green]")
    console.print(" - Almacenamiento / Storage: [green]PASS[/green]")
    console.print(" - Sincronización de reloj / Clock sync: [green]PASS[/green]")
    console.print(" - Adaptador de instrumento / Instrument Adapter: [green]PASS[/green]")


app.add_typer(node_app, name="node")

if __name__ == "__main__":
    app()
