import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, catchError, forkJoin, Observable, finalize, of, switchMap, tap } from 'rxjs';
import { RentalState, RentalResource } from '../models/rental.models';
import { RentalApiService } from '../services/rental-api.service';
@Injectable({ providedIn: 'root' })
export class RentalStore {
    private readonly api = inject(RentalApiService);
    private readonly state = new BehaviorSubject<RentalState>({ 
        equipment: [], 
        bookings: [] 
    });
    private readonly error = new BehaviorSubject('');
    private readonly busy = new BehaviorSubject(false);
    readonly state$ = this.state.asObservable();
    readonly error$ = this.error.asObservable();
    readonly busy$ = this.busy.asObservable();
    private fetch() { 
        return forkJoin({ 
            equipment: this.api.equipment().pipe(catchError(error => {
                this.reportFailure('Equipment', error);
                return of(null);
            })),
            bookings: this.api.bookings().pipe(catchError(error => {
                this.reportFailure('Bookings', error);
                return of(null);
            }))
        }).pipe(tap(({ equipment, bookings }) => {
            const state = { ...this.state.value };
            if (equipment !== null) state.equipment = equipment;
            if (bookings !== null) state.bookings = bookings;
            this.state.next(state);
        }));
    }
    private reportFailure(resource: string, error: unknown) {
        const message = error instanceof HttpErrorResponse
            ? error.error?.message || error.message
            : 'Request failed. Check the server and try again.';
        const failure = `${resource} request failed: ${message}`;
        this.error.next(this.error.value ? `${this.error.value} ${failure}` : failure);
    }
    private run(request: Observable<unknown>) { 
        if (this.busy.value) 
            return; 
        this.error.next(''); 
        this.busy.next(true); 
        request.pipe(finalize(() => this.busy.next(false))).subscribe({ 
            error: e => this.error.next(e.error?.message || 'Request failed. Check the server and try again.') 
        }); 
    }
    load() { 
        this.run(this.fetch()); 
    }
    write(path: RentalResource, id: number | null, body: unknown, done: () => void) { 
        this.run(this.api.save(path, id, body).pipe(tap(() => done()), switchMap(() => this.fetch()))); 
    }
    remove(path: RentalResource, id: number) { 
        this.run(this.api.remove(path, id).pipe(switchMap(() => this.fetch()))); }
}
