import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Recipe } from "./recipe/recipe";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Recipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tastybyte-fe');
}
