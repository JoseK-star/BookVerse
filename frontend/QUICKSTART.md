# BookVerse Quick Start Guide

Get BookVerse running in minutes!

## 🚀 Start the Frontend

### Option 1: Using pnpm (Recommended)
```bash
cd /vercel/share/v0-project
pnpm install  # If not already done
pnpm dev
```

### Option 2: Using npm
```bash
npm install
npm run dev
```

### Option 3: Using yarn
```bash
yarn install
yarn dev
```

The dev server will start on **http://localhost:3000** (or 3001 if port 3000 is in use).

## 🌐 Exploring the Frontend

### Landing Page
Visit http://localhost:3000
- View the beautiful hero section
- See feature highlights
- Click "Browse Books" or "Create Account"

### Browse Books
Navigate to http://localhost:3000/browse
- See the book grid (currently showing placeholder data)
- Try the search bar
- Use filters (Price, Language, Rating, Sort)
- Hover over book cards to see interactions

### Book Details
Click any book card from the browse page
- View detailed book information
- See tabs: Overview, Preview, Reviews
- Try the "Add to Cart" and "Wishlist" buttons

### Authentication Pages
- **Login**: http://localhost:3000/auth/login
- **Register**: http://localhost:3000/auth/register

### Shopping Cart
Visit http://localhost:3000/cart
- See empty cart state
- Try "Browse Books" or "Proceed to Checkout"

## 📱 Test Responsiveness

### Desktop
- Open browser DevTools (F12)
- View full-width layout
- See sticky header and footer

### Tablet
- Press Ctrl+Shift+M (or Cmd+Shift+M on Mac)
- Select tablet size (iPad)
- Test responsive layout

### Mobile
- Select mobile size (iPhone 12)
- See single-column layout
- Test mobile menu toggle in header
- Try all interactions on small screen

## 🎨 Design Features to Notice

1. **Premium Dark Theme**
   - Deep black background (#0f0f0f)
   - Gold accent color (#d4af37)
   - Clean, minimal styling

2. **Typography**
   - Bold headings with Inter font
   - Readable body text with proper line-height
   - Proper hierarchy throughout

3. **Interactive Elements**
   - Smooth hover effects on buttons and links
   - Icon buttons in header
   - Wishlist heart toggle
   - Quantity controls in cart

4. **Accessibility**
   - Semantic HTML structure
   - Proper color contrast
   - Keyboard navigation support
   - Screen reader friendly

## 🔌 Understanding Placeholder Data

The current frontend shows placeholder functionality:

```typescript
// API calls are defined but return placeholder data
// Example: When you click "Add to Cart", it logs to console
console.log('Adding book to cart:', bookId);

// In the cart page, items come from component state
const [cartItems, setCartItems] = useState<CartItem[]>([]);
```

## 🔗 Connecting to Django Backend

Once you have Django running:

1. **Start Django**
   ```bash
   cd ../bookverse-backend  # In your Django project
   python manage.py runserver
   ```

2. **Update API URL**
   ```bash
   # Edit .env.local
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

3. **Restart Next.js**
   ```bash
   # Stop dev server (Ctrl+C)
   # Restart with: pnpm dev
   ```

4. **Test Authentication**
   - Visit http://localhost:3000/auth/register
   - Fill in the form
   - Submit and watch for API responses
   - Check browser DevTools Network tab

## 🧪 Testing Component Interactions

### Header Navigation
- [ ] Click logo to go home
- [ ] Click "Browse Books"
- [ ] Click shopping cart icon
- [ ] On mobile: toggle menu button
- [ ] On mobile: tap menu items

### Book Cards
- [ ] Hover to see scale effect
- [ ] Click heart icon to toggle wishlist
- [ ] Click add-to-cart button
- [ ] Click card to view details

### Search & Filters
- [ ] Type in search box
- [ ] Click "Search" button
- [ ] Toggle filters panel
- [ ] Adjust price range
- [ ] Change sort option
- [ ] Click "Clear Filters"

### Auth Pages
- [ ] Fill login form (no validation yet)
- [ ] Click "Sign In"
- [ ] Click forgot password link
- [ ] Go to register page
- [ ] Fill register form
- [ ] Click "Create Account"

### Cart Page
- [ ] See empty state message
- [ ] Click "Browse Books"
- [ ] Click "Proceed to Checkout"

## 📊 Browser DevTools

### Console
- Watch for placeholder function calls
- Check for any TypeScript errors
- See API client logs

### Network
- Monitor API requests (once Django is connected)
- Check response status and data
- Watch for CORS issues

### Elements
- Inspect semantic HTML structure
- Check ARIA attributes
- Verify Tailwind classes are applied

## 🎯 Quick Testing Checklist

### Visual/Design
- [ ] Landing page looks beautiful
- [ ] Dark theme applied throughout
- [ ] Gold accents visible on buttons
- [ ] Footer is sticky to bottom
- [ ] Responsive on mobile/tablet/desktop

### Functionality
- [ ] All pages load without errors
- [ ] Links navigate correctly
- [ ] Buttons are clickable
- [ ] Forms accept input
- [ ] Search bar works
- [ ] Filters toggle on/off

### UX/Polish
- [ ] Smooth animations and transitions
- [ ] Hover effects on interactive elements
- [ ] Loading states visible
- [ ] Error messages display properly
- [ ] Empty states are friendly

### Performance
- [ ] Page loads quickly
- [ ] No layout shift (CLS)
- [ ] Images load properly
- [ ] Responsive to scroll
- [ ] No console errors

## 🐛 Common Issues & Solutions

### "Port 3000 already in use"
```bash
# Use port 3001 automatically, or kill the process
kill -9 $(lsof -ti:3000)
pnpm dev
```

### Styling not applied
```bash
# Clear Next.js cache
rm -rf .next
pnpm dev
```

### Components not rendering
```bash
# Check console for TypeScript errors
# Run type check
pnpm tsc --noEmit
```

### API errors in console
- This is expected! The backend isn't running yet
- Follow "Connecting to Django Backend" section above

## 📚 Files to Explore

### To understand the structure:
- `app/layout.tsx` - Root layout and metadata
- `app/page.tsx` - Landing page
- `components/Header.tsx` - Navigation
- `lib/api/client.ts` - API definitions
- `lib/api/types.ts` - TypeScript types

### To modify styling:
- `app/globals.css` - Theme colors and fonts
- `tailwind.config.ts` - Tailwind configuration
- `components/Header.tsx` - Component-specific styles

## 🚀 Next Steps

1. ✅ **Explore the UI** - Get familiar with the frontend
2. 🔧 **Set up Django backend** - Follow DJANGO_SETUP.md
3. 🔌 **Connect APIs** - Update NEXT_PUBLIC_API_URL
4. 🧪 **Test authentication** - Verify login/register flow
5. 📊 **Test shopping** - Add books to cart, proceed to checkout
6. 💳 **Test payments** - Set up payment gateway testing

## 💡 Tips

- Use browser DevTools for responsive design testing
- Check Network tab to see API calls once Django is connected
- Use React DevTools extension to inspect component props
- Read code comments for implementation details
- Refer to [README.md](./README.md) for comprehensive docs

## 🆘 Need Help?

1. Check [README.md](./README.md) for complete documentation
2. See [DJANGO_SETUP.md](./DJANGO_SETUP.md) for backend setup
3. Review [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) for what's completed
4. Check the plan document: `v0_plans/grand-guide.md`

## 🎉 You're All Set!

The BookVerse frontend is ready to explore. Enjoy testing the beautiful UI, and happy coding! 📚✨
