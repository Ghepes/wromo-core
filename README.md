# wromo-core
Wromo core data trasform static



## TEST COPY SHEET:

https://docs.google.com/spreadsheets/d/1StUE2u2YhQAeyL0EfQcYNzGcHixkkO-IUaB8l_uPPhs/copy



## TEST DASH LOGIC:

1. https://cdn.jsdelivr.net/npm/wromo-core@1.0.1/dash/index.html


2. https://cdn.jsdelivr.net/npm/wromo-core@1.0.1/dash/v2_class.html   <!-- Generator logic via CLASS - which executes different logic from the index dashboard -->




## Image: insert data after Generate with Dash wromo-maps


![insert dinamic](image.png)



## INFO 

Dashboard generator for products section:

Example - shop page are static products:
I keep only one product and remove the rest of the static products! Section remains identical: only with one product.
I copy exactly the div of the unique product: I add it to the dashboard generator and it generates the content that I copy and add to "wromo-maps.js".

for testing you can copy "TEST COPY SHEET":
https://docs.google.com/spreadsheets/d/1StUE2u2YhQAeyL0EfQcYNzGcHixkkO-IUaB8l_uPPhs/copy

If you change the maps name, check that the same name exists everywhere!

1. in the End Body I add:
core-generator.js : Global date fetching logic for json/sheet products
```` 
     ****************************************************** 
                 wromo-core body js
     ******************************************************
<script src="./maps.js"></script> 
<script src="./wromo-maps.js" defer></script> 
<script src="https://cdn.jsdelivr.net/npm/wromo-core@1.0.1/core-generator.js" defer></script>
````

2. in the product section <div> that I generated: replace with:
```` 
<!-- Add YOUR row class -->
<div class="row xxxx-xyz theme1" 
data-product-shop-grid 
data-source-type="sheet" 
data-product-search-sheet-id="1StUE2u2YhQAeyL0EfQcYNzGcHixkkO-IUaB8l_uPPhs" 
data-product-search-map="product-card" 
date-product-shop-limit="24">
</div>
````
at <div class="row xxxx-xyz theme1" replace with raw real product section!


the generator is located at https://cdn.jsdelivr.net/npm/wromo-core@1.0.1/dash/index.html : copy it locally into index.html and open it in the browser via http




Happy! Dynamic product generator!

By Iulian


## News

You represent the direction static/dynamic SaaS, html js css json with Fach global data end Local Web storage/Indexeddb : We would be happy to join!

Write a simple hello!
Or show what similar projects you have! We are very Interested!



Thank you!



