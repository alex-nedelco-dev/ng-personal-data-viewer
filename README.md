# Personal Data Viewer

A modern Angular application for viewing and managing personal data with a focus on PII (Personally Identifiable Information) tracking and data source management.

## 🚀 Features

- **Dashboard View**: Overview of all persons with statistics and filtering capabilities
- **Person Details**: Detailed view of individual person data including PII items and data sources
- **Advanced Filtering**: Multi-select filters for PII types and text search functionality
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Modern UI**: Built with PrimeNG components and custom styling
- **Data Visualization**: Color-coded PII tags and statistics cards

## 🛠️ Tech Stack

- **Angular 20+**: Latest Angular framework with standalone components
- **PrimeNG**: UI component library for modern interfaces
- **TypeScript**: Type-safe development
- **SCSS**: Advanced styling with BEM methodology
- **RxJS**: Reactive programming for data handling

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher) or **yarn**
- **Angular CLI** (v20 or higher)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd personal-data-viewer
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Install Angular CLI (if not already installed)

```bash
npm install -g @angular/cli
# or
yarn global add @angular/cli
```

### 4. Run the Development Server

```bash
ng serve
# or
npm start
# or
yarn start
```

The application will be available at `http://localhost:4200/`

## 🏗️ Build for Production

```bash
ng build --configuration production
# or
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory.

## 📁 Project Structure

```
src/
├── app/
│   ├── features/
│   │   └── persons/
│   │       ├── components/
│   │       │   ├── dashboard/
│   │       │   └── person-details/
│   │       ├── persons.module.ts
│   │       └── persons-routing.module.ts
│   ├── shared/
│   │   ├── components/
│   │   │   ├── data-display-card/
│   │   │   ├── navigation-breadcrumb/
│   │   │   ├── person-card/
│   │   │   ├── person-profile-card/
│   │   │   ├── stat-card/
│   │   │   └── table-cell/
│   │   ├── models/
│   │   │   └── person.model.ts
│   │   ├── services/
│   │   │   ├── person.service.ts
│   │   │   └── utils.service.ts
│   │   └── shared.module.ts
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   └── app.component.*
├── assets/
│   └── data/
│       └── piis.json
└── styles.scss
```

## 🎨 Key Components

### Dashboard Component
- Displays a table of all persons
- Statistics overview (Total Persons, Total PII Items, Average Data Sources)
- Advanced filtering with multi-select and text search
- Responsive design with horizontal scroll on mobile

### Person Details Component
- Detailed view of individual person data
- PII items organized by type with color-coded tags
- Data sources grouped by category
- Copy-to-clipboard functionality for PII values

### Shared Components
- **DataDisplayCard**: Reusable card for displaying structured data
- **StatCard**: Statistics display component
- **NavigationBreadcrumb**: Navigation with back button
- **PersonProfileCard**: Person profile with statistics
- **TableCell**: Dynamic table cell renderer

## 🔧 Configuration

### Table Columns
Column configuration is managed in `table-columns.config.ts`:

```typescript
export const PERSONS_TABLE_COLUMNS: TableColumnConfig[] = [
  {
    field: 'name',
    header: 'Name',
    width: '200px',
    filterType: 'text',
    // ... other properties
  },
  // ... other columns
];
```

### Data Source
The application uses JSON data from `assets/data/piis.json`. The data structure includes:

```typescript
interface Person {
  id: number;
  name: string;
  pii: Record<string, string[]>;
  dataSources: DataSources;
}
```

## 📱 Responsive Design

- **Desktop**: Fixed table layout with percentage-based column widths
- **Mobile**: Horizontal scroll with minimum column widths to prevent overlap
- **Breakpoint**: 768px for mobile/desktop switching

## 🎯 Features in Detail

### Filtering System
- **Global Search**: Search across name and PII fields
- **Column Filters**: Text input for names, multi-select for PII types
- **Real-time Updates**: Filters apply immediately as you type/select

### PII Management
- **Color-coded Tags**: Different colors for different PII types
- **Severity Levels**: Visual indication of PII sensitivity
- **Copy Functionality**: Easy copying of PII values

### Statistics
- **Real-time Calculations**: Statistics update based on filtered data
- **Visual Cards**: Clean display of key metrics
- **Responsive Layout**: Adapts to screen size

## 🚀 Development

### Running Tests

```bash
ng test
# or
npm test
# or
yarn test
```

### Code Linting

```bash
ng lint
# or
npm run lint
# or
yarn lint
```

### Building for Different Environments

```bash
# Development build
ng build --configuration development

# Production build
ng build --configuration production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

## 🔮 Future Enhancements

- [ ] Data export functionality (CSV, PDF)
- [ ] Advanced analytics and reporting
- [ ] User authentication and authorization
- [ ] Real-time data updates
- [ ] Dark mode theme
- [ ] Accessibility improvements (WCAG compliance)
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline setup

## 📊 Performance Considerations

- Lazy loading for feature modules
- OnPush change detection strategy
- Efficient data filtering and pagination
- Optimized bundle size with tree shaking
- Responsive images and assets

---

**Built with ❤️ using Angular and PrimeNG**