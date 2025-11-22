# تطبيق تنزيل الفيديوهات - Design Guidelines

## Architecture Decisions

### Authentication
**No Auth Required** - This is a utility app with local-first functionality.
- Include a **Settings/Profile screen** with:
  - User-customizable avatar (generate 1 preset avatar with download theme)
  - Display name field
  - App preferences: language (Arabic/English), default quality, default format
  - Storage location preference

### Navigation Structure
**Tab Navigation** (3 tabs):
1. **الرئيسية (Home)** - Main download interface with URL input
2. **التنزيلات (Downloads)** - List of downloaded videos with file management
3. **الإعدادات (Settings)** - App preferences and user profile

### Screen Specifications

#### 1. Home Screen (الرئيسية)
- **Purpose**: Primary download interface where users paste video URLs
- **Layout**:
  - Header: Transparent with app logo/title centered
  - Scrollable content area
  - Safe area: top: headerHeight + Spacing.xl, bottom: tabBarHeight + Spacing.xl
- **Components**:
  - Large text input field with paste button for URL entry
  - Platform indicator badges (YouTube/Instagram/Facebook/TikTok) - auto-detected
  - Video preview card (thumbnail, title, duration) after URL is validated
  - Quality selector (segmented control: 144p, 360p, 720p, 1080p)
  - Format selector (MP4/MP3 toggle buttons)
  - Estimated file size display
  - Primary download button (floating with shadow)
  - Active downloads section showing progress bars

#### 2. Downloads Screen (التنزيلات)
- **Purpose**: View and manage downloaded videos
- **Layout**:
  - Header: Standard with search bar and filter button (right)
  - List view with pull-to-refresh
  - Safe area: top: Spacing.xl, bottom: tabBarHeight + Spacing.xl
- **Components**:
  - Grid/List view toggle
  - Download cards showing: thumbnail, title, platform badge, file size, date
  - Long-press menu: Open, Share, Delete
  - Empty state illustration when no downloads exist

#### 3. Settings Screen (الإعدادات)
- **Purpose**: App configuration and user preferences
- **Layout**:
  - Header: Standard with title "الإعدادات"
  - Scrollable form
  - Safe area: top: Spacing.xl, bottom: tabBarHeight + Spacing.xl
- **Components**:
  - Profile section: avatar, display name
  - Preferences: Default quality dropdown, Default format toggle
  - Storage: Current usage, Clear cache button
  - Language toggle (Arabic/English with RTL support)
  - About section: Version, Privacy policy, Terms

#### 4. Download Progress Modal
- **Purpose**: Show real-time download status
- **Layout**: Native modal with dimmed background
- **Components**:
  - Video thumbnail and title
  - Circular or linear progress indicator with percentage
  - Cancel button
  - Success/error states

## Design System

### RTL Support
- Full RTL (Right-to-Left) support for Arabic interface
- Text alignment: right for Arabic, left for English
- Navigation flows from right to left
- Icons and chevrons flip horizontally

### Color Palette
- **Primary**: #2563EB (Blue) - Download actions, active states
- **Secondary**: #10B981 (Green) - Success states, completed downloads
- **Accent**: #F59E0B (Amber) - In-progress downloads
- **Background**: #FFFFFF (Light), #1F2937 (Dark mode)
- **Surface**: #F3F4F6 (Light), #374151 (Dark mode)
- **Text Primary**: #111827 (Light), #F9FAFB (Dark mode)
- **Text Secondary**: #6B7280
- **Error**: #EF4444
- **Border**: #E5E7EB

### Typography
- **Headings**: SF Pro Display (iOS) / Roboto (Android)
  - H1: 28px, Bold
  - H2: 22px, Semibold
  - H3: 18px, Semibold
- **Body**: SF Pro Text / Roboto
  - Regular: 16px
  - Small: 14px
  - Caption: 12px
- Arabic text should use system Arabic fonts (SF Arabic/Noto Kufi Arabic)

### Visual Design
- **Icons**: Use Feather icons from @expo/vector-icons
  - download, video, music, settings, folder, trash-2, share-2, check-circle, x-circle
- **Floating Download Button**: 
  - shadowOffset: {width: 0, height: 2}
  - shadowOpacity: 0.10
  - shadowRadius: 2
- **Cards**: 12px border radius, subtle border
- **Input Fields**: 8px border radius, clear placeholder text
- **Progress Bars**: 8px height, rounded, with smooth animation
- **Platform Badges**: Small colored pills with platform logos

### Critical Assets
1. **Platform Icons** (4 assets):
   - YouTube icon (red circular)
   - Instagram gradient icon
   - Facebook blue icon
   - TikTok black/white icon
2. **User Avatar** (1 preset):
   - Download-themed avatar (simple illustration of download arrow or folder)
3. **Empty State Illustration**:
   - Folder with download arrow - for empty downloads list

### Interaction Design
- **URL Input**: Auto-focus on screen load, paste shortcut button
- **Download Button**: Disabled state when no valid URL, haptic feedback on press
- **Download Cards**: Swipe actions (delete, share), press to open file
- **Progress Indicators**: Smooth animations (60fps), real-time percentage updates
- **Error States**: Toast notifications for invalid URLs or download failures
- **Success States**: Checkmark animation + haptic on completion

### Accessibility
- VoiceOver/TalkBack support for all interactive elements
- Sufficient color contrast (WCAG AA minimum)
- Touch targets: minimum 44x44px
- Descriptive labels for all buttons and inputs in Arabic
- Support for Dynamic Type/Font Scaling
- Clear focus indicators for keyboard navigation