import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Vehicle } from 'src/app/models/vehicle';
import { VehiclesService } from 'src/app/services/vehicles.service';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-list-vehicle',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './list-vehicle.component.html',
  styleUrls: ['./list-vehicle.component.scss']
})
export class ListVehicleComponent {
  vehicles: Vehicle[] = [];
  loading = true;
  error = '';

  constructor(private vehiclesService: VehiclesService, private router: Router) {}

  ngOnInit(): void {
    this.vehiclesService.getAll().subscribe({
      next: (data) => {
        this.vehicles = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los vehículos';
        this.loading = false;
      }
    });
  }

  deleteVehicle(id?: number): void {
    if (!id) return;
    const ok = confirm('¿Seguro que deseas eliminar este vehículo?');
    if (!ok) return;

    this.vehiclesService.delete(id).subscribe({
      next: () => {
        this.vehicles = this.vehicles.filter(l => l.id !== id);
        alert('Vehículo eliminado correctamente');
      },
      error: () => {
        alert('No se pudo eliminar el vehículo');
      }
    });
  }

  editVehicle(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/vehicles/edit', id]);
    } else {
      console.warn('No hay ID para navegar');
    }
  }

  createVehicle(): void {
    this.router.navigate(['/vehicles/create']);
  }
}
