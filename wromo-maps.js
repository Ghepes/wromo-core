// Wromo Maps JS: is a file where manually add generated content data. Below is just a tested code generated from the core-generator.js file, which is used to render the product cards on the page. The code is generated based on the data extracted from Google Sheets or JSON files, and it uses a specific theme map to render the products.
window.WromoMaps = window.WromoMaps || {};

window.WromoMaps["product-card"] = {
    // Column mapping dynamically generated from Dashboard
    fields: {
        productId: 0, title: 1, imageUrl: 2, pageUrl: 3, description: 4, price: 5, keywords: 6, ratingStars: 7, ratingText: 8
    },

    renderProduct: function(product) {
        return `
<div class="col-sm-6 col-lg-4 col-xl-3 mb-30">
                        <div class="card product-card">
                            <div class="card-body">
                                <div class="product-thumbnail position-relative">
                                    <span class="badge badge-danger top-right">New</span>
                                    <a href="${product.pageUrl || '#'}">
                                        <img class="first-img" src="${product.imageUrl || ''}" alt="thumbnail">
                                        <img class="second-img" src="${product.imageUrl || ''}" alt="thumbnail">
                                    </a>
                                    <!-- product links -->
                                    <ul class="product-links d-flex justify-content-center">
                                        <li>
                                            <a href="${product.pageUrl || '#'}">
                                                <span data-toggle="tooltip" data-placement="bottom"
                                                    title="add to wishlist" class="icon-heart"> </span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#" data-toggle="modal" data-target="#compare">
                                                <span data-toggle="tooltip" data-placement="bottom"
                                                    title="Add to compare" class="icon-shuffle"></span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#" data-toggle="modal" data-target="#quick-view">
                                                <span data-toggle="tooltip" data-placement="bottom" title="Quick view"
                                                    class="icon-magnifier"></span>
                                            </a>
                                        </li>
                                    </ul>
                                    <!-- product links end-->
                                </div>
                                <div class="product-desc py-0">
                                    <h3 class="title"><a href="${product.pageUrl || '#'}">New Luxury
                                            Men's
                                            Slim Fit Shirt Short Sleeve...</a></h3>
                                    <div class="star-rating">
                                        <span class="ion-ios-star"></span>
                                        <span class="ion-ios-star"></span>
                                        <span class="ion-ios-star"></span>
                                        <span class="ion-ios-star"></span>
                                        <span class="ion-ios-star de-selected"></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between">
                                        <h6 class="product-price"><del class="del">$23.90</del>
                                            <span class="onsale">$21.51</span></h6>
                                        <button class="pro-btn" data-toggle="modal" data-target="#add-to-cart"><i
                                                class="icon-basket"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- product-list End -->
                    </div>
        `;
    }
};
