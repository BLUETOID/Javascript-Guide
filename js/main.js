/**
 * JavaScript Guide - Main JavaScript File
 * Handles interactivity, navigation, and code features
 */

(function() {
    'use strict';

    // ================================================
    // DOM Ready
    // ================================================
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initSearch();
        initCodeBlocks();
        initTableOfContents();
        initSmoothScroll();
        initMobileMenu();
    });

    // ================================================
    // Navigation
    // ================================================
    function initNavigation() {
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            lastScrollY = window.scrollY;
        }, { passive: true });
    }

    // ================================================
    // Search Functionality
    // ================================================
    function initSearch() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;

        const topics = [
            { title: 'Introduction & Setup', url: 'topics/01-introduction.html', phase: 'Foundations' },
            { title: 'Basic Syntax & Fundamentals', url: 'topics/02-basic-syntax.html', phase: 'Foundations' },
            { title: 'Control Flow', url: 'topics/03-control-flow.html', phase: 'Foundations' },
            { title: 'Functions Basics', url: 'topics/04-functions-basics.html', phase: 'Foundations' },
            { title: 'Data Structures', url: 'topics/05-data-structures.html', phase: 'Foundations' },
            { title: 'Advanced Functions', url: 'topics/06-advanced-functions.html', phase: 'Intermediate' },
            { title: 'Array Methods', url: 'topics/07-array-methods.html', phase: 'Intermediate' },
            { title: 'Object-Oriented Programming', url: 'topics/08-oop.html', phase: 'Intermediate' },
            { title: 'Asynchronous JavaScript', url: 'topics/09-async-javascript.html', phase: 'Intermediate' },
            { title: 'DOM Manipulation', url: 'topics/10-dom-manipulation.html', phase: 'Intermediate' },
            { title: 'ES6+ Modern Features', url: 'topics/11-es6-features.html', phase: 'Advanced' },
            { title: 'Advanced Async Patterns', url: 'topics/12-async-patterns.html', phase: 'Advanced' },
            { title: 'Functional Programming', url: 'topics/13-functional-programming.html', phase: 'Advanced' },
            { title: 'Design Patterns', url: 'topics/14-design-patterns.html', phase: 'Advanced' },
            { title: 'Error Handling & Debugging', url: 'topics/15-error-handling.html', phase: 'Advanced' },
            { title: 'Performance Optimization', url: 'topics/16-performance.html', phase: 'Advanced' },
            { title: 'Engine Internals', url: 'topics/17-engine-internals.html', phase: 'Expert' },
            { title: 'Advanced Design Patterns', url: 'topics/18-advanced-patterns.html', phase: 'Expert' },
            { title: 'Metaprogramming', url: 'topics/19-metaprogramming.html', phase: 'Expert' },
            { title: 'Regular Expressions', url: 'topics/20-regex.html', phase: 'Expert' },
            { title: 'Web APIs', url: 'topics/21-web-apis.html', phase: 'Expert' },
            { title: 'Testing & Quality', url: 'topics/22-testing.html', phase: 'Expert' },
            { title: 'Build Tools & Modules', url: 'topics/23-build-tools.html', phase: 'Expert' },
            { title: 'Security Best Practices', url: 'topics/24-security.html', phase: 'Expert' }
        ];

        let searchResults = null;

        searchInput.addEventListener('focus', function() {
            if (!searchResults) {
                searchResults = createSearchResults();
            }
        });

        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase().trim();
            
            if (!searchResults) {
                searchResults = createSearchResults();
            }

            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }

            const filtered = topics.filter(topic => 
                topic.title.toLowerCase().includes(query) ||
                topic.phase.toLowerCase().includes(query)
            );

            renderSearchResults(filtered, searchResults);
        });

        searchInput.addEventListener('blur', function() {
            setTimeout(() => {
                if (searchResults) {
                    searchResults.style.display = 'none';
                }
            }, 200);
        });

        function createSearchResults() {
            const container = document.createElement('div');
            container.className = 'search-results';
            container.style.cssText = `
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: #ffffff;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                margin-top: 4px;
                max-height: 400px;
                overflow-y: auto;
                display: none;
                z-index: 1000;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            `;
            searchInput.parentElement.style.position = 'relative';
            searchInput.parentElement.appendChild(container);
            return container;
        }

        function renderSearchResults(results, container) {
            if (results.length === 0) {
                container.innerHTML = `
                    <div style="padding: 16px; text-align: center; color: #64748b; font-size: 14px;">
                        No topics found
                    </div>
                `;
            } else {
                container.innerHTML = results.map(topic => `
                    <a href="${topic.url}" style="
                        display: block;
                        padding: 12px 16px;
                        border-bottom: 1px solid #f1f5f9;
                        color: #1e293b;
                        text-decoration: none;
                        transition: background-color 150ms ease;
                    " onmouseover="this.style.backgroundColor='#f8fafc'" onmouseout="this.style.backgroundColor='transparent'">
                        <div style="font-weight: 500; font-size: 14px;">${topic.title}</div>
                        <div style="font-size: 12px; color: #64748b; margin-top: 2px;">${topic.phase}</div>
                    </a>
                `).join('');
            }
            container.style.display = 'block';
        }
    }

    // ================================================
    // Code Blocks with Copy Button
    // ================================================
    function initCodeBlocks() {
        // Handle existing code blocks with header
        const codeBlocks = document.querySelectorAll('.code-block');
        codeBlocks.forEach(block => {
            const copyBtn = block.querySelector('.code-block-copy');
            if (copyBtn) {
                copyBtn.addEventListener('click', function() {
                    const code = block.querySelector('code');
                    copyToClipboard(code.textContent, copyBtn);
                });
            }
        });

        // Add copy button to plain pre > code blocks
        const preTags = document.querySelectorAll('pre:not(.code-block pre)');
        preTags.forEach(pre => {
            if (pre.querySelector('code')) {
                addCopyButton(pre);
            }
        });
    }

    function addCopyButton(pre) {
        const wrapper = document.createElement('div');
        wrapper.className = 'code-block';
        wrapper.style.position = 'relative';
        
        const button = document.createElement('button');
        button.className = 'code-block-copy';
        button.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            Copy
        `;
        button.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 4px 8px;
            background: #f1f5f9;
            border: 1px solid #e2e8f0;
            border-radius: 4px;
            font-size: 12px;
            color: #64748b;
            cursor: pointer;
            opacity: 0;
            transition: opacity 150ms ease, background-color 150ms ease;
        `;
        
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);
        wrapper.appendChild(button);

        wrapper.addEventListener('mouseenter', () => {
            button.style.opacity = '1';
        });

        wrapper.addEventListener('mouseleave', () => {
            button.style.opacity = '0';
        });

        button.addEventListener('click', function() {
            const code = pre.querySelector('code');
            copyToClipboard(code ? code.textContent : pre.textContent, button);
        });
    }

    function copyToClipboard(text, button) {
        navigator.clipboard.writeText(text).then(() => {
            const originalHTML = button.innerHTML;
            button.innerHTML = `
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Copied!
            `;
            button.classList.add('copied');
            
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    }

    // ================================================
    // Table of Contents
    // ================================================
    function initTableOfContents() {
        const toc = document.querySelector('.toc-list');
        const headings = document.querySelectorAll('.topic-main h2[id], .topic-main h3[id]');
        
        if (!toc || headings.length === 0) return;

        // Highlight active section on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    updateActiveTocLink(id);
                }
            });
        }, {
            rootMargin: '-80px 0px -80% 0px'
        });

        headings.forEach(heading => {
            observer.observe(heading);
        });

        function updateActiveTocLink(id) {
            const links = toc.querySelectorAll('a');
            links.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    }

    // ================================================
    // Smooth Scroll
    // ================================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without jumping
                    history.pushState(null, null, targetId);
                }
            });
        });
    }

    // ================================================
    // Mobile Menu
    // ================================================
    function initMobileMenu() {
        const menuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        
        if (!menuBtn || !navLinks) return;

        let mobileMenu = null;

        menuBtn.addEventListener('click', function() {
            if (!mobileMenu) {
                mobileMenu = createMobileMenu();
            }
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });

        function createMobileMenu() {
            const menu = document.createElement('div');
            menu.className = 'mobile-menu';
            menu.innerHTML = `
                <div class="mobile-menu-overlay"></div>
                <div class="mobile-menu-content">
                    <div class="mobile-menu-header">
                        <span class="mobile-menu-title">Menu</span>
                        <button class="mobile-menu-close" aria-label="Close menu">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <nav class="mobile-menu-nav">
                        <a href="#foundations" class="mobile-menu-link">Foundations</a>
                        <a href="#intermediate" class="mobile-menu-link">Intermediate</a>
                        <a href="#advanced" class="mobile-menu-link">Advanced</a>
                        <a href="#expert" class="mobile-menu-link">Expert</a>
                    </nav>
                </div>
            `;

            // Add styles
            const style = document.createElement('style');
            style.textContent = `
                .mobile-menu {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 2000;
                    visibility: hidden;
                    opacity: 0;
                    transition: visibility 0s 0.3s, opacity 0.3s ease;
                }
                .mobile-menu.open {
                    visibility: visible;
                    opacity: 1;
                    transition: visibility 0s, opacity 0.3s ease;
                }
                .mobile-menu-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.5);
                }
                .mobile-menu-content {
                    position: absolute;
                    top: 0;
                    right: 0;
                    bottom: 0;
                    width: 280px;
                    background: #ffffff;
                    transform: translateX(100%);
                    transition: transform 0.3s ease;
                }
                .mobile-menu.open .mobile-menu-content {
                    transform: translateX(0);
                }
                .mobile-menu-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 16px;
                    border-bottom: 1px solid #e2e8f0;
                }
                .mobile-menu-title {
                    font-weight: 600;
                    font-size: 18px;
                    color: #1e293b;
                }
                .mobile-menu-close {
                    background: none;
                    border: none;
                    padding: 8px;
                    cursor: pointer;
                    color: #64748b;
                }
                .mobile-menu-nav {
                    padding: 16px;
                }
                .mobile-menu-link {
                    display: block;
                    padding: 12px 16px;
                    font-size: 16px;
                    color: #1e293b;
                    border-radius: 8px;
                    transition: background-color 150ms ease;
                }
                .mobile-menu-link:hover {
                    background-color: #f8fafc;
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(menu);

            // Close handlers
            menu.querySelector('.mobile-menu-overlay').addEventListener('click', () => {
                menu.classList.remove('open');
                document.body.style.overflow = '';
            });

            menu.querySelector('.mobile-menu-close').addEventListener('click', () => {
                menu.classList.remove('open');
                document.body.style.overflow = '';
            });

            menu.querySelectorAll('.mobile-menu-link').forEach(link => {
                link.addEventListener('click', () => {
                    menu.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });

            return menu;
        }
    }

    // ================================================
    // Utility Functions
    // ================================================
    
    // Debounce function for performance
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

    // Throttle function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

})();
