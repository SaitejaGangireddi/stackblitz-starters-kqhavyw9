import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  // Navigation States
  showDesigner = false;
  showSavePopup = false;

  // Mandatory Fields
  selectedCategory = '';
  selectedReport = '';
  templateName = 'untitled';

  // Table Data (Available Columns)
  keyColumns = [
    { short: 'a1', header: 'PLDATE' },
    { short: 'a2', header: 'INSTRUMENTID' },
    { short: 'a3', header: 'PC_REGION' },
    { short: 'a4', header: 'MSH_LOWEST_LVL' },
    { short: 'a9', header: 'FVCATEGORY' },
    { short: 'a17', header: 'FIRMACT_MINEM' },
    { short: 'a18', header: 'STREET_IC_FLAG' },
    { short: 'a19', header: 'BSCLASS' },
  ];

  // Table Data (System Data)
  systemColumns = [
    { short: 'lm05', header: 'MATURITY_DATE' },
    { short: 'lm06', header: 'PRODUCT' },
    { short: 'lm07', header: 'TICKER' },
    { short: 'lm08', header: 'CALLABLE' },
    { short: 'lm21', header: 'CITI_VOL_3M' },
    { short: 'lm22', header: 'CITI_CON_GRP' },
    { short: 'lm36', header: 'MARKET_FREQ_6M' },
  ];

  // The Preview List (Populates on double click)
  previewColumns: any[] = [];

  // Functions
  openDesigner() {
    this.showDesigner = true;
  }

  isSelectionValid(): boolean {
    return this.selectedCategory !== '' && this.selectedReport !== '';
  }

  addToPreview(item: any) {
    const exists = this.previewColumns.find((p) => p.short === item.short);
    if (!exists) {
      this.previewColumns.push(item);
    }
  }

  togglePopup(state: boolean) {
    this.showSavePopup = state;
  }

  reset() {
    this.previewColumns = [];
    this.selectedCategory = '';
    this.selectedReport = '';
  }
}
