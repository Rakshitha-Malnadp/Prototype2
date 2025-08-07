import { Component } from '@angular/core';
import { IncButtonModule, IncIconButtonComponent, IncIconButtonModule } from '@incadea/carbon-components-angular';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [IncIconButtonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss'
})
export class AuthComponent {

}
