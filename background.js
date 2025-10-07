browser.contextMenus.create({
    id: "createSitemap",
    title: "Generate Sitemap",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "createSitemap" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/createSitemap.js"
            });
        });
    }
});