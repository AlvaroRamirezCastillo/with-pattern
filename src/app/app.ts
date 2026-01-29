import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoggerService } from './with-pattern/logger';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('with-pattern');
  private readonly logger = inject(LoggerService);

  ngOnInit(): void {
    this.logger.log('alvaro');
  }
}
