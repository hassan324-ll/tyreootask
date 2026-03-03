import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-job',
  standalone: true,
  templateUrl: './book-job.html',
  styleUrls: ['./book-job.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class BookJob implements OnInit {

  jobForm!: FormGroup;
  selectedParts: Set<string> = new Set();

  partsMap: any = {
    'tyre-front-left': 'Front Left Tyre',
    'tyre-front-right': 'Front Right Tyre',
    'tyre-rear-left': 'Rear Left Tyre',
    'tyre-rare-right': 'Rear Right Tyre',
    'bonnet': 'Bonnet',
    'frontbumper': 'Front Bumper',
    'rare-bumper': 'Rear Bumper',
    'door-left': 'Left Door',
    'doors-right': 'Right Door',
    'windows-left': 'Left Windows',
    'windows-right': 'Right Windows'
  };

  constructor(private fb: FormBuilder) {
    console.log('BookJob component initialized');
  }

  ngOnInit(): void {
    this.jobForm = this.fb.group({
      registration: [''],
      workRequired: [''],
      tracking: [''],
      components: [''],
      notes: ['']
    });
    console.log('JobForm created:', this.jobForm);
  }


  togglePart(element: any, id: string) {
    const partName = this.partsMap[id] ?? id;

    if (this.selectedParts.has(partName)) {
      this.selectedParts.delete(partName);
      element.classList.remove('selected');
    } else {
      this.selectedParts.add(partName);
      element.classList.add('selected');
    }

    this.jobForm.patchValue({
      workRequired: Array.from(this.selectedParts).join(', '
    )});
  }
  onInputClick(event: MouseEvent): void {
    console.log('Input click detected:', event);
    const input = event.target as HTMLInputElement;
    input.focus();
  }
  submit(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.jobForm.value,
      selectedParts: Array.from(this.selectedParts)
    };

    // placeholder — currently logs to console; replace with API call as needed
    console.log('Book job submit:', payload);

    // keep UX snappy — you can reset the form or show a confirmation here
    // this.jobForm.reset();
  }

}
