// script.js - Complete frontend logic for arXiv CS Daily

document.addEventListener('DOMContentLoaded', function() {
    // Initialize data from data.js
    const papers = window.APP_DATA || [];
    console.log(`Loaded ${papers.length} papers`);
    
    // DOM Elements
    const papersContainer = document.getElementById('papers-container');
    const detailSection = document.getElementById('detail-section');
    const paperDetail = document.getElementById('paper-detail');
    const mainSearch = document.getElementById('main-search');
    const emptyState = document.getElementById('empty-state');
    const loadingState = document.querySelector('.loading-state');
    const feedTitle = document.getElementById('feed-title');
    const totalPapersEl = document.getElementById('total-papers');
    const showingPapersEl = document.getElementById('showing-papers');
    const lastUpdatedEl = document.getElementById('last-updated');
    const toggleAbstractsBtn = document.getElementById('toggle-abstracts');
    const sortByDateBtn = document.getElementById('sort-by-date');
    const backToListBtn = document.getElementById('back-to-list');
    const categoryCards = document.querySelectorAll('.category-card');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const navLinks = document.querySelectorAll('.nav-link');
    const citationModal = document.getElementById('citation-modal');
    const modalCloseBtn = document.querySelector('.modal-close');
    
    // Color mapping for categories
    const categoryColors = {
        'cs.AI': '#8b5cf6',
        'cs.CV': '#10b981',
        'cs.LG': '#0ea5e9',
        'cs.CL': '#f59e0b',
        'cs.RO': '#ef4444',
        'cs.NE': '#ec4899',
        'cs.AR': '#8b5cf6',
        'cs.CC': '#f59e0b',
        'cs.CE': '#10b981',
        'cs.SI': '#8b5cf6',
        'default': '#64748b'
    };
    
    // Category names for display
    const categoryNames = {
        'cs.AI': 'Artificial Intelligence',
        'cs.CV': 'Computer Vision',
        'cs.LG': 'Machine Learning',
        'cs.CL': 'Computational Linguistics',
        'cs.RO': 'Robotics',
        'cs.NE': 'Neural & Evolutionary',
        'cs.AR': 'Hardware Architecture',
        'cs.CC': 'Computational Complexity',
        'cs.CE': 'Computational Engineering',
        'default': 'Computer Science'
    };
    
    // State management
    let currentPapers = [...papers];
    let showAbstracts = true;
    let sortDescending = true;
    let currentCategory = 'all';
    let favorites = JSON.parse(localStorage.getItem('arxiv_favorites')) || [];
    
    // Initialize the application
    function init() {
        console.log('Initializing arXiv CS Daily...');
        
        // Update statistics
        updateStatistics(papers.length, papers.length);
        updateLastUpdated();
        
        // Hide loading state
        if (loadingState) {
            loadingState.style.display = 'none';
        }
        
        // Render all papers
        renderPapers(currentPapers);
        setupEventListeners();
        
        // Update favorites display
        updateFavorites();
    }
    
    // Render papers to the container
    function renderPapers(filteredPapers) {
        if (!papersContainer) {
            console.error('Papers container not found');
            return;
        }
        
        papersContainer.innerHTML = '';
        
        if (filteredPapers.length === 0) {
            if (emptyState) {
                emptyState.style.display = 'block';
            }
            papersContainer.style.display = 'none';
            updateStatistics(papers.length, 0);
            return;
        }
        
        if (emptyState) {
            emptyState.style.display = 'none';
        }
        papersContainer.style.display = 'grid';
        
        // Sort papers
        let sortedPapers = [...filteredPapers];
        if (sortDescending) {
            sortedPapers.sort((a, b) => new Date(b.published) - new Date(a.published));
        } else {
            sortedPapers.sort((a, b) => new Date(a.published) - new Date(b.published));
        }
        
        // Create and append paper cards
        sortedPapers.forEach(paper => {
            const paperCard = createPaperCard(paper);
            papersContainer.appendChild(paperCard);
        });
        
        updateStatistics(papers.length, filteredPapers.length);
    }
    
    // Create a paper card element
    function createPaperCard(paper) {
        const card = document.createElement('div');
        card.className = 'paper-card';
        card.dataset.id = paper.id;
        
        // Format authors (limit to 3)
        const authors = paper.authors || [];
        const authorDisplay = authors.length > 3 
            ? `${authors.slice(0, 3).join(', ')} et al.` 
            : authors.join(', ');
        
        // Format date
        const date = new Date(paper.published).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Get primary category
        const primaryCategory = paper.categories && paper.categories.length > 0 
            ? paper.categories[0] 
            : 'default';
        const categoryColor = categoryColors[primaryCategory] || categoryColors.default;
        const categoryName = categoryNames[primaryCategory] || categoryNames.default;
        
        // Create categories badges
        const categoriesHTML = paper.categories ? paper.categories.map(cat => 
            `<span class="category-badge" data-category="${cat}" style="color: ${categoryColors[cat] || categoryColors.default}">${cat}</span>`
        ).join('') : '';
        
        // Check if paper is favorited
        const isFavorited = favorites.includes(paper.id);
        const favoriteIcon = isFavorited ? 'fas fa-star' : 'far fa-star';
        const favoriteText = isFavorited ? 'Favorited' : 'Favorite';
        const favoriteClass = isFavorited ? 'favorite' : '';
        
        // Abstract display logic
        const abstract = paper.abstract || 'No abstract available';
        const abstractDisplay = showAbstracts ? `
            <div class="paper-abstract">
                <p>${abstract.length > 250 ? abstract.substring(0, 250) + '...' : abstract}</p>
                ${abstract.length > 250 ? `<button class="action-btn view-more" data-id="${paper.id}">Read More</button>` : ''}
            </div>
        ` : '';
        
        card.innerHTML = `
            <div class="paper-header">
                <div class="paper-categories">${categoriesHTML}</div>
                <h3 class="paper-title" data-id="${paper.id}">${paper.title || 'Untitled'}</h3>
                <div class="paper-meta">
                    <span class="paper-authors">
                        <i class="fas fa-users"></i> ${authorDisplay}
                    </span>
                    <span class="paper-date">
                        <i class="far fa-calendar"></i> ${date}
                    </span>
                </div>
            </div>
            ${abstractDisplay}
            <div class="paper-footer">
                <div class="paper-actions">
                    <button class="action-btn ${favoriteClass} favorite-btn" data-id="${paper.id}">
                        <i class="${favoriteIcon}"></i> ${favoriteText}
                    </button>
                    <button class="action-btn cite-btn" data-id="${paper.id}">
                        <i class="fas fa-quote-right"></i> Cite
                    </button>
                </div>
                <div class="paper-links">
                    <a href="${paper.url || '#'}" class="paper-link pdf" target="_blank" rel="noopener noreferrer">
                        <i class="fas fa-file-pdf"></i> PDF
                    </a>
                    <a href="https://arxiv.org/abs/${paper.id}" class="paper-link arxiv" target="_blank" rel="noopener noreferrer">
                        <i class="fas fa-external-link-alt"></i> arXiv
                    </a>
                </div>
            </div>
        `;
        
        return card;
    }
    
    // Show paper detail view
    function showPaperDetail(paperId) {
        const paper = papers.find(p => p.id === paperId);
        if (!paper) {
            console.error('Paper not found:', paperId);
            return;
        }
        
        // Hide papers section, show detail section
        document.querySelector('.papers-section').style.display = 'none';
        detailSection.style.display = 'block';
        
        // Format authors
        const authors = paper.authors || [];
        const authorDisplay = authors.join(', ');
        
        // Format date
        const date = new Date(paper.published).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Get primary category
        const primaryCategory = paper.categories && paper.categories.length > 0 
            ? paper.categories[0] 
            : 'default';
        const categoryColor = categoryColors[primaryCategory] || categoryColors.default;
        const categoryName = categoryNames[primaryCategory] || categoryNames.default;
        
        // Create categories badges
        const categoriesHTML = paper.categories ? paper.categories.map(cat => 
            `<span class="category-badge" data-category="${cat}" style="color: ${categoryColors[cat] || categoryColors.default}">${cat}</span>`
        ).join('') : '';
        
        // Check if paper is favorited
        const isFavorited = favorites.includes(paper.id);
        const favoriteIcon = isFavorited ? 'fas fa-star' : 'far fa-star';
        const favoriteText = isFavorited ? 'Favorited' : 'Add to Favorites';
        
        // Generate citation
        const bibtexCitation = generateBibtexCitation(paper);
        const apaCitation = generateAPACitation(paper);
        
        paperDetail.innerHTML = `
            <div class="paper-detail-card">
                <div class="paper-detail-header">
                    <div class="paper-detail-categories">${categoriesHTML}</div>
                    <h2 class="paper-detail-title">${paper.title || 'Untitled'}</h2>
                    <div class="paper-detail-meta">
                        <div class="meta-item">
                            <i class="fas fa-users"></i>
                            <strong>Authors:</strong> ${authorDisplay}
                        </div>
                        <div class="meta-item">
                            <i class="far fa-calendar"></i>
                            <strong>Published:</strong> ${date}
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-tag"></i>
                            <strong>Category:</strong> ${categoryName} (${primaryCategory})
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-hashtag"></i>
                            <strong>arXiv ID:</strong> ${paper.id}
                        </div>
                    </div>
                </div>
                
                <div class="paper-detail-abstract">
                    <h3>Abstract</h3>
                    <p>${paper.abstract || 'No abstract available.'}</p>
                </div>
                
                <div class="paper-detail-links">
                    <h3>Links</h3>
                    <div class="link-buttons">
                        <a href="${paper.url || '#'}" class="paper-link pdf" target="_blank" rel="noopener noreferrer">
                            <i class="fas fa-file-pdf"></i> Download PDF
                        </a>
                        <a href="https://arxiv.org/abs/${paper.id}" class="paper-link arxiv" target="_blank" rel="noopener noreferrer">
                            <i class="fas fa-external-link-alt"></i> View on arXiv
                        </a>
                        <button class="action-btn detail-favorite-btn" data-id="${paper.id}">
                            <i class="${favoriteIcon}"></i> ${favoriteText}
                        </button>
                        <button class="action-btn detail-cite-btn" data-id="${paper.id}">
                            <i class="fas fa-quote-right"></i> Generate Citation
                        </button>
                    </div>
                </div>
                
                <div class="paper-detail-citations" style="display: none;">
                    <h3>Citations</h3>
                    <div class="citation-format">
                        <h4>BibTeX</h4>
                        <pre class="citation-code">${bibtexCitation}</pre>
                        <button class="copy-btn" data-text="${bibtexCitation}">
                            <i class="far fa-copy"></i> Copy BibTeX
                        </button>
                    </div>
                    <div class="citation-format">
                        <h4>APA Format</h4>
                        <pre class="citation-text">${apaCitation}</pre>
                        <button class="copy-btn" data-text="${apaCitation}">
                            <i class="far fa-copy"></i> Copy APA
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Update document title
        document.title = `${paper.title.substring(0, 50)}... - arXiv CS Daily`;
    }
    
    // Generate BibTeX citation
    function generateBibtexCitation(paper) {
        const authors = paper.authors || [];
        const authorString = authors.join(' and ');
        const year = new Date(paper.published).getFullYear();
        const categories = paper.categories ? paper.categories.join(', ') : '';
        
        return `@article{${paper.id.replace(/[^a-zA-Z0-9]/g, '_')},
    title = {${paper.title}},
    author = {${authorString}},
    year = {${year}},
    eprint = {${paper.id}},
    archivePrefix = {arXiv},
    primaryClass = {${paper.categories ? paper.categories[0] : ''}},
    url = {${paper.url}}
}`;
    }
    
    // Generate APA citation
    function generateAPACitation(paper) {
        const authors = paper.authors || [];
        let authorString;
        
        if (authors.length === 1) {
            authorString = authors[0];
        } else if (authors.length === 2) {
            authorString = `${authors[0]} & ${authors[1]}`;
        } else if (authors.length > 2) {
            authorString = `${authors.slice(0, -1).join(', ')}, & ${authors[authors.length - 1]}`;
        } else {
            authorString = 'Anonymous';
        }
        
        const year = new Date(paper.published).getFullYear();
        const date = new Date(paper.published).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        return `${authorString} (${year}, ${date}). ${paper.title}. arXiv preprint ${paper.id}.`;
    }
    
    // Toggle favorite status
    function toggleFavorite(paperId) {
        const index = favorites.indexOf(paperId);
        
        if (index === -1) {
            // Add to favorites
            favorites.push(paperId);
        } else {
            // Remove from favorites
            favorites.splice(index, 1);
        }
        
        // Save to localStorage
        localStorage.setItem('arxiv_favorites', JSON.stringify(favorites));
        
        // Update UI
        updateFavorites();
        
        // Re-render current view
        if (detailSection.style.display === 'block') {
            // Update detail view
            const favoriteBtn = document.querySelector('.detail-favorite-btn');
            if (favoriteBtn) {
                const isFavorited = favorites.includes(paperId);
                favoriteBtn.innerHTML = isFavorited 
                    ? '<i class="fas fa-star"></i> Favorited'
                    : '<i class="far fa-star"></i> Add to Favorites';
            }
        }
        
        // Re-render papers list
        renderPapers(currentPapers);
    }
    
    // Update favorites display
    function updateFavorites() {
        const favoriteCount = favorites.length;
        const favoriteLink = document.getElementById('favorites-link');
        if (favoriteLink) {
            favoriteLink.textContent = `Favorites (${favoriteCount})`;
        }
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Search functionality
        if (mainSearch) {
            mainSearch.addEventListener('input', debounce(function(e) {
                const searchTerm = e.target.value.toLowerCase().trim();
                
                if (searchTerm === '') {
                    currentPapers = [...papers];
                    renderPapers(currentPapers);
                    feedTitle.textContent = currentCategory === 'all' 
                        ? 'Latest Papers' 
                        : `${categoryNames[currentCategory] || currentCategory} Papers`;
                    return;
                }
                
                currentPapers = papers.filter(paper => {
                    const titleMatch = paper.title && paper.title.toLowerCase().includes(searchTerm);
                    const abstractMatch = paper.abstract && paper.abstract.toLowerCase().includes(searchTerm);
                    const authorMatch = paper.authors && paper.authors.some(author => 
                        author.toLowerCase().includes(searchTerm)
                    );
                    const categoryMatch = paper.categories && paper.categories.some(cat =>
                        cat.toLowerCase().includes(searchTerm)
                    );
                    
                    return titleMatch || abstractMatch || authorMatch || categoryMatch;
                });
                
                renderPapers(currentPapers);
                feedTitle.textContent = `Search Results (${currentPapers.length})`;
            }, 300));
        }
        
        // Category filtering
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const category = this.dataset.category;
                filterByCategory(category);
            });
        });
        
        categoryCards.forEach(card => {
            card.addEventListener('click', function() {
                const category = this.dataset.category;
                filterByCategory(category);
            });
        });
        
        // Navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const text = this.textContent.trim().toLowerCase();
                
                if (text.includes('all')) {
                    filterByCategory('all');
                } else if (text.includes('favorites')) {
                    showFavorites();
                } else if (text.includes('home')) {
                    filterByCategory('all');
                }
            });
        });
        
        // View controls
        if (toggleAbstractsBtn) {
            toggleAbstractsBtn.addEventListener('click', function() {
                showAbstracts = !showAbstracts;
                this.innerHTML = showAbstracts 
                    ? '<i class="fas fa-eye-slash"></i> Hide Abstracts'
                    : '<i class="fas fa-eye"></i> Show Abstracts';
                renderPapers(currentPapers);
            });
        }
        
        if (sortByDateBtn) {
            sortByDateBtn.addEventListener('click', function() {
                sortDescending = !sortDescending;
                this.innerHTML = sortDescending
                    ? '<i class="fas fa-sort-amount-down"></i> Newest First'
                    : '<i class="fas fa-sort-amount-up"></i> Oldest First';
                renderPapers(currentPapers);
            });
        }
        
        // Back to list button
        if (backToListBtn) {
            backToListBtn.addEventListener('click', function() {
                detailSection.style.display = 'none';
                document.querySelector('.papers-section').style.display = 'block';
                document.title = 'arXiv CS Daily - Track Latest Computer Science Research';
            });
        }
        
        // Event delegation for paper cards
        papersContainer.addEventListener('click', function(e) {
            const paperCard = e.target.closest('.paper-card');
            if (!paperCard) return;
            
            const paperId = paperCard.dataset.id;
            
            // Paper title click
            if (e.target.classList.contains('paper-title') || e.target.closest('.paper-title')) {
                showPaperDetail(paperId);
                return;
            }
            
            // Favorite button
            if (e.target.classList.contains('favorite-btn') || e.target.closest('.favorite-btn')) {
                e.stopPropagation();
                toggleFavorite(paperId);
                return;
            }
            
            // Cite button
            if (e.target.classList.contains('cite-btn') || e.target.closest('.cite-btn')) {
                e.stopPropagation();
                showCitationModal(paperId);
                return;
            }
            
            // Read more button
            if (e.target.classList.contains('view-more') || e.target.closest('.view-more')) {
                e.stopPropagation();
                showPaperDetail(paperId);
                return;
            }
        });
        
        // Event delegation for detail view
        if (paperDetail) {
            paperDetail.addEventListener('click', function(e) {
                // Favorite button in detail view
                if (e.target.classList.contains('detail-favorite-btn') || e.target.closest('.detail-favorite-btn')) {
                    const btn = e.target.classList.contains('detail-favorite-btn') 
                        ? e.target 
                        : e.target.closest('.detail-favorite-btn');
                    toggleFavorite(btn.dataset.id);
                    return;
                }
                
                // Cite button in detail view
                if (e.target.classList.contains('detail-cite-btn') || e.target.closest('.detail-cite-btn')) {
                    const btn = e.target.classList.contains('detail-cite-btn') 
                        ? e.target 
                        : e.target.closest('.detail-cite-btn');
                    showCitationModal(btn.dataset.id);
                    return;
                }
            });
        }
        
        // Modal close
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', function() {
                citationModal.classList.remove('active');
            });
        }
        
        // Close modal when clicking outside
        citationModal.addEventListener('click', function(e) {
            if (e.target === citationModal) {
                citationModal.classList.remove('active');
            }
        });
        
        // Copy citation buttons
        citationModal.addEventListener('click', function(e) {
            if (e.target.classList.contains('copy-btn') || e.target.closest('.copy-btn')) {
                const btn = e.target.classList.contains('copy-btn') 
                    ? e.target 
                    : e.target.closest('.copy-btn');
                const text = btn.dataset.text;
                
                navigator.clipboard.writeText(text).then(() => {
                    const originalText = btn.innerHTML;
                    btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                    }, 2000);
                });
            }
        });
        
        // Footer category links
        document.querySelectorAll('.footer-column a[data-category]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const category = this.dataset.category;
                filterByCategory(category);
            });
        });
        
        // Dropdown category links
        document.querySelectorAll('.dropdown-item[data-category]').forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const category = this.dataset.category;
                filterByCategory(category);
            });
        });
    }
    
    // Filter papers by category
    function filterByCategory(category) {
        currentCategory = category;
        
        if (category === 'all') {
            currentPapers = [...papers];
            feedTitle.textContent = 'Latest Papers';
        } else {
            currentPapers = papers.filter(paper => 
                paper.categories && paper.categories.includes(category)
            );
            feedTitle.textContent = `${categoryNames[category] || category} Papers (${currentPapers.length})`;
        }
        
        renderPapers(currentPapers);
        
        // Update active nav link
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Scroll to papers section
        document.querySelector('.papers-section').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Show favorites
    function showFavorites() {
        currentPapers = papers.filter(paper => favorites.includes(paper.id));
        feedTitle.textContent = `Favorites (${currentPapers.length})`;
        renderPapers(currentPapers);
        
        // Update active nav link
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Note: Would need to add active class to favorites link
    }
    
    // Show citation modal
    function showCitationModal(paperId) {
        const paper = papers.find(p => p.id === paperId);
        if (!paper) return;
        
        const bibtexCitation = generateBibtexCitation(paper);
        const apaCitation = generateAPACitation(paper);
        
        document.getElementById('bibtex-citation').textContent = bibtexCitation;
        document.getElementById('apa-citation').textContent = apaCitation;
        
        citationModal.classList.add('active');
    }
    
    // Update statistics
    function updateStatistics(total, showing) {
        if (totalPapersEl) totalPapersEl.textContent = total;
        if (showingPapersEl) showingPapersEl.textContent = showing;
    }
    
    // Update last updated timestamp
    function updateLastUpdated() {
        if (lastUpdatedEl) {
            const now = new Date();
            const options = {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            lastUpdatedEl.textContent = now.toLocaleDateString('en-US', options);
        }
    }
    
    // Debounce function for search
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Initialize the app
    init();
});