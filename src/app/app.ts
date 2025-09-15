import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppProps } from './app.props';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App extends AppProps  {

}
