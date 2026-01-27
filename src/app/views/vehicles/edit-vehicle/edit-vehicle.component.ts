import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from 'src/app/services/loading.service';
import { VehiclesService } from 'src/app/services/vehicles.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vehicle } from 'src/app/models/vehicle';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-edit-vehicle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './edit-vehicle.component.html',
  styleUrls: ['./edit-vehicle.component.scss']
})
export class EditVehicleComponent implements OnInit {
  vehicle?: Vehicle;
  loading = true;
  mensajeError: string | null = null;
  mensajeOk: string | null = null;
  vehicleId?: number;

  private fb = inject(FormBuilder);
  private vehiclesService = inject(VehiclesService);
  private loadingService = inject(LoadingService);

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  // Actualización del FormBuilder con los nuevos campos del modelo
  form = this.fb.group({
    patente: ['', [Validators.required]],
    imei: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(15)]], // Validación usual de IMEI
    lat: [0, [Validators.required]],
    lon: [0, [Validators.required]],
    odometro: [0, [Validators.required, Validators.min(0)]],
    descripcion: ['', [Validators.required]],
    dtTracker: ['', [Validators.required]]
  });

  ngOnInit(): void {
    this.vehicleId = Number(this.route.snapshot.paramMap.get('id'));
    
    if (!this.vehicleId) {
      this.mensajeError = 'ID de vehículo inválido';
      this.loading = false;
      return;
    }

    this.vehiclesService.getById(this.vehicleId).subscribe({
      next: (data) => {
        this.vehicle = data;
        this.loading = false;

        // LOGICA DE FORMATEO (Backend String -> Input HTML)
        // El input type="datetime-local" necesita formato "YYYY-MM-DDTHH:mm"
        // Si el backend envía "2026-01-26 14:30:00", reemplazamos el espacio por T.
        const fechaFormateada = data.dtTracker 
          ? data.dtTracker.replace(' ', 'T') 
          : '';

        this.form.patchValue({
          patente: data.patente,
          imei: data.imei,
          lat: data.lat,
          lon: data.lon,
          odometro: data.odometro,
          descripcion: data.descripcion,
          dtTracker: fechaFormateada 
        });
      },
      error: (err) => {
        this.mensajeError = 'No se pudo obtener el vehículo';
        this.loading = false;
        console.error('❌ Error al obtener vehículo por ID:', err);
      }
    });
  }

  onSubmit(): void {
    this.loadingService.show();
    this.mensajeError = null;
    this.mensajeOk = null;

    if (this.form.invalid) {
      this.mensajeError = 'Completa los campos requeridos correctamente';
      this.form.markAllAsTouched();
      this.loadingService.hide();
      return;
    }

    const rawDate = this.form.value.dtTracker || '';
    let dateForBackend = rawDate.replace('T', ' ');

    if (dateForBackend.length === 16) {
        dateForBackend += ':00';
    }

    const payload: Partial<Vehicle> = {
      patente: this.form.value.patente ?? '',
      imei: this.form.value.imei ?? '',
      lat: Number(this.form.value.lat),
      lon: Number(this.form.value.lon),
      odometro: Number(this.form.value.odometro),
      descripcion: this.form.value.descripcion ?? '',
      dtTracker: dateForBackend, // Fecha formateada para el backend
    };

    this.vehiclesService.update(this.vehicleId!, payload).subscribe({
      next: () => {
        this.mensajeOk = 'Vehículo actualizado correctamente';
        
        // Redirigir después de un breve delay para que el usuario vea el mensaje de éxito
        setTimeout(() => {
            this.router.navigate(['/vehicles']);
            this.loadingService.hide();
        }, 1500);
      },
      error: (err) => {
        console.error('Error al actualizar vehículo:', err);
        this.mensajeError = 'Error al actualizar el vehículo';
        this.loadingService.hide();
      }
    });
  }
}