import { Component, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class Modal {
  onClose = output<boolean>();

  handleCloseModal() {
    this.onClose.emit(false);
  }

  handleSubmit() {
    
  }
}
