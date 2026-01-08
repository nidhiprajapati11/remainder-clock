import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RemainderService {
  private timeSource = new BehaviorSubject<Date>(new Date());
  currentTime$ = this.timeSource.asObservable();
  
  private timerSubscription?: Subscription;
  private isFastMode = false;

  constructor() {
    this.startClock(1000); 
  }

  toggleFastMode() {
    this.isFastMode = !this.isFastMode;
    this.timerSubscription?.unsubscribe();
    // Normal: 1000ms, Fast: 1s real time = 1 min game time (1000ms / 60)
    const speed = this.isFastMode ? 16.67 : 1000; 
    this.startClock(speed);
  }

  private startClock(speed: number) {
    this.timerSubscription = interval(speed).subscribe(() => {
      const nextTime = new Date(this.timeSource.value);
      if (this.isFastMode) {
        nextTime.setMinutes(nextTime.getMinutes() + 1);
      } else {
        nextTime.setSeconds(nextTime.getSeconds() + 1);
      }
      this.timeSource.next(nextTime);
    });
  }
}