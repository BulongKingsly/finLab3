import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';


@Component({
  selector: 'app-relief-distribution',
  imports: [FormsModule],
  templateUrl: './relief-distribution.html',
  styleUrls: ['./relief-distribution.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReliefDistribution {
  title = signal('Relief Distributions');

  private firestore = inject(Firestore);

  date = signal<string>('');
  barangay = signal('');
  numberOfFamilies = signal<number | null>(null);
  reliefItems = signal('');
  distributedBy = signal('');


  reliefs = signal<any[]>([]);


  constructor() {
    const reliefCollection = collection(this.firestore, 'relief_distribution');
    collectionData(reliefCollection, { idField: 'id' })
    .subscribe(data => {
      this.reliefs.set(data);
    });
  }


  addRelief() {
    const date = this.date();
    const barangay = this.barangay();
    const numberOfFamilies = this.numberOfFamilies();
    const reliefItems = this.reliefItems();
    const distributedBy = this.distributedBy();


    if (distributedBy && reliefItems && numberOfFamilies && barangay && date) {
      const reliefsCollection = collection(this.firestore, 'relief_distribution');
      addDoc(reliefsCollection, { distributedBy, reliefItems, numberOfFamilies, barangay, date });
      this.date.set('');
      this.barangay.set('');
      this.numberOfFamilies.set(null);
      this.reliefItems.set('');
      this.distributedBy.set('');
    }
  }


  deleteRelief(id: string) {
    const reliefDoc = doc(this.firestore, `relief_distribution/${id}`);
    deleteDoc(reliefDoc);
  }


  updateRelief(id: string, newDate: string, newBarangay: string, newNumberOfFamilies: number, newReliefItems: string, newDistributedBy: string) {
    const reliefDoc = doc(this.firestore, `relief_distribution/${id}`);
    updateDoc(reliefDoc, { barangay: newBarangay, numberOfFamilies: newNumberOfFamilies, date: newDate, reliefItems: newReliefItems, distributedBy: newDistributedBy });
  }
}
