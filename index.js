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
const AI_DOCK_STATE_KEY = 'ai_dock_state';
const AI_FIRST_OPEN_KEY = 'ai_first_open_done';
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
let dockState = 'floating'; // 'floating', 'docked-left', 'docked-right', 'docked-bottom'
let lastFloatingPosition = { x: 0, y: 0 };
const DOCK_THRESHOLD = 80; // pixels from edge to trigger dock
let hasBeenOpenedBefore = false;

// Initialize AI container toggle and drag functionality
function initAIContainer() {
	const aiContainer = document.getElementById('ai-container');
	const aiToggleBtn = document.getElementById('ai-toggle-btn');
	const aiCloseBtn = document.getElementById('ai-close-btn');
	const aiUndockBtn = document.getElementById('ai-undock-btn');
	const aiHeader = document.getElementById('ai-container-header');
	const aiResizeHandle = document.getElementById('ai-resize-handle');

	// Check if opened before
	hasBeenOpenedBefore = localStorage.getItem(AI_FIRST_OPEN_KEY) === 'true';

	// Load saved position, size, and dock state (but don't show container)
	loadAISize();
	loadDockState();
	loadAIPosition(); // Validates and loads position if available

	// Ensure container starts hidden
	aiContainer.classList.remove('visible');
	aiToggleBtn.classList.remove('hidden');
	aiContainerVisible = false;

	// Toggle button click handler
	aiToggleBtn.addEventListener('click', () => {
		showAIContainer();
	});

	// Close button click handler
	aiCloseBtn.addEventListener('click', () => {
		hideAIContainer();
	});

	// Undock button click handler
	aiUndockBtn.addEventListener('click', () => {
		undockContainer();
	});

	// Drag functionality - drag from anywhere in container
	aiContainer.addEventListener('mousedown', dragStart);
	document.addEventListener('mousemove', drag);
	document.addEventListener('mouseup', dragEnd);

	// Touch events for mobile
	aiContainer.addEventListener('touchstart', dragStart);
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

	// If first time opening and in floating state, center it at bottom
	if (!hasBeenOpenedBefore && dockState === 'floating') {
		centerContainerAtBottom();
		hasBeenOpenedBefore = true;
		localStorage.setItem(AI_FIRST_OPEN_KEY, 'true');
	}

	aiContainer.classList.add('visible');
	aiToggleBtn.classList.add('hidden');
	aiContainerVisible = true;
}

function centerContainerAtBottom() {
	const aiContainer = document.getElementById('ai-container');
	const containerWidth = aiContainer.offsetWidth;
	const containerHeight = aiContainer.offsetHeight;

	// Calculate horizontal center
	xOffset = (window.innerWidth - containerWidth) / 2;

	// Calculate vertical position - ensure it fits in viewport
	const bottomMargin = 24; // 1.5rem = 24px
	const topMargin = 24; // minimum top margin
	const availableHeight = window.innerHeight - topMargin - bottomMargin;

	if (containerHeight <= availableHeight) {
		// Container fits with margins - position at bottom
		yOffset = window.innerHeight - containerHeight - bottomMargin;
	} else {
		// Container too tall - position from top with margin
		yOffset = topMargin;
	}

	// Final bounds check
	const headerHeight = 60;
	const maxX = window.innerWidth - containerWidth;
	const maxY = window.innerHeight - containerHeight;
	const minY = -containerHeight + headerHeight; // Allow negative Y, keep header visible

	xOffset = Math.max(0, Math.min(xOffset, maxX));
	yOffset = Math.max(minY, Math.min(yOffset, maxY));

	setTranslate(xOffset, yOffset, aiContainer);
	saveAIPosition();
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

	// Don't drag if docked
	if (dockState !== 'floating') {
		return;
	}

	// Don't drag if clicking on buttons, resize handle, or interactive elements
	if (e.target.closest('.ai-close-btn') ||
	    e.target.closest('.ai-undock-btn') ||
	    e.target.closest('#ai-resize-handle') ||
	    e.target.closest('button') ||
	    e.target.closest('input') ||
	    e.target.closest('textarea') ||
	    e.target.closest('select')) {
		return;
	}

	// Check if click is within AI container
	if (!e.target.closest('#ai-container')) {
		return;
	}

	if (e.type === 'touchstart') {
		initialX = e.touches[0].clientX - xOffset;
		initialY = e.touches[0].clientY - yOffset;
	} else {
		initialX = e.clientX - xOffset;
		initialY = e.clientY - yOffset;
	}

	isDragging = true;
	aiContainer.classList.add('dragging');
	aiContainer.style.transition = 'none';
}

function drag(e) {
	if (isDragging) {
		e.preventDefault();

		const aiContainer = document.getElementById('ai-container');
		const dockZoneLeft = document.getElementById('dock-zone-left');
		const dockZoneRight = document.getElementById('dock-zone-right');
		const dockZoneBottom = document.getElementById('dock-zone-bottom');

		let clientX, clientY;
		if (e.type === 'touchmove') {
			clientX = e.touches[0].clientX;
			clientY = e.touches[0].clientY;
			currentX = clientX - initialX;
			currentY = clientY - initialY;
		} else {
			clientX = e.clientX;
			clientY = e.clientY;
			currentX = clientX - initialX;
			currentY = clientY - initialY;
		}

		// Get container dimensions
		const containerWidth = aiContainer.offsetWidth;
		const containerHeight = aiContainer.offsetHeight;

		// Calculate boundaries with proper constraints
		const headerHeight = 60; // Keep at least header visible when dragging up
		const maxX = window.innerWidth - containerWidth;
		const maxY = window.innerHeight - containerHeight;
		const minX = 0;
		const minY = -containerHeight + headerHeight; // Allow dragging above viewport, keep header visible

		// Constrain within viewport boundaries
		const constrainedX = Math.max(minX, Math.min(currentX, maxX));
		const constrainedY = Math.max(minY, Math.min(currentY, maxY));

		xOffset = constrainedX;
		yOffset = constrainedY;

		setTranslate(constrainedX, constrainedY, aiContainer);

		// Check for dock zones
		if (clientX < DOCK_THRESHOLD) {
			dockZoneLeft.classList.add('active');
			dockZoneRight.classList.remove('active');
			dockZoneBottom.classList.remove('active');
		} else if (clientX > window.innerWidth - DOCK_THRESHOLD) {
			dockZoneRight.classList.add('active');
			dockZoneLeft.classList.remove('active');
			dockZoneBottom.classList.remove('active');
		} else if (clientY > window.innerHeight - DOCK_THRESHOLD) {
			dockZoneBottom.classList.add('active');
			dockZoneLeft.classList.remove('active');
			dockZoneRight.classList.remove('active');
		} else {
			dockZoneLeft.classList.remove('active');
			dockZoneRight.classList.remove('active');
			dockZoneBottom.classList.remove('active');
		}
	}
}

function dragEnd(e) {
	if (isDragging) {
		const aiContainer = document.getElementById('ai-container');
		const dockZoneLeft = document.getElementById('dock-zone-left');
		const dockZoneRight = document.getElementById('dock-zone-right');
		const dockZoneBottom = document.getElementById('dock-zone-bottom');

		let clientX, clientY;
		if (e.type === 'touchend' && e.changedTouches) {
			clientX = e.changedTouches[0].clientX;
			clientY = e.changedTouches[0].clientY;
		} else {
			clientX = e.clientX;
			clientY = e.clientY;
		}

		initialX = currentX;
		initialY = currentY;
		isDragging = false;

		aiContainer.classList.remove('dragging');

		// Check if should dock
		if (clientX < DOCK_THRESHOLD) {
			dockContainer('docked-left');
		} else if (clientX > window.innerWidth - DOCK_THRESHOLD) {
			dockContainer('docked-right');
		} else if (clientY > window.innerHeight - DOCK_THRESHOLD) {
			dockContainer('docked-bottom');
		} else {
			// Restore transition for animations
			setTimeout(() => {
				aiContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
			}, 0);

			// Save position
			saveAIPosition();
		}

		// Hide dock zones
		dockZoneLeft.classList.remove('active');
		dockZoneRight.classList.remove('active');
		dockZoneBottom.classList.remove('active');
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
		const aiContainer = document.getElementById('ai-container');

		if (aiContainer) {
			// Validate position is within current viewport bounds
			const containerWidth = aiContainer.offsetWidth || 700;
			const containerHeight = aiContainer.offsetHeight || 600;
			const headerHeight = 60;
			const maxX = window.innerWidth - containerWidth;
			const maxY = window.innerHeight - containerHeight;
			const minY = -containerHeight + headerHeight; // Allow negative Y

			// Check if saved position is valid
			if (position.x >= 0 && position.x <= maxX &&
			    position.y >= minY && position.y <= maxY) {
				// Position is valid, use it
				xOffset = position.x;
				yOffset = position.y;
				initialX = position.x;
				initialY = position.y;
				setTranslate(xOffset, yOffset, aiContainer);
			} else {
				// Position is invalid, will use center-bottom on first open
				xOffset = 0;
				yOffset = 0;
			}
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

function resizeEnd() {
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

// --------- Dock/Undock State Management ------------------------------------------------------------------------

function dockContainer(state) {
	const aiContainer = document.getElementById('ai-container');
	const aiUndockBtn = document.getElementById('ai-undock-btn');
	const mainContainer = document.querySelector('.main-container');

	// Save current floating position before docking
	if (dockState === 'floating') {
		lastFloatingPosition = { x: xOffset, y: yOffset };
	}

	dockState = state;
	aiContainer.setAttribute('data-dock-state', state);
	mainContainer.setAttribute('data-ai-docked', state);

	// Show undock button
	aiUndockBtn.style.display = 'flex';

	// Restore transition
	aiContainer.style.transition = 'all 0.3s ease';

	// Save dock state
	saveDockState();
}

function undockContainer() {
	const aiContainer = document.getElementById('ai-container');
	const aiUndockBtn = document.getElementById('ai-undock-btn');
	const mainContainer = document.querySelector('.main-container');

	dockState = 'floating';
	aiContainer.setAttribute('data-dock-state', 'floating');
	mainContainer.setAttribute('data-ai-docked', 'floating');

	// Hide undock button
	aiUndockBtn.style.display = 'none';

	// Restore last floating position
	xOffset = lastFloatingPosition.x;
	yOffset = lastFloatingPosition.y;

	// Validate boundaries before restoring position
	const rect = aiContainer.getBoundingClientRect();
	const headerHeight = 60;
	const maxX = window.innerWidth - rect.width;
	const maxY = window.innerHeight - rect.height;
	const minY = -rect.height + headerHeight; // Allow negative Y
	xOffset = Math.max(0, Math.min(xOffset, maxX));
	yOffset = Math.max(minY, Math.min(yOffset, maxY));

	setTranslate(xOffset, yOffset, aiContainer);

	// Restore transition
	aiContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

	// Save state
	saveDockState();
	saveAIPosition();
}

function saveDockState() {
	localStorage.setItem(AI_DOCK_STATE_KEY, JSON.stringify({
		state: dockState,
		lastFloatingPosition: lastFloatingPosition
	}));
}

function loadDockState() {
	const saved = localStorage.getItem(AI_DOCK_STATE_KEY);
	if (saved) {
		const data = JSON.parse(saved);
		dockState = data.state || 'floating';
		lastFloatingPosition = data.lastFloatingPosition || { x: 0, y: 0 };

		const aiContainer = document.getElementById('ai-container');
		const aiUndockBtn = document.getElementById('ai-undock-btn');
		const mainContainer = document.querySelector('.main-container');

		if (aiContainer) {
			aiContainer.setAttribute('data-dock-state', dockState);
			mainContainer.setAttribute('data-ai-docked', dockState);

			if (dockState !== 'floating') {
				aiUndockBtn.style.display = 'flex';
			} else {
				aiUndockBtn.style.display = 'none';
			}
		}
	}
}

// --------- Window Resize Handler ------------------------------------------------------------------------

function handleWindowResize() {
	if (dockState === 'floating') {
		const aiContainer = document.getElementById('ai-container');
		const rect = aiContainer.getBoundingClientRect();
		const headerHeight = 60;

		// Recalculate boundaries
		const maxX = window.innerWidth - rect.width;
		const maxY = window.innerHeight - rect.height;
		const minY = -rect.height + headerHeight; // Allow negative Y

		// Constrain position if container is outside bounds
		if (xOffset > maxX || yOffset > maxY || yOffset < minY) {
			xOffset = Math.max(0, Math.min(xOffset, maxX));
			yOffset = Math.max(minY, Math.min(yOffset, maxY));
			setTranslate(xOffset, yOffset, aiContainer);
			saveAIPosition();
		}
	}
}

// Add window resize listener
window.addEventListener('resize', handleWindowResize);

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
