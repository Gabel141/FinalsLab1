import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
title = signal('FINALS LAB1');


studentName = signal('');
studentAge = signal<number | null>(null);
studentCourse = signal('');
studentEmail = signal('');
studentUsername = signal('');
studentPassword = signal('');


students: any[] = [];


constructor(private firestore: Firestore) {
const studentsCollection = collection(this.firestore, 'students');
collectionData(studentsCollection, { idField: 'id' })
.subscribe(data => {
this.students = data; // Assign to array so Angular detects changes
});
}


addStudent() {
const name = this.studentName();
const age = this.studentAge();
const course = this.studentCourse();
const email = this.studentEmail();
const username = this.studentUsername();
const password = this.studentPassword();
if (name && age && course && email && username && password) {
const studentsCollection = collection(this.firestore, 'students');
addDoc(studentsCollection, { name, age, course, email, username, password});
this.studentName.set('');
this.studentAge.set(null);
this.studentCourse.set('');
this.studentEmail.set('');
this.studentUsername.set('');
this.studentPassword.set('');
}
}


deleteStudent(id: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
deleteDoc(studentDoc);
}


updateStudent(id: string, newName: string, newAge: number, newCourse: string, newEmail: string, newUser: string, newPass: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
updateDoc(studentDoc, { name: newName, age: newAge, course: newCourse, email: newEmail, username: newUser, password: newPass });
}
}

