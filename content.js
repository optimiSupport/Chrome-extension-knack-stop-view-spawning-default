// Track which checkboxes we've already unchecked
// to avoid repeatedly unchecking them
const uncheckedCheckboxes = new Set();

/**
 * Uncheck a checkbox if it's checked and we haven't
 * unchecked it yet
 */
function uncheckIfNeeded(checkbox) {
  if (
    checkbox &&
    checkbox.checked &&
    !uncheckedCheckboxes.has(checkbox.id)
  ) {
    checkbox.checked = false;
    // Trigger change event so Vue.js knows about it
    checkbox.dispatchEvent(new Event('change', {
      bubbles: true
    }));
    uncheckedCheckboxes.add(checkbox.id);
  }
}

/**
 * Find and uncheck the target checkboxes
 */
function uncheckTargetCheckboxes() {
  const multiformCheckbox =
    document.getElementById('multiform');
  const multiDetailsCheckbox =
    document.getElementById('multiDetails');

  uncheckIfNeeded(multiformCheckbox);
  uncheckIfNeeded(multiDetailsCheckbox);
}

// Run immediately in case checkboxes are already
// in the DOM
uncheckTargetCheckboxes();

// Watch for dynamically added content (Vue.js renders
// after initial page load)
const observer = new MutationObserver(() => {
  uncheckTargetCheckboxes();
});

// Start observing the document body for changes
observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Also run when DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    uncheckTargetCheckboxes();
  });
} else {
  // DOM already loaded
  uncheckTargetCheckboxes();
}

