import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';


@Component({
  selector: 'app-incident-report',
  imports: [FormsModule],
  templateUrl: './incident-report.html',
  styleUrls: ['./incident-report.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IncidentReport {
  title = signal('Incident Report Record');

  private firestore = inject(Firestore);

  date = signal<string>('');
  location = signal('');
  incidentType = signal('');
  damageLevel = signal('');
  remarks = signal('');


  incidents = signal<any[]>([]);


  constructor() {
    const incidentsCollection = collection(this.firestore, 'disaster_incidents');
    collectionData(incidentsCollection, { idField: 'id' })
    .subscribe(data => {
      this.incidents.set(data);
    });
  }


  addIncident() {
    const date = this.date();
    const location = this.location();
    const incidentType = this.incidentType();
    const damageLevel = this.damageLevel();
    const remarks = this.remarks();


    if (remarks && damageLevel && incidentType && location && date) {
      const incidentsCollection = collection(this.firestore, 'disaster_incidents');
      addDoc(incidentsCollection, { remarks, damageLevel, incidentType, location, date });
      this.date.set('');
      this.location.set('');
      this.incidentType.set('');
      this.damageLevel.set('');
      this.remarks.set('');
    }
  }


  deleteIncident(id: string) {
    const incidentDoc = doc(this.firestore, `disaster_incidents/${id}`);
    deleteDoc(incidentDoc);
  }


  updateIncident(id: string, newDate: string, newLocation: string, newIncidentType: string, newDamageLevel: string, newRemarks: string) {
    const incidentDoc = doc(this.firestore, `disaster_incidents/${id}`);
    updateDoc(incidentDoc, { date: newDate, location: newLocation, incidentType: newIncidentType, damageLevel: newDamageLevel, remarks: newRemarks });
  }
}
