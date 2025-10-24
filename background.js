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

browser.contextMenus.create({
    id: "addMigrationLayouts",
    title: "addMigrationLayouts",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "addMigrationLayouts" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/addMigrationLayouts.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "convertHexColorToRGBA",
    title: "convertHexColorToRGBA",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "convertHexColorToRGBA" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Convert Hex color to RGBA.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "CopyContainersToAnotherLayout",
    title: "Copy containers to another layout",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "CopyContainersToAnotherLayout" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Copy containers to another layout.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "copyGoogleTranslate",
    title: "copyGoogleTranslate",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "copyGoogleTranslate" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/copyGoogleTranslate.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "copyLinks",
    title: "copyLinks",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "copyLinks" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/copyLinks.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "cp-FixBadJavaScript",
    title: "cp-FixBadJavaScript",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "cp-FixBadJavaScript" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/cp-FixBadJavaScript.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "createExampleNewsItems",
    title: "createExampleNewsItems",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "createExampleNewsItems" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/createExampleNewsItems.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Expand all items in task tracker",
    title: "Expand all items in task tracker",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Expand all items in task tracker" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Expand all items in task tracker.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Export current theme",
    title: "Export current theme",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Export current theme" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Export current theme.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Generate client pdf",
    title: "Generate client pdf",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Generate client pdf" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Generate client pdf.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Generate client timeline",
    title: "Generate client timeline",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Generate client timeline" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Generate client timeline.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Import theme",
    title: "Import theme",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Import theme" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Import theme.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "importLinks",
    title: "importLinks",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "importLinks" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/importLinks.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Insert color palette code",
    title: "Insert color palette code",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Insert color palette code" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Insert color palette code.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "insertPoweredByHTML",
    title: "insertPoweredByHTML",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "insertPoweredByHTML" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/insertPoweredByHTML.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Open all pages",
    title: "Open all pages",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Open all pages" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Open all pages.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Prepend text to widget skins",
    title: "Prepend text to widget skins",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Prepend text to widget skins" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Prepend text to widget skins.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Set inheritance on containers with widgets",
    title: "Set inheritance on containers with widgets",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Set inheritance on containers with widgets" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Set inheritance on containers with widgets.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Setup calendar widget skin",
    title: "Setup calendar widget skin",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Setup calendar widget skin" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Setup calendar widget skin.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Setup default theme options",
    title: "Setup default theme options",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Setup default theme options" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Setup default theme options.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Setup default widget option sets",
    title: "Setup default widget option sets",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Setup default widget option sets" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Setup default widget option sets.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Setup default widget skin",
    title: "Setup default widget skin",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Setup default widget skin" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Setup default widget skin.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Setup graphic links skin",
    title: "Setup graphic links skin",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Setup graphic links skin" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Setup graphic links skin.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "Setup Share and Site Tools widget skin",
    title: "Setup Share and Site Tools widget skin",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "Setup Share and Site Tools widget skin" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/Setup Share and Site Tools widget skin.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "setupDefaultQuickLinks",
    title: "setupDefaultQuickLinks",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "setupDefaultQuickLinks" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/setupDefaultQuickLinks.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "setupDefaultsV2",
    title: "setupDefaultsV2",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "setupDefaultsV2" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/setupDefaultsV2.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "setupMegaMenu",
    title: "setupMegaMenu",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "setupMegaMenu" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/setupMegaMenu.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "setupPopularQuickLinks",
    title: "setupPopularQuickLinks",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "setupPopularQuickLinks" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/setupPopularQuickLinks.js"
            });
        });
    }
});

browser.contextMenus.create({
    id: "sortStaffDirectory",
    title: "sortStaffDirectory",
    contexts: ["page", "selection"]
    }
);

browser.contextMenus.onClicked.addListener((info) => {
    switch (info.menuItemId) {
        case "sortStaffDirectory" :
        browser.tabs.executeScript({
            file: "scripts/external/jquery-3.3.1.min.js"
        }
        , () => {
            browser.tabs.executeScript({
                file: "scripts/on-demand/sortStaffDirectory.js"
            });
        });
    }
});