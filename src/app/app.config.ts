import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), 
    provideFirebaseApp(() => initializeApp({ projectId: "appdev-part1", appId: "1:557426550210:web:bc6c34a58e68265ab2e25b", storageBucket: "appdev-part1.firebasestorage.app", apiKey: "AIzaSyDE91fgIvq91NlRkb4u_KyjrIck2rGwxeA", authDomain: "appdev-part1.firebaseapp.com", messagingSenderId: "557426550210"})), provideFirestore(() => getFirestore())
  ]
};
