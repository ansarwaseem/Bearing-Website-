# 🔧 Shamsi Bearings Ltd. - Industrial Bearing Website

A professional, multi-page website for an industrial bearing and components supplier. Built with HTML, CSS, and JavaScript with a responsive design, product filtering, and steel-grey & blue industrial theme.

## 📋 Overview

**Shamsi Bearings Ltd.** is a bearing supplier based in Karachi, Pakistan, specializing in premium bearings from global brands. This website showcases their product catalog, company information, and customer contact options.

### Key Features
- **Multi-page structure** (Home, About, Products, Contact)
- **Responsive design** - works seamlessly on mobile, tablet, and desktop
- **Product filtering system** - filter by origin, bearing type, brand, and model
- **Global brand catalog** - 20+ international bearing brands
- **Industrial theme** - steel grey and blue color scheme
- **Search functionality** - find bearings by model or brand
- **CTA-driven layout** - encourages customer engagement

## 📁 Project Structure

```
Bearing-Website-/
├── index.html              # Home page with stats and brand showcase
├── about.html              # Company information and mission
├── products.html           # Full product catalog with filtering
├── contact.html            # Contact form and information
├── assets/
│   ├── css/
│   │   └── style.css       # Main stylesheet (responsive design)
│   └── js/
│       └── main.js         # JavaScript functionality
└── .vscode/                # VS Code workspace settings
```

## 🎨 Design & Theme

- **Color Palette**: Steel grey (#2d3436, #636e72) + Industrial blue (#0984e3, #2d3436)
- **Typography**: Montserrat (headings) + Poppins (body)
- **Layout**: Container-based, mobile-first responsive grid
- **Icons**: Emoji-based (⚙️, 🔧, 📍, etc.) for visual appeal

## 📦 Product Catalog

### Bearing Types
- Ball Bearings
- Roller / Tapered Bearings
- Needle Bearings
- Thrust Bearings
- Angular Contact
- Mounted Bearings
- Spherical Bearings

### Global Brands
- **Japan**: NSK, NTN, KOYO, NACHI, IKO, EZO
- **Europe**: SKF, FAG, INA
- **USA**: TIMKEN, RHP
- **China**: LQB, HCH, C&U, BEARMAX, F&D
- **Pakistan**: HI-TEC, BENSON

### Pricing Model
Each bearing has a price range with origin-based markup:
- Japan, USA, Other: +20%
- Europe: +25%
- China, Pakistan: +15%

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A local or remote web server (optional for production)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ansarwaseem/Bearing-Website-.git
   cd Bearing-Website-
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

## 🔍 Features Breakdown

### 1. **Home Page** (`index.html`)
- Hero section with call-to-action buttons
- Statistics showcase (680+ models, 22+ brands, etc.)
- Brand showcase grid
- Product origin cards with markup information
- Bearing category browsing
- CTA section for custom solutions

### 2. **Products Page** (`products.html`)
- **Dynamic filtering system**:
  - Filter by bearing origin (Japan, Europe, USA, China, Pakistan)
  - Filter by bearing type
  - Search by model name or brand
- 24+ bearing models with pricing
- Product images and details
- Real-time search functionality
- No results handling

### 3. **About Page** (`about.html`)
- Company history and mission
- Location information
- Contact details
- Service highlights

### 4. **Contact Page** (`contact.html`)
- Contact form (name, email, message)
- Company address
- Phone and email
- Map integration (if included)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All layouts adapt smoothly across device sizes using CSS Flexbox and Grid.

## 🛠️ Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic markup & page structure |
| **CSS3** | Responsive design, animations, grid/flexbox |
| **JavaScript (Vanilla)** | Product filtering, search, interactivity |
| **Google Fonts** | Custom typography (Montserrat, Poppins) |

## 💻 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Update Company Info
Edit the following files to customize company details:
- **Phone/Email**: Update in footer sections across all HTML files
- **Address**: Modify in `index.html`, `about.html`, `contact.html`
- **Branding**: Change logo and colors in `assets/css/style.css`

### Add New Products
In `products.html`, add new entries to the `productsData` array:
```javascript
{
  model: "NEW-MODEL-1234",
  type: "Ball Bearings",
  origin: "Japan",
  brand: "BRAND-NAME",
  minPrice: 500,
  maxPrice: 750,
  image: "URL-TO-IMAGE"
}
```

### Modify Styling
Edit `assets/css/style.css` to:
- Change colors
- Adjust spacing and sizing
- Customize animations
- Modify responsive breakpoints

## 📊 Product Data

The product catalog is stored as a JavaScript array in `products.html`. Each product includes:
- Model name
- Bearing type
- Origin country
- Brand name
- Min/Max price range
- Image URL

## 🎯 Future Enhancements

- Backend database integration for dynamic products
- User authentication & order system
- Payment gateway integration
- Admin panel for inventory management
- Email notification system
- Advanced product comparison
- Customer reviews & ratings
- Multi-language support

## 📝 License

This project is created as a practice portfolio project. Feel free to use it as reference or modify for personal use.

## 👤 Author

**Ansar Waseem**
- GitHub: [@ansarwaseem](https://github.com/ansarwaseem)
- LinkedIn: [Ansar Waseem Shamsi](https://www.linkedin.com/in/ansar-waseem-shamsi/)
- Email: ansarwaseem313@gmail.com

## 🤝 Support

For questions or issues related to this project, please open an issue on GitHub or contact the author directly.

---

**Note**: This is a practice project for learning web development. All product data is sample data for demonstration purposes.
