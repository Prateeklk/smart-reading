// Popup script for managing settings
document.addEventListener('DOMContentLoaded', async () => {
    const apiKeyInput = document.getElementById('apiKey');
    const saveBtn = document.getElementById('saveBtn');
    const status = document.getElementById('status');
  
    // Load existing API key
    try {
      const response = await chrome.runtime.sendMessage({ action: 'getApiKey' });
      if (response.success && response.apiKey) {
        apiKeyInput.value = response.apiKey;
      }
    } catch (error) {
      console.error('Error loading API key:', error);
    }
  
    // Save API key
    saveBtn.addEventListener('click', async () => {
      const apiKey = apiKeyInput.value.trim();
      
      if (!apiKey) {
        showStatus('Please enter an API key', 'error');
        return;
      }
  
      if (!apiKey.startsWith('sk-')) {
        showStatus('API key should start with "sk-"', 'error');
        return;
      }
  
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving...';
  
      try {
        const response = await chrome.runtime.sendMessage({
          action: 'saveApiKey',
          apiKey: apiKey
        });
  
        if (response.success) {
          showStatus('API key saved successfully!', 'success');
        } else {
          showStatus('Failed to save API key: ' + response.error, 'error');
        }
      } catch (error) {
        showStatus('Error saving API key: ' + error.message, 'error');
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Save API Key';
      }
    });
  
    // Allow Enter key to save
    apiKeyInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        saveBtn.click();
      }
    });
  
    function showStatus(message, type) {
      status.textContent = message;
      status.className = `status ${type}`;
      status.classList.remove('hidden');
  
      // Hide status after 3 seconds for success messages
      if (type === 'success') {
        setTimeout(() => {
          status.classList.add('hidden');
        }, 3000);
      }
    }
  });