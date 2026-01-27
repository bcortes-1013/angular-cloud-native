import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehiclesService } from 'src/app/services/vehicles.service';
import { LoadingService } from 'src/app/services/loading.service';
import { RouterModule } from '@angular/router';
import { Vehicle } from 'src/app/models/vehicle';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-create-vehicle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './create-vehicle.component.html',
  styleUrls: ['./create-vehicle.component.scss']
})
export class CreateVehicleComponent {
  private fb = inject(FormBuilder);
  private vehiclesService = inject(VehiclesService);
  private loadingService = inject(LoadingService);

  mensajeError: string | null = null;
  mensajeOk: string | null = null;
  cargando = false;

  // Definición del formulario con los nuevos campos
  form = this.fb.group({
    patente: ['', [Validators.required]],
    imei: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(15)]],
    lat: ['', [Validators.required]], // Inicializo vacío para que no aparezca un '0'
    lon: ['', [Validators.required]],
    odometro: [0, [Validators.required, Validators.min(0)]],
    descripcion: ['', [Validators.required]],
    dtTracker: ['', [Validators.required]] // Input type="datetime-local"
  });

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

    this.cargando = true;

    const formValues = this.form.value;

    let dateForBackend = '';
    if (formValues.dtTracker) {
        dateForBackend = formValues.dtTracker.replace('T', ' ');
        
        if (dateForBackend.length === 16) {
            dateForBackend += ':00';
        }
    }

    const payload: Vehicle = {
      patente: formValues.patente ?? '',
      imei: formValues.imei ?? '',
      lat: Number(formValues.lat),
      lon: Number(formValues.lon),
      odometro: Number(formValues.odometro),
      descripcion: formValues.descripcion ?? '',
      dtTracker: dateForBackend
    };

    this.vehiclesService.create(payload).subscribe({
      next: (vehicle) => {
        this.cargando = false;
        this.mensajeOk = `Se ha registrado el vehículo ${vehicle.patente} exitosamente`;
        
        this.form.reset();
        this.form.patchValue({ odometro: 0 }); 
        
        this.loadingService.hide();
      },
      error: (err) => {
        this.cargando = false;
        console.error('Error en registro', err);
        this.mensajeError = 'No fue posible registrar el vehículo. Verifique que la patente o IMEI no estén repetidos.';
        this.loadingService.hide();
      }
    });
  }
}