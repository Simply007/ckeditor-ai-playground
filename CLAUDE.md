# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a CKEditor 5 demo application featuring a document editor with an integrated AI assistant. The application showcases CKEditor 5's premium features including AI capabilities, image optimization via Uploadcare, spell checking, and document export functionality. It provides a multi-document management system with a draggable/dockable AI chat interface.

## Development Commands

### Setup
```bash
# Install dependencies
npm install

# Configure environment variables (required for premium features)
cp .env.template .env
# Edit .env and add your license keys:
# - VITE_CKEDITOR_LICENSE_KEY (use 'GPL' for open-source features only)
# - VITE_WEB_SPELL_CHECKER_LICENSE_KEY (optional)
# - VITE_UPLOADCARE_PUBKEY (optional)
# - VITE_CLOUD_SERVICES_TOKEN_URL (optional)
# - VITE_CLOUD_SERVICES_WEBSOCKET_URL (optional)
```

### Running the Application
```bash
# Start development server with auto-open in browser
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

### Technology Stack
- **Build Tool**: Vite (ESM-based)
- **Editor**: CKEditor 5 (Classic Editor)
- **Premium Features**: ckeditor5-premium-features package
- **Storage**: localStorage for document persistence
- **Styling**: Vanilla CSS with custom properties

### Key Components

#### Document Management System (lines 33-300)
- Multi-document interface with localStorage persistence
- Functions: `initializeDocuments()`, `getDocuments()`, `saveDocuments()`, `createDocument()`, `updateDocument()`, `deleteDocument()`
- Documents stored with structure: `{ id, title, content }`
- Auto-save on editor content change
- Sample documents provided on first load

#### AI Container System (lines 302-816)
- Draggable and resizable AI assistant panel
- Three states: floating, docked-left, docked-right
- Drag anywhere in container (except buttons/inputs) to reposition
- Drag near edges (within 80px threshold) to dock
- Resize using right-edge handle
- State persistence: position, size, and dock state saved to localStorage
- First-time users see centered-at-bottom positioning
- Responsive boundary constraints (keeps header visible when dragging)

#### CKEditor Configuration (lines 926-1153)
- ClassicEditor with extensive plugin configuration
- AI features configured with sidebar type in `#ai-sidebar` element
- Conditional premium features based on license key
- UsersIntegration plugin provides dummy user for collaboration features
- Auto-save integration with document management

### File Structure
- `index.html` - Main HTML structure with document sidebar, editor canvas, and AI container
- `index.js` - Main application logic (this file contains everything)
- `demo.css` - Application-specific styling
- `content.css` - CKEditor content styling
- `.env` - Environment variables for API keys (not tracked in git)
- `.env.template` - Template for required environment variables

### Important Notes

- The application uses environment variables prefixed with `VITE_` which are exposed at build time
- Premium features (AI, Uploadcare, Export, etc.) require commercial license keys
- With 'GPL' license key, only open-source features are available
- Documents are stored in localStorage under key 'ckeditor_documents'
- AI container state persists across sessions via localStorage keys: 'ai_container_position', 'ai_container_size', 'ai_dock_state'
- The collaboration channel ID on line 1137 is a dummy value for demo purposes

### UI Layout Structure
```
.main-container
├── .document-sidebar (right side)
│   └── Document list with create/rename/delete actions
├── .content-area
│   ├── .editor-canvas (center)
│   │   └── #cke5-uploadcare-demo (CKEditor instance)
│   ├── #ai-toggle-btn (floating button)
│   ├── .ai-container (draggable/dockable)
│   │   ├── .ai-resize-handle
│   │   ├── .ai-container-header
│   │   └── #ai-sidebar (CKEditor AI chat renders here)
│   ├── .dock-zone-left (visual indicator)
│   └── .dock-zone-right (visual indicator)
```

## Development Workflow

When modifying this codebase:
1. All JavaScript logic is in `index.js` - no separate modules
2. Premium features are conditionally loaded based on license key checks
3. Testing changes requires `npm run dev` to use Vite's HMR
4. Environment variable changes require server restart
5. Document state persists in browser localStorage - clear it during testing if needed
6. AI container positioning is intentionally constrained to keep header visible
