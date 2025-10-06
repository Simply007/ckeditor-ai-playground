/**
 * CKEditor 5 requires a license key.
 *
 * The "GPL" license key used below only allows you to use the open-source features.
 * To use the premium features, replace it with your commercial license key.
 * If you don't have one, you can get a trial license key from https://portal.ckeditor.com/checkout?plan=free.
 */
const LICENSE_KEY = import.meta.env.VITE_CKEDITOR_LICENSE_KEY || 'GPL';

if (LICENSE_KEY === 'GPL') {
	alert('Premium features are disabled, because they require a commercial license key. Check the index.js file for more information.');
}

const CLOUD_SERVICES_TOKEN_URL = import.meta.env.VITE_CLOUD_SERVICES_TOKEN_URL;
const CLOUD_SERVICES_WEBSOCKET_URL = import.meta.env.VITE_CLOUD_SERVICES_WEBSOCKET_URL;


/**
 * WProofreader plugin require a license key to work properly.
 *
 * For more info how to get the key, see https://ckeditor.com/docs/ckeditor5/latest/features/spelling-and-grammar-checking.html.
 */
const WEB_SPELL_CHECKER_LICENSE_KEY = import.meta.env.VITE_WEB_SPELL_CHECKER_LICENSE_KEY || '';

/**
 * Uploadcare plugin require a license key to work properly.
 *
 * For more info how to get the key, see
 * https://ckeditor.com/docs/ckeditor5/latest/features/file-management/uploadcare.html#activating-the-feature.
 */
const UPLOADCARE_PUBKEY = import.meta.env.VITE_UPLOADCARE_PUBKEY || '';

// --------- Document Management System ------------------------------------------------------------------------

const STORAGE_KEY = 'ckeditor_documents';
let currentDocumentId = null;
let editorInstance = null;

// Sample document content
const SAMPLE_DOCUMENTS = [
	{
		id: 'doc-1',
		title: 'Adidas Vector 77 Sneaker',
		content: `<h3><strong>Adidas "Vector 77" Sneaker</strong></h3>
<ul>
	<li data-list-item-id="ea0dfea8a666de32ca1ce2b39927eae7a">The Vector 77 Sneaker</li>
	<li data-list-item-id="e50a867778bfd48fca0bd7b936d759830">Adidas 'Nouveau Classic' Trainer</li>
	<li data-list-item-id="eeb222d4e58ef9762820642afcdf4f136">City-Stride Essential Sneaker</li>
</ul>
<p><strong>Your Everyday Icon, Redefined.</strong></p>
<hr>
<h4><strong>Main Product Description:</strong></h4>
<p>Meet the Vector 77. We took a timeless court silhouette and reimagined it for the now. Born from the
	legacy of champions and redesigned for the rhythm of the modern city, this is more than just a white
	sneaker—it's your new canvas. Crafted with a supple, premium upper and set on our legendary comfort
	sole, the Vector 77 moves with you, from your morning coffee run to wherever the night takes you. It's
	the clean, confident statement piece that completes any look, effortlessly.</p>
<hr>
<h4><strong>Feature List:</strong></h4>
<ul>
	<li data-list-item-id="e4d4dd086d5f84c786875d8413dca87dc"><strong>Timeless Design:</strong> A clean,
		minimalist aesthetic inspired by our archives, updated for today's style.</li>
	<li data-list-item-id="ed393327cd015df0bd7dd9f6a94dc6c8d"><strong>All-Day Comfort:</strong> Featuring
		the innovative Adi-Plush sockliner for responsive cushioning with every step.</li>
	<li data-list-item-id="e8f0d0119e715d10bf5bdff0c2519a34b"><strong>Premium Materials:</strong>
		Constructed from a high-grade synthetic leather for a soft feel and lasting durability.</li>
</ul>`
	},
	{
		id: 'doc-2',
		title: 'TechPro UltraBook X1',
		content: `<h3><strong>TechPro UltraBook X1</strong></h3>
<p><strong>Power Meets Portability</strong></p>
<hr>
<h4><strong>Product Overview:</strong></h4>
<p>Introducing the TechPro UltraBook X1 - the ultimate companion for professionals on the move. With its sleek aluminum chassis and cutting-edge performance, this laptop redefines what's possible in a portable workstation.</p>
<hr>
<h4><strong>Key Features:</strong></h4>
<ul>
	<li><strong>Powerful Performance:</strong> Intel Core i7 13th Gen processor with 16GB RAM</li>
	<li><strong>Stunning Display:</strong> 14-inch 4K OLED touchscreen with 100% DCI-P3 color gamut</li>
	<li><strong>All-Day Battery:</strong> Up to 18 hours of battery life for uninterrupted productivity</li>
	<li><strong>Ultra-Portable:</strong> Weighs only 2.4 lbs (1.1 kg) with 0.6-inch thin profile</li>
	<li><strong>Thunderbolt 4:</strong> Two Thunderbolt 4 ports for fast data transfer and charging</li>
</ul>
<hr>
<h4><strong>Technical Specifications:</strong></h4>
<ul>
	<li>Processor: Intel Core i7-1355U (up to 5.0 GHz)</li>
	<li>Memory: 16GB LPDDR5</li>
	<li>Storage: 512GB NVMe SSD</li>
	<li>Graphics: Intel Iris Xe Graphics</li>
	<li>Operating System: Windows 11 Pro</li>
	<li>Color: Midnight Silver</li>
</ul>`
	},
	{
		id: 'doc-3',
		title: 'BrewMaster Pro Coffee Maker',
		content: `<h3><strong>BrewMaster Pro Coffee Maker</strong></h3>
<p><strong>Your Personal Barista at Home</strong></p>
<hr>
<h4><strong>Product Description:</strong></h4>
<p>Transform your morning routine with the BrewMaster Pro. This intelligent coffee maker combines precision brewing technology with elegant design to deliver café-quality coffee in the comfort of your home.</p>
<hr>
<h4><strong>Premium Features:</strong></h4>
<ul>
	<li><strong>Smart Brewing:</strong> App-controlled with customizable brew strength and temperature</li>
	<li><strong>Dual Brew System:</strong> Make drip coffee or espresso shots with one machine</li>
	<li><strong>Built-in Grinder:</strong> Ceramic burr grinder preserves flavor and aroma</li>
	<li><strong>Thermal Carafe:</strong> Keeps coffee hot for up to 4 hours without burning</li>
	<li><strong>Programmable Timer:</strong> Wake up to freshly brewed coffee every morning</li>
</ul>
<hr>
<h4><strong>Specifications:</strong></h4>
<ul>
	<li>Capacity: 12 cups (60 oz / 1.8L)</li>
	<li>Power: 1450W</li>
	<li>Brew Temperature: 195-205°F (90-96°C)</li>
	<li>Dimensions: 14" x 9" x 16" (H x W x D)</li>
	<li>Material: Stainless steel and tempered glass</li>
	<li>Warranty: 2-year manufacturer warranty</li>
	<li>Color: Brushed Stainless Steel</li>
</ul>`
	}
];

// Initialize documents in localStorage if not present
function initializeDocuments() {
	const stored = localStorage.getItem(STORAGE_KEY);
	if (!stored) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DOCUMENTS));
		return SAMPLE_DOCUMENTS;
	}
	return JSON.parse(stored);
}

// Get all documents
function getDocuments() {
	const stored = localStorage.getItem(STORAGE_KEY);
	return stored ? JSON.parse(stored) : [];
}

// Save documents
function saveDocuments(documents) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
}

// Get document by ID
function getDocument(id) {
	const documents = getDocuments();
	return documents.find(doc => doc.id === id);
}

// Create new document
function createDocument() {
	const documents = getDocuments();
	const newDoc = {
		id: `doc-${Date.now()}`,
		title: `Untitled Document ${documents.length + 1}`,
		content: '<p>Start writing...</p>'
	};
	documents.push(newDoc);
	saveDocuments(documents);
	return newDoc;
}

// Update document
function updateDocument(id, updates) {
	const documents = getDocuments();
	const index = documents.findIndex(doc => doc.id === id);
	if (index !== -1) {
		documents[index] = { ...documents[index], ...updates };
		saveDocuments(documents);
		return documents[index];
	}
	return null;
}

// Delete document
function deleteDocument(id) {
	const documents = getDocuments();
	const filtered = documents.filter(doc => doc.id !== id);
	saveDocuments(filtered);
	return filtered;
}

// Render document list
function renderDocumentList() {
	const documents = getDocuments();
	const listContainer = document.getElementById('document-list');

	listContainer.innerHTML = documents.map(doc => `
		<div class="document-item ${doc.id === currentDocumentId ? 'active' : ''}" data-id="${doc.id}">
			<div class="document-item-content">
				<h3 class="document-item-title">${doc.title}</h3>
			</div>
			<div class="document-item-actions">
				<button class="btn-icon rename" data-id="${doc.id}" title="Rename">✏️</button>
				<button class="btn-icon delete" data-id="${doc.id}" title="Delete">🗑️</button>
			</div>
		</div>
	`).join('');

	// Add click handlers
	listContainer.querySelectorAll('.document-item').forEach(item => {
		item.addEventListener('click', (e) => {
			if (!e.target.classList.contains('btn-icon')) {
				loadDocument(item.dataset.id);
			}
		});
	});

	// Add rename handlers
	listContainer.querySelectorAll('.btn-icon.rename').forEach(btn => {
		btn.addEventListener('click', (e) => {
			e.stopPropagation();
			renameDocument(btn.dataset.id);
		});
	});

	// Add delete handlers
	listContainer.querySelectorAll('.btn-icon.delete').forEach(btn => {
		btn.addEventListener('click', (e) => {
			e.stopPropagation();
			deleteDocumentWithConfirm(btn.dataset.id);
		});
	});
}

// Load document into editor
function loadDocument(id) {
	const doc = getDocument(id);
	if (doc && editorInstance) {
		// Save current document before switching
		if (currentDocumentId) {
			updateDocument(currentDocumentId, {
				content: editorInstance.getData()
			});
		}

		currentDocumentId = id;
		editorInstance.setData(doc.content);
		renderDocumentList();
	}
}

// Rename document
function renameDocument(id) {
	const doc = getDocument(id);
	if (doc) {
		const newTitle = prompt('Enter new document title:', doc.title);
		if (newTitle && newTitle.trim()) {
			updateDocument(id, { title: newTitle.trim() });
			renderDocumentList();
		}
	}
}

// Delete document with confirmation
function deleteDocumentWithConfirm(id) {
	const doc = getDocument(id);
	if (doc && confirm(`Are you sure you want to delete "${doc.title}"?`)) {
		const remainingDocs = deleteDocument(id);

		// If we deleted the current document, load another one
		if (id === currentDocumentId) {
			if (remainingDocs.length > 0) {
				loadDocument(remainingDocs[0].id);
			} else {
				currentDocumentId = null;
				if (editorInstance) {
					editorInstance.setData('<p>No documents available. Create a new one!</p>');
				}
			}
		}

		renderDocumentList();
	}
}

// Initialize document management
function initDocumentManagement() {
	// Initialize documents
	const documents = initializeDocuments();

	// Render document list
	renderDocumentList();

	// Load first document
	if (documents.length > 0) {
		currentDocumentId = documents[0].id;
	}

	// Add new document button handler
	document.getElementById('new-document-btn').addEventListener('click', () => {
		const newDoc = createDocument();
		loadDocument(newDoc.id);
	});
}

// --------- AI Container Toggle and Drag System ------------------------------------------------------------------------

const AI_POSITION_KEY = 'ai_container_position';
const AI_SIZE_KEY = 'ai_container_size';
let aiContainerVisible = false;
let isDragging = false;
let isResizing = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;
let containerWidth = 700;
let containerHeight = 600;

// Initialize AI container toggle and drag functionality
function initAIContainer() {
	const aiContainer = document.getElementById('ai-container');
	const aiToggleBtn = document.getElementById('ai-toggle-btn');
	const aiCloseBtn = document.getElementById('ai-close-btn');
	const aiHeader = document.getElementById('ai-container-header');
	const aiResizeHandle = document.getElementById('ai-resize-handle');

	// Load saved position and size
	loadAIPosition();
	loadAISize();

	// Toggle button click handler
	aiToggleBtn.addEventListener('click', () => {
		showAIContainer();
	});

	// Close button click handler
	aiCloseBtn.addEventListener('click', () => {
		hideAIContainer();
	});

	// Drag functionality
	aiHeader.addEventListener('mousedown', dragStart);
	document.addEventListener('mousemove', drag);
	document.addEventListener('mouseup', dragEnd);

	// Touch events for mobile
	aiHeader.addEventListener('touchstart', dragStart);
	document.addEventListener('touchmove', drag);
	document.addEventListener('touchend', dragEnd);

	// Resize functionality
	aiResizeHandle.addEventListener('mousedown', resizeStart);
	document.addEventListener('mousemove', resize);
	document.addEventListener('mouseup', resizeEnd);

	// Touch events for resize
	aiResizeHandle.addEventListener('touchstart', resizeStart);
	document.addEventListener('touchmove', resize);
	document.addEventListener('touchend', resizeEnd);
}

function showAIContainer() {
	const aiContainer = document.getElementById('ai-container');
	const aiToggleBtn = document.getElementById('ai-toggle-btn');

	aiContainer.classList.add('visible');
	aiToggleBtn.classList.add('hidden');
	aiContainerVisible = true;
}

function hideAIContainer() {
	const aiContainer = document.getElementById('ai-container');
	const aiToggleBtn = document.getElementById('ai-toggle-btn');

	aiContainer.classList.remove('visible');
	aiToggleBtn.classList.remove('hidden');
	aiContainerVisible = false;

	// Save position when hiding
	saveAIPosition();
}

function dragStart(e) {
	const aiContainer = document.getElementById('ai-container');

	if (e.type === 'touchstart') {
		initialX = e.touches[0].clientX - xOffset;
		initialY = e.touches[0].clientY - yOffset;
	} else {
		initialX = e.clientX - xOffset;
		initialY = e.clientY - yOffset;
	}

	if (e.target === document.getElementById('ai-container-header') ||
	    e.target.closest('#ai-container-header')) {
		isDragging = true;
		aiContainer.style.transition = 'none';
	}
}

function drag(e) {
	if (isDragging) {
		e.preventDefault();

		const aiContainer = document.getElementById('ai-container');

		if (e.type === 'touchmove') {
			currentX = e.touches[0].clientX - initialX;
			currentY = e.touches[0].clientY - initialY;
		} else {
			currentX = e.clientX - initialX;
			currentY = e.clientY - initialY;
		}

		xOffset = currentX;
		yOffset = currentY;

		// Calculate boundaries
		const rect = aiContainer.getBoundingClientRect();
		const maxX = window.innerWidth - rect.width;
		const maxY = window.innerHeight - rect.height;

		// Constrain within viewport
		const constrainedX = Math.max(0, Math.min(currentX, maxX));
		const constrainedY = Math.max(0, Math.min(currentY, maxY));

		setTranslate(constrainedX, constrainedY, aiContainer);
	}
}

function dragEnd(e) {
	if (isDragging) {
		const aiContainer = document.getElementById('ai-container');
		initialX = currentX;
		initialY = currentY;
		isDragging = false;

		// Restore transition for animations
		setTimeout(() => {
			aiContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
		}, 0);

		// Save position
		saveAIPosition();
	}
}

function setTranslate(xPos, yPos, el) {
	const transform = el.style.transform.match(/scale\([^)]+\)/);
	const scale = transform ? transform[0] : '';
	el.style.transform = `translate(${xPos}px, ${yPos}px) ${scale}`;
}

function saveAIPosition() {
	localStorage.setItem(AI_POSITION_KEY, JSON.stringify({
		x: xOffset,
		y: yOffset
	}));
}

function loadAIPosition() {
	const saved = localStorage.getItem(AI_POSITION_KEY);
	if (saved) {
		const position = JSON.parse(saved);
		xOffset = position.x;
		yOffset = position.y;
		initialX = position.x;
		initialY = position.y;

		const aiContainer = document.getElementById('ai-container');
		if (aiContainer) {
			setTranslate(xOffset, yOffset, aiContainer);
		}
	}
}

// --------- AI Container Resize System ------------------------------------------------------------------------

function resizeStart(e) {
	if (e.target === document.getElementById('ai-resize-handle')) {
		e.preventDefault();
		e.stopPropagation();
		isResizing = true;

		const aiContainer = document.getElementById('ai-container');
		aiContainer.style.transition = 'none';
	}
}

function resize(e) {
	if (isResizing) {
		e.preventDefault();

		const aiContainer = document.getElementById('ai-container');
		const rect = aiContainer.getBoundingClientRect();

		let clientX;
		if (e.type === 'touchmove') {
			clientX = e.touches[0].clientX;
		} else {
			clientX = e.clientX;
		}

		// Calculate new width
		let newWidth = clientX - rect.left;

		// Apply constraints
		const minWidth = 450;
		const maxWidth = Math.min(window.innerWidth * 0.9, 1200);
		newWidth = Math.max(minWidth, Math.min(newWidth, maxWidth));

		// Apply new width
		containerWidth = newWidth;
		aiContainer.style.width = `${newWidth}px`;
	}
}

function resizeEnd(e) {
	if (isResizing) {
		const aiContainer = document.getElementById('ai-container');
		isResizing = false;

		// Restore transition for animations
		setTimeout(() => {
			aiContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
		}, 0);

		// Save size
		saveAISize();
	}
}

function saveAISize() {
	localStorage.setItem(AI_SIZE_KEY, JSON.stringify({
		width: containerWidth,
		height: containerHeight
	}));
}

function loadAISize() {
	const saved = localStorage.getItem(AI_SIZE_KEY);
	if (saved) {
		const size = JSON.parse(saved);
		containerWidth = size.width || 700;
		containerHeight = size.height || 600;

		const aiContainer = document.getElementById('ai-container');
		if (aiContainer) {
			aiContainer.style.width = `${containerWidth}px`;
			aiContainer.style.height = `${containerHeight}px`;
		}
	}
}

import {
	ClassicEditor,
	Alignment,
	Autoformat,
	AutoImage,
	AutoLink,
	BlockQuote,
	Bold,
	Base64UploadAdapter,
	CloudServices,
	Code,
	CodeBlock,
	Essentials,
	FindAndReplace,
	Font,
	GeneralHtmlSupport,
	Heading,
	Highlight,
	HorizontalLine,
	HtmlEmbed,
	Image,
	ImageCaption,
	ImageInsert,
	ImageResize,
	ImageStyle,
	ImageToolbar,
	ImageUpload,
	Indent,
	IndentBlock,
	Italic,
	Link,
	LinkImage,
	List,
	ListProperties,
	MediaEmbed,
	Mention,
	PageBreak,
	Paragraph,
	PasteFromOffice,
	PictureEditing,
	RemoveFormat,
	ShowBlocks,
	SpecialCharacters,
	SpecialCharactersEssentials,
	Strikethrough,
	Style,
	Subscript,
	Superscript,
	Table,
	TableCaption,
	TableCellProperties,
	TableColumnResize,
	TableProperties,
	TableToolbar,
	TextPartLanguage,
	TextTransformation,
	TodoList,
	Underline,
	Plugin
} from 'ckeditor5';

import {
	ExportPdf,
	ExportWord,
	ImportWord,
	Template,
	SlashCommand,
	Uploadcare,
	UploadcareImageEdit,
	SourceEditingEnhanced,
	AIChat, AIQuickActions, AIActions, AIReviewMode, AIBalloon, TrackChanges, Comments
} from 'ckeditor5-premium-features';

import { WProofreader } from '@webspellchecker/wproofreader-ckeditor5';

import 'ckeditor5/ckeditor5.css';
import 'ckeditor5-premium-features/ckeditor5-premium-features.css';

import coreStylesheets from 'ckeditor5/ckeditor5.css?url';
import premiumStylesheets from 'ckeditor5-premium-features/ckeditor5-premium-features.css?url';

const exportHorizontalSpace = '10mm';
const exportVerticalSpace = '12mm';

class UsersIntegration extends Plugin {
	static get requires() {
		return [ 'Users' ];
	}

	init() {
		const users = this.editor.plugins.get( 'Users' );

		// Just add a minimal dummy user
		users.addUser( { id: 'user-1', name: 'John Doe' } );
		users.defineMe( 'user-1' );
	}
}

// Initialize document management first
initDocumentManagement();

// Initialize AI container functionality
initAIContainer();

// Get initial document content
const initialDoc = getDocument(currentDocumentId);
const initialContent = initialDoc ? initialDoc.content : '<p>Start writing...</p>';

ClassicEditor.create(
	document.querySelector('#cke5-uploadcare-demo'),
	{
		initialData: initialContent,
		plugins: [
			Alignment,
			Autoformat,
			AutoImage,
			AutoLink,
			BlockQuote,
			Bold,
			CloudServices,
			Code,
			CodeBlock,
			Essentials,
			FindAndReplace,
			Font,
			GeneralHtmlSupport,
			Heading,
			Highlight,
			HorizontalLine,
			HtmlEmbed,
			Image,
			ImageCaption,
			ImageInsert,
			ImageResize,
			ImageStyle,
			ImageToolbar,
			ImageUpload,
			Base64UploadAdapter,
			Indent,
			IndentBlock,
			Italic,
			Link,
			LinkImage,
			List,
			ListProperties,
			MediaEmbed,
			Mention,
			PageBreak,
			Paragraph,
			PasteFromOffice,
			PictureEditing,
			RemoveFormat,
			ShowBlocks,
			SourceEditingEnhanced,
			SpecialCharacters,
			SpecialCharactersEssentials,
			Strikethrough,
			Style,
			Subscript,
			Superscript,
			Table,
			TableCaption,
			TableCellProperties,
			TableColumnResize,
			TableProperties,
			TableToolbar,
			TextPartLanguage,
			TextTransformation,
			TodoList,
			Underline,
			AIChat, AIQuickActions, AIActions, AIReviewMode, AIBalloon, TrackChanges, Comments, UsersIntegration,
			// Include premium features only if the license key is not GPL.
			...(LICENSE_KEY !== 'GPL' ? [
				ExportPdf,
				ExportWord,
				ImportWord,
				Template,
				SlashCommand,
				...(UPLOADCARE_PUBKEY ? [
					Uploadcare,
					UploadcareImageEdit
				] : [])
			] : []),

			// Include WebSpellChecker plugin only if the WEB_SPELL_CHECKER_LICENSE_KEY is provided.
			...(WEB_SPELL_CHECKER_LICENSE_KEY ? [
				WProofreader
			] : [])
		],
		licenseKey: LICENSE_KEY,
		language: 'en',
		toolbar: {
			shouldNotGroupWhenFull: true,
			items: [
				'insertImage',
				'|',
				'exportPDF',
				'exportWord',
				'|',
				'findAndReplace',
				'selectAll',
				'|',
				'heading',
				'|',
				'bold',
				'italic',
				'strikethrough',
				'underline',
				'code',
				'subscript',
				'superscript',
				'removeFormat',
				'|',
				'bulletedList',
				'numberedList',
				'todoList',
				'|',
				'outdent',
				'indent',
				'|',
				'undo',
				'redo',
				'fontSize',
				'fontFamily',
				'fontColor',
				'fontBackgroundColor',
				'highlight',
				'|',
				'alignment',
				'|',
				'link',
				'blockQuote',
				'insertTable',
				'mediaEmbed',
				'codeBlock',
				'htmlEmbed',
				'|',
				'specialCharacters',
				'horizontalLine',
				'pageBreak',
				'|',
				'textPartLanguage',
				'|',
				'sourceEditingEnhanced'
			]
		},
		list: {
			properties: {
				styles: true,
				startIndex: true,
				reversed: true
			}
		},
		exportPdf: {
			stylesheets: [coreStylesheets, premiumStylesheets, './content.css'],
			fileName: 'export-pdf-demo.pdf',
			appID: 'cke5-demos',
			converterOptions: {
				format: 'Tabloid',
				margin_top: exportVerticalSpace,
				margin_bottom: exportVerticalSpace,
				margin_right: exportHorizontalSpace,
				margin_left: exportHorizontalSpace,
				page_orientation: 'portrait'
			},
			tokenUrl: false
		},
		exportWord: {
			stylesheets: [coreStylesheets, premiumStylesheets, './content.css'],
			fileName: 'export-word-demo.docx',
			converterOptions: {
				format: 'A4',
				margin_top: exportVerticalSpace,
				margin_bottom: exportVerticalSpace,
				margin_right: exportHorizontalSpace,
				margin_left: exportHorizontalSpace
			},
			tokenUrl: false
		},
		image: {
			toolbar: [
				'imageStyle:inline',
				'imageStyle:block',
				'|',
				'imageStyle:inline',
				'imageStyle:wrapText',
				'imageStyle:breakText',
				'|',
				'toggleImageCaption',
				'imageTextAlternative',
				'|',
				'uploadcareImageEdit'
			]
		},
		uploadcare: {
			// more information in https://ckeditor.com/docs/ckeditor5/latest/features/file-management/uploadcare.html
			pubkey: UPLOADCARE_PUBKEY,
			// allowExternalImagesEditing: [ /^data:/, 'origin' ],
			uploader: {
				sourceList: [
					'local',
					'url',
					'dropbox',
					'gdrive',
					'facebook',
					'gphotos',
					'onedrive'
				]
			}
		},
		wproofreader: {
			autoSearch: true,
			enableGrammar: true,
			serviceId: WEB_SPELL_CHECKER_LICENSE_KEY,
			lang: 'auto',
			srcUrl:
				'https://svc.webspellchecker.net/spellcheck31/wscbundle/wscbundle.js'
		},
		collaboration: {
			channelId: "TestId1234567890" // This is just a dummy value. Replace it with your own channel ID for real-time collaboration.
		},
		cloudServices: {
			tokenUrl: CLOUD_SERVICES_TOKEN_URL,
			webSocketUrl: CLOUD_SERVICES_WEBSOCKET_URL
		},
		// Main feature configuration.
		ai: {
			// Mandatory UI configuration.
			container: {
				type: 'sidebar',
				element: document.getElementById('ai-sidebar')
			},
			// Other AI config...
		}
	}
)
	.then(editor => {
		window.editor = editor;
		editorInstance = editor;

		// Auto-save on content change
		editor.model.document.on('change:data', () => {
			if (currentDocumentId) {
				updateDocument(currentDocumentId, {
					content: editor.getData()
				});
			}
		});
	})
	.catch(error => {
		console.error(error.stack);
	});

// --------- Just exports ------------------------------------------------------------------------

export default {
	ClassicEditor
};
