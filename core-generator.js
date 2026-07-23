/**
 * WROMO DYNAMIC CORE - 100% THEME AGNOSTIC
 * It does not contain any HTML or CSS elements.
 * It only extracts the data (including Multi-Sheet), saves it in LocalStorage, and renders it through 'maps.js'.
 */
(function (global) {
    "use strict";

    function extractJsonFromGoogleResponse(rawText) {
        const start = rawText.indexOf("{");
        const end = rawText.lastIndexOf("}");
        if (start === -1 || end === -1 || end <= start) throw new Error("Format invalid Google Sheet JSON.");
        return JSON.parse(rawText.slice(start, end + 1));
    }

    function processRows(rows, mappingFields) {
        return rows.map((row, index) => {
            const cells = row.c || [];
            // Helper to extract the value correctly and avoid errors 'null'
            const getVal = (colIndex) => {
                if (cells[colIndex] && cells[colIndex].v !== null && cells[colIndex].v !== undefined) {
                    return String(cells[colIndex].v).trim();
                }
                return "";
            };
            
            return {
                productId: getVal(mappingFields.productId) || `prod-${index}-${Math.random().toString(36).substr(2, 5)}`,
                title: getVal(mappingFields.title) || "Fără Titlu",
                imageUrl: getVal(mappingFields.imageUrl),
                pageUrl: getVal(mappingFields.pageUrl) || "#",
                description: getVal(mappingFields.description),
                price: getVal(mappingFields.price) || "",
                keywords: getVal(mappingFields.keywords),
                ratingStars: getVal(mappingFields.ratingStars),
                ratingText: getVal(mappingFields.ratingText),
                ratingUser: getVal(mappingFields.ratingUser),
                infoAdvanced: getVal(mappingFields.infoAdvanced)
            };
        }).filter(p => p.title !== "Untitled" && p.title.toLowerCase() !== "title"); 
    }

    async function initWromo() {
        const containers = document.querySelectorAll("[data-product-shop-grid]");
        if (!containers.length) return;

        for (let container of containers) {
            const sourceType = container.getAttribute("data-source-type") || "sheet";
            const sourceId = container.getAttribute("data-product-search-sheet-id");
            const jsonUrl = container.getAttribute("data-product-json-url");
            const mapName = container.getAttribute("data-product-search-map") || "default";
            const limit = parseInt(container.getAttribute("data-product-shop-limit"), 10) || 24;

            // Cautam tema in maps.js (care este in pagina utilizatorului)
            const themeMap = global.WromoMaps && global.WromoMaps[mapName];
            if (!themeMap) {
                console.error(`[Wromo] mapping '${mapName}' does not exist in wromo-maps.js. Verify the name.`);
                continue;
            }

            let allProducts = [];

            if (sourceType === "sheet" && sourceId) {
                // 1. Extract all comma-separated IDs (Multi-Sheet)
                const sheetIds = sourceId.split(',').map(id => id.trim()).filter(Boolean);
                
                // 2. Generate the exact key for Cache (e.g., wromo_data_multi_1StU..._default)
                const cacheKey = `wromo_data_multi_${sheetIds.join("_")}_default`;
                const cacheTimeKey = `${cacheKey}_time`;
                const cacheDuration = 1000 * 60 * 60; // 1 hour cache

                const cachedData = global.localStorage.getItem(cacheKey);
                const cachedTime = global.localStorage.getItem(cacheTimeKey);

                if (cachedData && cachedTime && (Date.now() - parseInt(cachedTime, 10) < cacheDuration)) {
                    console.log(`[Wromo] Using data from LocalStorage (Multi-Sheet) for ${sheetIds.length} sources.`);
                    allProducts = JSON.parse(cachedData);
                } else {
                    // 3. We download all tables simultaneously (Parallel for maximum speed)
                    const fetchPromises = sheetIds.map(async (singleId) => {
                        try {
                            const url = `https://docs.google.com/spreadsheets/d/${singleId}/gviz/tq?tqx=out:json&headers=0&cacheBust=${Date.now()}`;
                            const response = await fetch(url, { cache: "no-store" });
                            const rawText = await response.text();
                            const payload = extractJsonFromGoogleResponse(rawText);
                            const rows = payload.table && payload.table.rows ? payload.table.rows : [];
                            
                            return processRows(rows, themeMap.fields);
                        } catch (error) {
                            console.error(`[Wromo] Error extracting sheet ${singleId}:`, error);
                            return [];
                        }
                    });

                    // 4. We are waiting for everyone to download and unify them.
                    const resultsArray = await Promise.all(fetchPromises);
                    resultsArray.forEach(productsFromOneSheet => {
                        allProducts = allProducts.concat(productsFromOneSheet);
                    });

                    // 5. We save the final combined result in LocalStorage
                    if (allProducts.length > 0) {
                        global.localStorage.setItem(cacheKey, JSON.stringify(allProducts));
                        global.localStorage.setItem(cacheTimeKey, Date.now().toString());
                    }
                }

            } else if (sourceType === "json" && jsonUrl) {
                const cacheKey = `wromo_json_${global.btoa(jsonUrl).substring(0, 30).replace(/[^a-zA-Z0-9]/g, '')}`;
                const cacheTimeKey = `${cacheKey}_time`;
                const cacheDuration = 1000 * 60 * 60; // 1 hour cache

                const cachedData = global.localStorage.getItem(cacheKey);
                const cachedTime = global.localStorage.getItem(cacheTimeKey);

                if (cachedData && cachedTime && (Date.now() - parseInt(cachedTime, 10) < cacheDuration)) {
                    console.log("[Wromo] Using data from LocalStorage.");
                    allProducts = JSON.parse(cachedData);
                } else {
                    try {
                        const response = await fetch(jsonUrl, { cache: "no-store" });
                        if (response.ok) {
                            const data = await response.json();
                            allProducts = Array.isArray(data) ? data : [];
                            
                            if (allProducts.length > 0) {
                                global.localStorage.setItem(cacheKey, JSON.stringify(allProducts));
                                global.localStorage.setItem(cacheTimeKey, Date.now().toString());
                            }
                        }
                    } catch (err) {
                        console.error("[Wromo] JSON Fetch Network Error:", err);
                    }
                }
            }

            // Apply the product limit from settings
            const productsToRender = allProducts.slice(0, limit);

            // Turn the data into the theme's template (maps.js)
            if (productsToRender.length > 0) {
                const finalHtmlString = productsToRender.map(produs => themeMap.renderProduct(produs)).join("");
                // Random on the page while keeping the rest of the site structure intact
                container.innerHTML = finalHtmlString;
            } else {
                container.innerHTML = `<div class="col-12" style="width:100%; text-align:center; padding: 2rem;">Nu au fost găsite produse.</div>`;
            }
        }
    }

    // We start the engine after the site has loaded the DOM
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initWromo);
    } else {
        initWromo();
    }

})(window);
