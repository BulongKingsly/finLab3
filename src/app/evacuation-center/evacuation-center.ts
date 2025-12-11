import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';


@Component({
  selector: 'app-evacuation-center',
  imports: [FormsModule],
  templateUrl: './evacuation-center.html',
  styleUrls: ['./evacuation-center.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EvacuationCenter {
  title = signal('Evacuation Center');

  private firestore = inject(Firestore);

  centerName = signal('');
  barangay = signal('');
  capacity = signal<number | null>(null);
  currentPopulation = signal<number | null>(null);
  status = signal('');


  evacuations = signal<any[]>([]);


  constructor() {
    const evacuationsCollection = collection(this.firestore, 'evacuation_centers');
    collectionData(evacuationsCollection, { idField: 'id' })
    .subscribe(data => {
      this.evacuations.set(data);
    });
  }


  addEvacuation() {
    const centerName = this.centerName();
    const barangay = this.barangay();
    const capacity = this.capacity();
    const currentPopulation = this.currentPopulation();
    const status = this.status();


    if (centerName && barangay && capacity && currentPopulation && status) {
      const evacuationsCollection = collection(this.firestore, 'evacuation_centers');
      addDoc(evacuationsCollection, { centerName, barangay, capacity, currentPopulation, status });
      this.centerName.set('');
      this.barangay.set('');
      this.capacity.set(null);
      this.currentPopulation.set(null);
      this.status.set('');
    }
  }


  deleteEvacuation(id: string) {
    const evacuationDoc = doc(this.firestore, `evacuation_centers/${id}`);
    deleteDoc(evacuationDoc);
  }


  updateEvacuation(id: string, newCenterName: string, newBarangay: string, newCapacity: number, newPopulation: number, newStatus: string) {
    const evacuationDoc = doc(this.firestore, `evacuation_centers/${id}`);
    updateDoc(evacuationDoc, { centerName: newCenterName, barangay: newBarangay, capacity: newCapacity, currentPopulation: newPopulation, status: newStatus });
  }
}
