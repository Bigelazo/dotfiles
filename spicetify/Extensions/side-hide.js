/**
 * Extension: Hide Right Sidebar & Icons
 * Description: 
 * This Spicetify extension permanently hides the right sidebar ("Now Playing" view) 
 * from the Spotify desktop interface. It also removes the associated toggle icons 
 * located in the extra controls section of the bottom playbar to prevent users 
 * from interacting with a hidden component.
 * * Technical Details:
 * - Injects a custom CSS <style> tag into the document head.
 * - Targets `.Root__right-sidebar` to remove the sidebar completely.
 * - Modifies `.Root__top-container` to remove the right-side grid column.
 * - Targets the toggle button in the playbar using `data-testid="control-button-npv"` 
 * and generic `aria-label` attributes to ensure it remains hidden regardless of locale.
 * - Polls for the `Spicetify` global object to ensure safe execution.
 * * Installation:
 * 1. Save this file as `hideRightSidebar.js` in the Spicetify Extensions folder.
 * 2. Run `spicetify config extensions hideRightSidebar.js` in the terminal.
 * 3. Run `spicetify apply` to reload Spotify.
 */
(function sideHide() {
    if (!Spicetify.Player || !Spicetify.Platform) {
        setTimeout(hideRightSidebar, 100);
        return;
    }

    const style = document.createElement("style");
    
    style.innerHTML = `
        .Root__right-sidebar {
            display: none !important;
            width: 0px !important;
        }

        .Root__top-container {
            grid-template-columns: auto 1fr 0px !important;
        }

        button[data-testid="control-button-npv"],
        button[aria-label="Now Playing View"],
        button[aria-label="Now playing view"] {
            display: none !important;
        }
    `;
    
    document.head.appendChild(style);
})();
