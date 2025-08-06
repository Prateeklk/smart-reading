// Content script that runs on all web pages
class SmartReadingAssistant {
    constructor() {
      this.tooltip = null;
      this.isProcessing = false;
      this.init();
    }
  
    init() {
      // Add event listeners for text selection
      document.addEventListener('mouseup', (e) => this.handleTextSelection(e));
      document.addEventListener('mousedown', () => this.hideTooltip());
      document.addEventListener('scroll', () => this.hideTooltip());
      document.addEventListener('resize', () => this.hideTooltip());
    }
  
    async handleTextSelection(event) {
      const selection = window.getSelection();
      const selectedText = selection.toString().trim();
  
      if (selectedText.length === 0) {
        this.hideTooltip();
        return;
      }
  
      // Don't process very long selections (over 200 characters)
      if (selectedText.length > 200) {
        this.hideTooltip();
        return;
      }
  
      // Get the position for the tooltip
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
  
      // Show loading tooltip
      this.showLoadingTooltip(rect, selectedText);
  
      try {
        // Get explanation from background script
        const response = await chrome.runtime.sendMessage({
          action: 'explainText',
          text: selectedText
        });
  
        if (response.success) {
          this.showTooltip(rect, selectedText, response.explanation);
        } else {
          this.showErrorTooltip(rect, response.error);
        }
      } catch (error) {
        console.error('Error getting explanation:', error);
        this.showErrorTooltip(rect, 'Failed to get explanation');
      }
    }
  
    showLoadingTooltip(rect, selectedText) {
      this.hideTooltip();
      
      this.tooltip = document.createElement('div');
      this.tooltip.className = 'smart-reading-tooltip loading';
      this.tooltip.innerHTML = `
        <div class="tooltip-header">
          <span class="selected-text">"${selectedText}"</span>
          <button class="close-btn">&times;</button>
        </div>
        <div class="tooltip-content">
          <div class="loading-spinner"></div>
          <p>Getting explanation...</p>
        </div>
      `;
  
      this.positionTooltip(rect);
      document.body.appendChild(this.tooltip);
  
      // Add close button functionality
      this.tooltip.querySelector('.close-btn').addEventListener('click', () => {
        this.hideTooltip();
      });
    }
  
    showTooltip(rect, selectedText, explanation) {
      this.hideTooltip();
      
      this.tooltip = document.createElement('div');
      this.tooltip.className = 'smart-reading-tooltip';
      this.tooltip.innerHTML = `
        <div class="tooltip-header">
          <span class="selected-text">"${selectedText}"</span>
          <button class="close-btn">&times;</button>
        </div>
        <div class="tooltip-content">
          <div class="explanation">
            ${explanation.replace(/\n/g, '<br>')}
          </div>
        </div>
      `;
  
      this.positionTooltip(rect);
      document.body.appendChild(this.tooltip);
  
      // Add close button functionality
      this.tooltip.querySelector('.close-btn').addEventListener('click', () => {
        this.hideTooltip();
      });
  
      // Auto-hide after 10 seconds
      setTimeout(() => {
        this.hideTooltip();
      }, 10000);
    }
  
    showErrorTooltip(rect, error) {
      this.hideTooltip();
      
      this.tooltip = document.createElement('div');
      this.tooltip.className = 'smart-reading-tooltip error';
      this.tooltip.innerHTML = `
        <div class="tooltip-header">
          <span class="error-icon">⚠️</span>
          <button class="close-btn">&times;</button>
        </div>
        <div class="tooltip-content">
          <p class="error-message">${error}</p>
        </div>
      `;
  
      this.positionTooltip(rect);
      document.body.appendChild(this.tooltip);
  
      // Add close button functionality
      this.tooltip.querySelector('.close-btn').addEventListener('click', () => {
        this.hideTooltip();
      });
  
      // Auto-hide after 5 seconds
      setTimeout(() => {
        this.hideTooltip();
      }, 5000);
    }
  
    positionTooltip(rect) {
      if (!this.tooltip) return;
  
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
      
      let top = rect.bottom + scrollTop + 10;
      let left = rect.left + scrollLeft;
  
      // Adjust if tooltip would go off-screen
      const tooltipRect = this.tooltip.getBoundingClientRect();
      
      if (left + 350 > window.innerWidth) {
        left = window.innerWidth - 360;
      }
      
      if (top + tooltipRect.height > window.innerHeight + scrollTop) {
        top = rect.top + scrollTop - tooltipRect.height - 10;
      }
  
      this.tooltip.style.top = `${Math.max(10, top)}px`;
      this.tooltip.style.left = `${Math.max(10, left)}px`;
    }
  
    hideTooltip() {
      if (this.tooltip) {
        this.tooltip.remove();
        this.tooltip = null;
      }
    }
  }
  
  // Initialize the assistant when the page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      new SmartReadingAssistant();
    });
  } else {
    new SmartReadingAssistant();
  }