import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

export interface BreadcrumbItem {
  label: string;
  route?: string;
  isActive?: boolean;
}

@Component({
  selector: 'app-navigation-breadcrumb',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule
  ],
  templateUrl: './navigation-breadcrumb.component.html',
  styleUrls: ['./navigation-breadcrumb.component.scss']
})
export class NavigationBreadcrumbComponent {
  @Input() backButtonText: string = 'Back to Dashboard';
  @Input() breadcrumbItems: BreadcrumbItem[] = [];
  @Input() showBackButton: boolean = true;
  
  @Output() backClick = new EventEmitter<void>();
  @Output() breadcrumbClick = new EventEmitter<BreadcrumbItem>();

  isMobile: boolean = false;

  ngOnInit(): void {
    this.checkMobile();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkMobile();
  }

  private checkMobile(): void {
    this.isMobile = window.innerWidth <= 768;
  }

  onBackButtonClick(): void {
    this.backClick.emit();
  }

  onBreadcrumbItemClick(item: BreadcrumbItem): void {
    if (item.route && !item.isActive) {
      this.breadcrumbClick.emit(item);
    }
  }
}
