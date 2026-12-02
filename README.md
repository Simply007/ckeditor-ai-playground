# CKEditor AI Playground

A feature-rich document editor powered by CKEditor 5 with an integrated AI assistant. This playground demonstrates CKEditor 5's premium features including AI chat, multi-document management, collaboration tools, and advanced editing capabilities.

## Demo

[![AI Assistant panel: floating, dragging, docking and staying inside the window](docs/ai-panel-demo.gif)](docs/ai-panel-demo.mp4)

The floating AI Assistant panel always stays inside the browser window: dragging past any edge stops at the edge with the header visible, and shrinking the window pulls the panel back in. It can also be docked to the left, right or bottom edge. [Watch the full-quality video (MP4)](docs/ai-panel-demo.mp4).

## Features

- **Multi-Document Management**: Create, edit, rename, and delete multiple documents with localStorage persistence
- **AI Assistant**: Integrated CKEditor AI with a draggable/dockable interface
  - Float anywhere on screen
  - Dock to left, right, or bottom edges
  - Resizable width (when floating)
  - State persists across sessions
- **CKEditor 5 Premium Features**:
  - AI Chat, Quick Actions, and Review Mode
  - Track Changes and Comments
  - Export to PDF and Word
  - Import from Word
  - Real-time collaboration (with proper configuration)
- **Image Management**: Uploadcare integration for advanced image upload and editing
- **Spell Checking**: WebSpellChecker integration with grammar support
- **Source Editing**: Enhanced HTML source editing mode

## Getting Started

1. Clone this repository:

    ```shell
    git clone https://github.com/Simply007/ckeditor-ai-playground
    cd ckeditor-ai-playground
    ```

2. Install the dependencies:

    ```shell
    npm install
    ```

3. Copy the environment template and configure your API keys:

    ```shell
    cp .env.template .env
    ```

    Edit the `.env` file and configure the following variables:
    - `VITE_CKEDITOR_LICENSE_KEY` - Use `'GPL'` for open-source features only, or add your commercial license key for premium features
    - `VITE_WEB_SPELL_CHECKER_LICENSE_KEY` - (Optional) For spell checking and grammar features
    - `VITE_UPLOADCARE_PUBKEY` - (Optional) For Uploadcare image upload and editing
    - `VITE_CLOUD_SERVICES_TOKEN_URL` - (Optional) For real-time collaboration
    - `VITE_CLOUD_SERVICES_WEBSOCKET_URL` - (Optional) For real-time collaboration

    Without commercial license keys, AI features, collaboration tools, and other premium features will be disabled.

4. Start the demo:

    ```shell
    npm run dev
    ```

    The application will open automatically in your browser at `http://localhost:5173`

## Usage

- **Create Documents**: Click the `+` button in the document sidebar
- **Switch Documents**: Click any document in the sidebar to load it
- **Rename/Delete**: Hover over a document to reveal rename and delete buttons
- **AI Assistant**: Click the "Ask AI" button in the bottom-left corner
- **Dock AI Panel**: Drag the AI container to the left, right, or bottom edge of the screen to dock it
- **Undock AI Panel**: Click the undock button (⬌) in the docked AI panel header

## Documentation

- [CKEditor 5 Documentation](https://ckeditor.com/docs/ckeditor5/latest/)
- [CKEditor AI Features](https://ckeditor.com/docs/ckeditor5/latest/features/ai-assistant.html)
- [Uploadcare Integration](https://ckeditor.com/docs/ckeditor5/latest/features/file-management/uploadcare.html)
