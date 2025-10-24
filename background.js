let windowId = null;

chrome.action.onClicked.addListener(async () => {
  // Check if window is already open
  if (windowId) {
    try {
      await chrome.windows.get(windowId);
      // Window exists, focus it
      chrome.windows.update(windowId, { focused: true });
      return;
    } catch (e) {
      // Window was closed, create a new one
      windowId = null;
    }
  }
  
  // Create new window
  const displays = await chrome.system.display.getInfo();
  const primaryDisplay = displays[0];
  const screenWidth = primaryDisplay.bounds.width;
  
  const window = await chrome.windows.create({
    url: chrome.runtime.getURL('popup.html'),
    type: 'popup',
    width: 320,
    height: 450,
    left: screenWidth - 340,
    top: 100
  });
  
  windowId = window.id;
});

// Clear windowId when the window is closed
chrome.windows.onRemoved.addListener((closedWindowId) => {
  if (closedWindowId === windowId) {
    windowId = null;
  }
});
