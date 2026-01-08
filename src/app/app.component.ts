import { Component } from '@angular/core';
import { RemainderService } from './remainder.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Remainder {
  text: string;
  time: string; // Format "HH:mm"
}

@Component({
  selector: 'app-root',
  standalone: true, // Fixes TS-992010: required for using 'imports'
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'] // Fixes TS-992008: matches your .scss file
})
export class AppComponent {
  remainders: Remainder[] = [];
  newRemainderText = '';
  newRemainderTime = '';

  constructor(public timeService: RemainderService) { }

  addRemainder() {
    if (this.newRemainderText && this.newRemainderTime) {
      this.remainders.push({
        text: this.newRemainderText,
        time: this.newRemainderTime
      });
      this.newRemainderText = ''; // Removed invalid citation marker
    }
  }

  isPassed(remainderTime: string, current: Date | null): boolean {
    if (!current) return false;
    const [hours, minutes] = remainderTime.split(':').map(Number);
    const rDate = new Date(current);
    rDate.setHours(hours, minutes, 0, 0);
    return current.getTime() > rDate.getTime(); // Removed invalid citation marker
  }
}